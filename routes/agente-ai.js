const express = require('express');
const router = express.Router();
const waDb = require('../lib/waDb');
const requireAuth = require('../lib/requireAuth');

router.get('/sends', requireAuth, (req, res) => {
  const { limit = 100, since, lead_meta_id, final_status, angulo } = req.query;
  const lim = Math.min(Number(limit) || 100, 1000);

  const where = [];
  const params = [];
  if (lead_meta_id) { where.push('lead_meta_id = ?'); params.push(String(lead_meta_id)); }
  if (final_status) { where.push('final_status = ?'); params.push(String(final_status)); }
  if (angulo) { where.push('angulo = ?'); params.push(String(angulo)); }
  if (since) { where.push('created_at >= ?'); params.push(Number(since)); }

  let sql = 'SELECT * FROM agente_ai_initial_sends';
  if (where.length) sql += ' WHERE ' + where.join(' AND ');
  sql += ' ORDER BY created_at DESC LIMIT ?';
  params.push(lim);

  const rows = waDb.db.prepare(sql).all(...params);
  res.json({ count: rows.length, sends: rows });
});

router.get('/sends/stats', requireAuth, (req, res) => {
  const since = req.query.since ? Number(req.query.since) : Math.floor(Date.now() / 1000) - 30 * 86400;

  const byStatus = waDb.db.prepare(
    "SELECT final_status, COUNT(*) as count FROM agente_ai_initial_sends WHERE created_at >= ? GROUP BY final_status"
  ).all(since);

  const byAngulo = waDb.db.prepare(
    "SELECT angulo, final_status, COUNT(*) as count FROM agente_ai_initial_sends WHERE created_at >= ? GROUP BY angulo, final_status"
  ).all(since);

  res.json({ since, by_status: byStatus, by_angulo: byAngulo });
});

// Métricas del funnel: leads, mensajes, errores, entregas y respuestas.
router.get('/metrics', requireAuth, (req, res) => {
  const now = Math.floor(Date.now() / 1000);
  const since = req.query.since ? Number(req.query.since) : now - 30 * 86400;
  const until = req.query.until ? Number(req.query.until) : now;

  const rows = waDb.db.prepare(
    "SELECT angulo, final_status, phone_primary_status, phone_secondary_status, phone_primary_wa_msg_id, phone_secondary_wa_msg_id, phone_primary_norm, phone_secondary_norm, created_at FROM agente_ai_initial_sends WHERE created_at >= ? AND created_at <= ?"
  ).all(since, until);

  const sentStatuses = new Set(['sent_primary', 'sent_secondary']);

  function isAsyncFailed(s) { return typeof s === 'string' && s.startsWith('async_failed'); }

  const msgIds = new Set();
  const phones = new Set();
  for (const r of rows) {
    if (r.phone_primary_wa_msg_id) msgIds.add(r.phone_primary_wa_msg_id);
    if (r.phone_secondary_wa_msg_id) msgIds.add(r.phone_secondary_wa_msg_id);
    if (r.phone_primary_norm) phones.add(r.phone_primary_norm);
    if (r.phone_secondary_norm) phones.add(r.phone_secondary_norm);
  }

  const statusByMsg = {};
  if (msgIds.size) {
    const ids = [...msgIds];
    const placeholders = ids.map(() => '?').join(',');
    const ss = waDb.db.prepare(
      `SELECT message_id, status FROM wa_statuses WHERE message_id IN (${placeholders})`
    ).all(...ids);
    for (const s of ss) {
      if (!statusByMsg[s.message_id]) statusByMsg[s.message_id] = new Set();
      statusByMsg[s.message_id].add(s.status);
    }
  }

  function bestStatus(msgId) {
    if (!msgId || !statusByMsg[msgId]) return null;
    const s = statusByMsg[msgId];
    if (s.has('read')) return 'read';
    if (s.has('delivered')) return 'delivered';
    if (s.has('sent')) return 'sent';
    if (s.has('failed')) return 'failed';
    return [...s][0];
  }

  const inboundPhones = new Set();
  if (phones.size) {
    const ps = [...phones];
    const placeholders = ps.map(() => '?').join(',');
    const inRows = waDb.db.prepare(
      `SELECT DISTINCT from_number FROM wa_messages WHERE direction = 'inbound' AND wa_timestamp >= ? AND from_number IN (${placeholders})`
    ).all(since, ...ps);
    for (const r of inRows) inboundPhones.add(r.from_number);
  }

  const buckets = { total: {}, por_angulo: {} };
  function ensure(k) {
    if (!buckets.por_angulo[k]) buckets.por_angulo[k] = {
      leads_generados: 0, mensajes_enviados: 0, mensajes_fallidos_sync: 0, mensajes_fallidos_async: 0,
      mensajes_entregados: 0, mensajes_leidos: 0, conversaciones_iniciadas: 0,
    };
    return buckets.por_angulo[k];
  }

  const t = { leads_generados: 0, mensajes_enviados: 0, mensajes_fallidos_sync: 0, mensajes_fallidos_async: 0, mensajes_entregados: 0, mensajes_leidos: 0, conversaciones_iniciadas: 0 };

  for (const r of rows) {
    const key = r.angulo || 'sin_angulo';
    const b = ensure(key);
    const wasSent = sentStatuses.has(r.final_status);
    const asyncFailed = isAsyncFailed(r.phone_primary_status) || isAsyncFailed(r.phone_secondary_status) || r.final_status === 'async_both_failed';

    b.leads_generados += 1; t.leads_generados += 1;
    if (wasSent) { b.mensajes_enviados += 1; t.mensajes_enviados += 1; }
    if (r.final_status === 'both_failed') { b.mensajes_fallidos_sync += 1; t.mensajes_fallidos_sync += 1; }
    if (asyncFailed) { b.mensajes_fallidos_async += 1; t.mensajes_fallidos_async += 1; }

    const activeMsgId = r.final_status === 'sent_primary' ? r.phone_primary_wa_msg_id
                      : r.final_status === 'sent_secondary' ? r.phone_secondary_wa_msg_id
                      : null;
    const best = bestStatus(activeMsgId);
    if (best === 'delivered' || best === 'read') { b.mensajes_entregados += 1; t.mensajes_entregados += 1; }
    if (best === 'read') { b.mensajes_leidos += 1; t.mensajes_leidos += 1; }

    const activePhone = r.final_status === 'sent_primary' ? r.phone_primary_norm
                      : r.final_status === 'sent_secondary' ? r.phone_secondary_norm
                      : null;
    if (activePhone && inboundPhones.has(activePhone)) { b.conversaciones_iniciadas += 1; t.conversaciones_iniciadas += 1; }
  }

  function withRates(b) {
    return {
      ...b,
      tasa_error_envio: b.leads_generados ? (b.mensajes_fallidos_sync + b.mensajes_fallidos_async) / b.leads_generados : 0,
      tasa_efectividad_entrega: b.mensajes_enviados ? b.mensajes_entregados / b.mensajes_enviados : 0,
      tasa_respuesta: b.mensajes_enviados ? b.conversaciones_iniciadas / b.mensajes_enviados : 0,
    };
  }

  const por_angulo_arr = Object.entries(buckets.por_angulo).map(([angulo, b]) => ({ angulo, ...withRates(b) }));

  res.json({
    since, until,
    total: withRates(t),
    por_angulo: por_angulo_arr,
  });
});

// Agregado por adset_id/campaign_id: leads tracked + mensajes enviados +
// conversaciones iniciadas (lead cuyo primary/secondary tiene inbound posterior).
router.get('/aggregated-by-adset', requireAuth, (req, res) => {
  const now = Math.floor(Date.now() / 1000);
  const since = req.query.since ? Number(req.query.since) : now - 30 * 86400;
  const until = req.query.until ? Number(req.query.until) : now;

  const rows = waDb.db.prepare(
    "SELECT adset_id, campaign_id, phone_primary_norm, phone_secondary_norm, created_at, final_status FROM agente_ai_initial_sends WHERE created_at >= ? AND created_at <= ?"
  ).all(since, until);

  const phones = new Set();
  for (const r of rows) {
    if (r.phone_primary_norm) phones.add(r.phone_primary_norm);
    if (r.phone_secondary_norm) phones.add(r.phone_secondary_norm);
  }

  const inboundByPhone = new Map();
  if (phones.size) {
    const list = [...phones];
    const placeholders = list.map(() => '?').join(',');
    const inbound = waDb.db.prepare(
      `SELECT from_number, MIN(wa_timestamp) AS first_ts FROM wa_messages WHERE direction = 'inbound' AND wa_timestamp >= ? AND from_number IN (${placeholders}) GROUP BY from_number`
    ).all(since, ...list);
    for (const r of inbound) inboundByPhone.set(r.from_number, r.first_ts);
  }

  const sentStatuses = new Set(['sent_primary', 'sent_secondary']);
  const agg = new Map();
  for (const r of rows) {
    const key = (r.adset_id || 'null') + '|' + (r.campaign_id || 'null');
    const slot = agg.get(key) || {
      adset_id: r.adset_id || null,
      campaign_id: r.campaign_id || null,
      leads_tracked: 0,
      mensajes_enviados: 0,
      conversaciones_iniciadas: 0,
    };
    slot.leads_tracked += 1;
    if (sentStatuses.has(r.final_status)) slot.mensajes_enviados += 1;
    const ps = [r.phone_primary_norm, r.phone_secondary_norm].filter(Boolean);
    const respondio = ps.some(p => {
      const ts = inboundByPhone.get(p);
      return ts && ts >= r.created_at;
    });
    if (respondio) slot.conversaciones_iniciadas += 1;
    agg.set(key, slot);
  }

  res.json({ since, until, aggregated: [...agg.values()] });
});

module.exports = router;
