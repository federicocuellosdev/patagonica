// Flujo del Agente AI para leads de Formularios Instantáneos.
//
// Diferencias con processLead (kommoService):
//  1. Intenta enviar el primer mensaje por WhatsApp Cloud API ANTES de crear el lead.
//  2. Prueba primero el teléfono nativo de Meta; si falla, el del form.
//  3. Elige el template según el ángulo del ad (config/angulos.js).
//  4. Solo si el envío fue exitoso, inyecta a Kommo (pipeline Venta,
//     status "AGENTE AI - MENSAJE 1°" = 113659055) y agrega el template
//     como última nota del lead.
//  5. Todo el intento queda registrado en la tabla agente_ai_initial_sends.
//
// NO ESTÁ CABLEADO AL WEBHOOK. Para activarlo, en routes/meta.js reemplazar:
//     const kommoResult = await kommoService.processLead(leadData, formConfig.name, tags);
// por:
//     let kommoResult;
//     if (agenteAiService.isAgenteAiForm(leadData.form_id)) {
//       kommoResult = await agenteAiService.processLeadAgenteAi(leadData, formConfig);
//     } else {
//       kommoResult = await kommoService.processLead(leadData, formConfig.name, tags);
//     }

const axios = require('axios');
const kommoService = require('./kommoService');
const waDb = require('../lib/waDb');
const { matchAngulo, isAgenteAiForm } = require('../config/angulos');

const KOMMO_BASE_URL = `https://${process.env.KOMMO_SUBDOMINIO}.kommo.com/api/v4`;
const PIPELINE_ID = 13448423;         // Venta
const STATUS_AGENTE_AI_MSG1 = 113659055;

const GRAPH_VERSION = process.env.META_GRAPH_VERSION || 'v21.0';
const GRAPH_BASE = `https://graph.facebook.com/${GRAPH_VERSION}`;

const STANDARD_FIELDS = ['full_name', 'nombre_completo', 'first_name', 'last_name', 'nombre', 'apellido', 'email', 'correo_electrónico', 'phone', 'phone_number', 'número_de_teléfono'];
const PHONE_KEYWORDS = ['teléfono', 'telefono', 'número', 'numero', 'celular', 'contacto'];

function normalizeWhatsApp(raw) {
  if (!raw) return null;
  let n = String(raw).replace(/\D/g, '');
  if (!n) return null;
  if (n.startsWith('00')) n = n.slice(2);
  if (n.startsWith('54')) {
    let rest = n.slice(2);
    if (rest.startsWith('0')) rest = rest.slice(1);
    if (!rest.startsWith('9')) rest = '9' + rest;
    n = '54' + rest;
  } else {
    if (n.startsWith('0')) n = n.slice(1);
    n = '549' + n;
  }
  if (n.length < 11 || n.length > 15) return null;
  return n;
}

// Para guardar en Kommo (campo PHONE): sin el "9" de celular argentino.
// Kommo matchea dedup por string exacto y los contactos viejos están sin "9".
function normalizePhoneForKommo(raw) {
  if (!raw) return null;
  let n = String(raw).replace(/\D/g, '');
  if (!n) return null;
  if (n.startsWith('00')) n = n.slice(2);
  if (n.startsWith('54')) {
    let rest = n.slice(2);
    if (rest.startsWith('0')) rest = rest.slice(1);
    if (rest.startsWith('9')) rest = rest.slice(1);
    n = '54' + rest;
  } else if (n.startsWith('9')) {
    n = '54' + n.slice(1);
  } else {
    if (n.startsWith('0')) n = n.slice(1);
    n = '54' + n;
  }
  if (n.length < 10 || n.length > 15) return null;
  return '+' + n;
}

function extractPhones(leadData) {
  const fieldData = {};
  (leadData.field_data || []).forEach(f => { fieldData[f.name] = f.values[0]; });

  const primaryRaw = fieldData.phone || fieldData.phone_number ||
    fieldData['número_de_teléfono'] || fieldData.numero_de_telefono || '';

  const phoneFormEntry = (leadData.field_data || []).find(f =>
    !STANDARD_FIELDS.includes(f.name) &&
    PHONE_KEYWORDS.some(k => f.name.toLowerCase().includes(k))
  );
  const secondaryRaw = phoneFormEntry?.values?.[0] || '';

  return {
    primary: { raw: primaryRaw, normalized: normalizeWhatsApp(primaryRaw) },
    secondary: { raw: secondaryRaw, normalized: normalizeWhatsApp(secondaryRaw) },
  };
}

async function sendWaMessage({ to, templateName, templateLanguage, bodyText }) {
  const phoneId = process.env.WA_PHONE_NUMBER_ID;
  if (!phoneId) throw new Error('WA_PHONE_NUMBER_ID no configurado');

  const payload = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to,
  };

  if (templateName) {
    payload.type = 'template';
    payload.template = { name: templateName, language: { code: templateLanguage || 'es' } };
  } else {
    payload.type = 'text';
    payload.text = { body: bodyText };
  }

  const r = await axios.post(
    `${GRAPH_BASE}/${phoneId}/messages`,
    payload,
    { headers: { Authorization: `Bearer ${process.env.META_WA_SYSTEM_TOKEN}` } }
  );

  const messageId = r.data?.messages?.[0]?.id;
  if (messageId) {
    waDb.saveOutgoingMessage({
      phoneNumberId: phoneId,
      toNumber: to,
      messageId,
      type: payload.type,
      text: bodyText,
      raw: r.data,
    });
  }
  return { messageId, raw: r.data };
}

async function tryBothPhones({ phones, text, templateName, templateLanguage }) {
  const attempt = {
    phone_primary_raw: phones.primary.raw || null,
    phone_primary_norm: phones.primary.normalized || null,
    phone_primary_status: null,
    phone_primary_error: null,
    phone_primary_wa_msg_id: null,
    phone_secondary_raw: phones.secondary.raw || null,
    phone_secondary_norm: phones.secondary.normalized || null,
    phone_secondary_status: null,
    phone_secondary_error: null,
    phone_secondary_wa_msg_id: null,
    final_status: 'both_failed',
  };

  if (phones.primary.normalized) {
    try {
      const { messageId } = await sendWaMessage({ to: phones.primary.normalized, templateName, templateLanguage, bodyText: text });
      attempt.phone_primary_status = 'sent';
      attempt.phone_primary_wa_msg_id = messageId || null;
      attempt.final_status = 'sent_primary';
      return attempt;
    } catch (e) {
      attempt.phone_primary_status = 'failed';
      attempt.phone_primary_error = JSON.stringify(e.response?.data || e.message).slice(0, 2000);
    }
  } else if (phones.primary.raw) {
    attempt.phone_primary_status = 'invalid_format';
  }

  if (phones.secondary.normalized && phones.secondary.normalized !== phones.primary.normalized) {
    try {
      const { messageId } = await sendWaMessage({ to: phones.secondary.normalized, templateName, templateLanguage, bodyText: text });
      attempt.phone_secondary_status = 'sent';
      attempt.phone_secondary_wa_msg_id = messageId || null;
      attempt.final_status = 'sent_secondary';
      return attempt;
    } catch (e) {
      attempt.phone_secondary_status = 'failed';
      attempt.phone_secondary_error = JSON.stringify(e.response?.data || e.message).slice(0, 2000);
    }
  } else if (phones.secondary.raw && phones.secondary.normalized === phones.primary.normalized) {
    attempt.phone_secondary_status = 'duplicate';
  } else if (phones.secondary.raw) {
    attempt.phone_secondary_status = 'invalid_format';
  }

  return attempt;
}

function buildFormNote(leadData) {
  let note = 'Respuestas del formulario\n--\n';
  (leadData.field_data || [])
    .filter(f => !STANDARD_FIELDS.includes(f.name))
    .forEach(f => {
      const q = f.name.replace(/_/g, ' ');
      const a = (f.values[0] || '').replace(/_/g, ' ');
      note += `• ${q}: ${a}\n`;
    });
  note += '\n---\nDatos de seguimiento\n--\n';
  note += `• Plataforma: ${leadData.platform || 'N/A'}\n`;
  note += `• Campaña: ${leadData.campaign_name || 'N/A'}\n`;
  note += `• Ad Set: ${leadData.adset_name || 'N/A'}\n`;
  note += `• Ad: ${leadData.ad_name || 'N/A'}`;
  return note;
}

async function addKommoNote({ leadId, text }) {
  const r = await axios.post(
    `${KOMMO_BASE_URL}/leads/${leadId}/notes`,
    [{ note_type: 'common', params: { text } }],
    { headers: { Authorization: `Bearer ${process.env.KOMMO_TOKEN}` } }
  );
  return r.data?._embedded?.notes?.[0] || null;
}

const getWaStatusByMsgId = waDb.db.prepare(
  "SELECT status, error_code, error_title FROM wa_statuses WHERE message_id = ? ORDER BY wa_timestamp DESC, id DESC LIMIT 1"
);

const findExistingByLeadMetaId = waDb.db.prepare(
  'SELECT id, kommo_lead_id, final_status FROM agente_ai_initial_sends WHERE lead_meta_id = ? AND (injected_to_kommo = 1 OR final_status IN (\'sent_primary\', \'sent_secondary\')) LIMIT 1'
);

const updateFinalStatusById = waDb.db.prepare(
  "UPDATE agente_ai_initial_sends SET phone_primary_status = COALESCE(?, phone_primary_status), phone_secondary_status = COALESCE(?, phone_secondary_status), final_status = COALESCE(?, final_status), updated_at = strftime('%s','now') WHERE id = ?"
);

const insertRegistry = waDb.db.prepare(`
  INSERT INTO agente_ai_initial_sends (
    lead_meta_id, contact_name, ad_id, ad_name, adset_id, campaign_id, form_id, platform,
    angulo, template_id, template_name, template_content,
    phone_primary_raw, phone_primary_norm, phone_primary_status, phone_primary_error, phone_primary_wa_msg_id,
    phone_secondary_raw, phone_secondary_norm, phone_secondary_status, phone_secondary_error, phone_secondary_wa_msg_id,
    final_status, kommo_contact_id, kommo_lead_id, kommo_note_id, injected_to_kommo,
    raw_lead_json
  ) VALUES (
    @lead_meta_id, @contact_name, @ad_id, @ad_name, @adset_id, @campaign_id, @form_id, @platform,
    @angulo, @template_id, @template_name, @template_content,
    @phone_primary_raw, @phone_primary_norm, @phone_primary_status, @phone_primary_error, @phone_primary_wa_msg_id,
    @phone_secondary_raw, @phone_secondary_norm, @phone_secondary_status, @phone_secondary_error, @phone_secondary_wa_msg_id,
    @final_status, @kommo_contact_id, @kommo_lead_id, @kommo_note_id, @injected_to_kommo,
    @raw_lead_json
  )
`);

async function processLeadAgenteAi(leadData, formConfig = {}) {
  if (leadData.id) {
    const dup = findExistingByLeadMetaId.get(String(leadData.id));
    if (dup) {
      return { skipped: true, reason: 'lead_meta_id ya procesado', duplicate_of: dup };
    }
  }

  const fieldData = {};
  (leadData.field_data || []).forEach(f => { fieldData[f.name] = f.values[0]; });

  const firstName = fieldData.first_name || fieldData.nombre || null;
  const lastName = fieldData.last_name || fieldData.apellido || null;
  const name = fieldData.full_name || fieldData.nombre_completo ||
    [firstName, lastName].filter(Boolean).join(' ') || 'Sin nombre';
  const email = fieldData.email || fieldData['correo_electrónico'] || fieldData.correo_electronico || '';

  const angulo = matchAngulo(leadData.ad_id);
  const phones = extractPhones(leadData);

  const registry = {
    lead_meta_id: leadData.id || null,
    contact_name: name,
    ad_id: leadData.ad_id || null,
    ad_name: leadData.ad_name || null,
    adset_id: leadData.adset_id || null,
    campaign_id: leadData.campaign_id || null,
    form_id: leadData.form_id || null,
    platform: leadData.platform || null,
    angulo: angulo?.angulo || null,
    template_id: angulo?.template_id || null,
    template_name: angulo?.template_name || null,
    template_content: null,
    phone_primary_raw: phones.primary.raw || null,
    phone_primary_norm: phones.primary.normalized || null,
    phone_primary_status: null,
    phone_primary_error: null,
    phone_primary_wa_msg_id: null,
    phone_secondary_raw: phones.secondary.raw || null,
    phone_secondary_norm: phones.secondary.normalized || null,
    phone_secondary_status: null,
    phone_secondary_error: null,
    phone_secondary_wa_msg_id: null,
    final_status: null,
    kommo_contact_id: null,
    kommo_lead_id: null,
    kommo_note_id: null,
    injected_to_kommo: 0,
    raw_lead_json: JSON.stringify(leadData).slice(0, 65000),
  };

  if (!angulo) {
    registry.final_status = 'no_angulo';
    insertRegistry.run(registry);
    return { skipped: true, reason: 'ad_name no matchea ningún ángulo configurado' };
  }

  // Preferir el texto del config (fuente de verdad) y caer al template Kommo si no está.
  let templateContent = angulo.waba_template_text || null;
  if (!templateContent) {
    try {
      const r = await axios.get(`${KOMMO_BASE_URL}/chats/templates/${angulo.template_id}`, {
        headers: { Authorization: `Bearer ${process.env.KOMMO_TOKEN}` },
      });
      templateContent = r.data?.content || null;
    } catch { /* ignore */ }
  }
  registry.template_content = templateContent;

  if (!templateContent) {
    registry.final_status = 'template_not_found';
    insertRegistry.run(registry);
    return { skipped: true, reason: `template ${angulo.template_id} no encontrado en Kommo ni en config` };
  }

  const attempt = await tryBothPhones({
    phones,
    text: templateContent,
    templateName: angulo.waba_template_name,
    templateLanguage: angulo.waba_template_language,
  });
  Object.assign(registry, attempt);

  if (registry.final_status === 'both_failed') {
    insertRegistry.run(registry);
    return { skipped: true, reason: 'envío falló en ambos teléfonos', attempt };
  }

  const formLabel = formConfig.name || 'FORM - Formularios Instantáneos';
  const tags = formConfig.tags || [];

  // Para Kommo guardamos sin el "9" (formato que Kommo usa para matching de duplicados).
  const phone = normalizePhoneForKommo(phones.primary.raw) || phones.primary.raw;
  const phoneFormRaw = phones.secondary.raw && phones.secondary.raw !== phones.primary.raw ? phones.secondary.raw : '';
  const phoneForm = phoneFormRaw ? (normalizePhoneForKommo(phoneFormRaw) || phoneFormRaw) : '';

  // Dedupe por teléfono: si ya existe contacto, reusar. Si tiene lead abierto en
  // pipeline Venta, trabajar sobre ese lead en vez de crear uno nuevo.
  let contact = await kommoService.findContactByPhone(phones.primary.normalized);
  let lead;
  let reusedLead = false;

  if (contact) {
    const activeLead = await kommoService.findActiveLeadForContact(contact.id);
    if (activeLead) {
      if (activeLead.status_id !== STATUS_AGENTE_AI_MSG1) {
        await kommoService.updateLeadStatus(activeLead.id, STATUS_AGENTE_AI_MSG1);
      }
      await kommoService.addNote({ leadId: activeLead.id, text: buildFormNote(leadData) });
      lead = activeLead;
      reusedLead = true;
    } else {
      lead = await kommoService.createLead({
        title: `${formLabel} - ${name}`,
        contactId: contact.id,
        note: buildFormNote(leadData),
        tags,
        stageId: STATUS_AGENTE_AI_MSG1,
      });
    }
  } else {
    contact = await kommoService.createContact({ name, firstName, lastName, email, phone, phoneForm });
    lead = await kommoService.createLead({
      title: `${formLabel} - ${name}`,
      contactId: contact.id,
      note: buildFormNote(leadData),
      tags,
      stageId: STATUS_AGENTE_AI_MSG1,
    });
  }

  const noteText = `[Mensaje inicial enviado — ${angulo.angulo}]\n${templateContent}`;
  const note = await addKommoNote({ leadId: lead.id, text: noteText });

  registry.kommo_contact_id = contact.id;
  registry.kommo_lead_id = lead.id;
  registry.kommo_note_id = note?.id || null;
  registry.injected_to_kommo = 1;
  const result = insertRegistry.run(registry);
  const registryId = result.lastInsertRowid;

  scheduleAsyncStatusCheck({
    registryId,
    msgIds: {
      primary: registry.phone_primary_wa_msg_id,
      secondary: registry.phone_secondary_wa_msg_id,
    },
    phones,
    templateName: angulo.waba_template_name,
    templateLanguage: angulo.waba_template_language,
    templateContent,
    angulo: angulo.angulo,
    leadId: lead.id,
    usedPrimary: registry.final_status === 'sent_primary',
  });

  return { contact, lead, attempt, angulo: angulo.angulo, registryId };
}

// Cross-check contra wa_statuses: WhatsApp Cloud API responde 200 al POST pero
// luego puede fallar async (policy fuera de ventana 24h, número inválido, etc.).
// Si el primario (el que fue enviado) falla async y hay un secundario sin usar,
// reintentamos al secundario y actualizamos el registro + agregamos nota al lead.
// 45s suele ser suficiente para que llegue el status final por webhook.
const updateSecondaryResultById = waDb.db.prepare(
  "UPDATE agente_ai_initial_sends SET phone_secondary_status = ?, phone_secondary_error = ?, phone_secondary_wa_msg_id = ?, final_status = ?, updated_at = strftime('%s','now') WHERE id = ?"
);

function scheduleAsyncStatusCheck(opts, delayMs = 45_000) {
  const { registryId, msgIds, phones, templateName, templateLanguage, templateContent, angulo, leadId, usedPrimary } = opts;
  if (!msgIds.primary && !msgIds.secondary) return;
  setTimeout(async () => {
    try {
      let pStatus = null, sStatus = null, finalOverride = null;
      if (msgIds.primary) {
        const s = getWaStatusByMsgId.get(msgIds.primary);
        if (s?.status === 'failed') pStatus = `async_failed:${s.error_code || ''}:${s.error_title || ''}`.slice(0, 200);
        else if (s?.status) pStatus = `async_${s.status}`;
      }
      if (msgIds.secondary) {
        const s = getWaStatusByMsgId.get(msgIds.secondary);
        if (s?.status === 'failed') sStatus = `async_failed:${s.error_code || ''}:${s.error_title || ''}`.slice(0, 200);
        else if (s?.status) sStatus = `async_${s.status}`;
      }

      if (pStatus || sStatus) {
        updateFinalStatusById.run(pStatus, sStatus, null, registryId);
      }

      // Retry al secundario si: usamos el primary, falló async, y hay un secundario
      // distinto y válido que todavía no se usó.
      const primaryFailedAsync = pStatus?.startsWith('async_failed');
      const hasUnusedSecondary = phones?.secondary?.normalized &&
        phones.secondary.normalized !== phones.primary?.normalized &&
        !msgIds.secondary;

      if (usedPrimary && primaryFailedAsync && hasUnusedSecondary) {
        try {
          const { messageId } = await sendWaMessage({
            to: phones.secondary.normalized,
            templateName,
            templateLanguage,
            bodyText: templateContent,
          });
          updateSecondaryResultById.run('sent', null, messageId || null, 'sent_secondary', registryId);
          if (leadId && templateContent) {
            try {
              await addKommoNote({
                leadId,
                text: `[Reintento al 2° teléfono — ${angulo}]\n${templateContent}`,
              });
            } catch (_) {}
          }
          // Schedule otro check para el nuevo mensaje
          scheduleAsyncStatusCheck({
            registryId,
            msgIds: { primary: null, secondary: messageId || null },
            phones,
            templateName,
            templateLanguage,
            templateContent,
            angulo,
            leadId,
            usedPrimary: false,
          });
          return;
        } catch (e) {
          const err = JSON.stringify(e.response?.data || e.message).slice(0, 2000);
          updateSecondaryResultById.run('failed', err, null, 'async_both_failed', registryId);
          return;
        }
      }

      // Si no hay retry posible pero igual ambos (o el único) fallaron, marcar final
      const anyFailed = pStatus?.startsWith('async_failed') || sStatus?.startsWith('async_failed');
      const anyOk = (pStatus && !pStatus.startsWith('async_failed')) || (sStatus && !sStatus.startsWith('async_failed'));
      if (anyFailed && !anyOk) {
        updateFinalStatusById.run(null, null, 'async_both_failed', registryId);
      }
    } catch (e) {
      console.error('[agenteAi] async status check error', e.message);
    }
  }, delayMs).unref();
}

module.exports = {
  processLeadAgenteAi,
  normalizeWhatsApp,
  normalizePhoneForKommo,
  extractPhones,
  matchAngulo,
  isAgenteAiForm,
  sendWaMessage,
};
