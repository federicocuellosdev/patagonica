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

module.exports = router;
