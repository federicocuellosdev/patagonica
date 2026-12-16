const axios = require('axios');

const KOMMO_BASE_URL = `https://${process.env.KOMMO_SUBDOMINIO}.kommo.com/api/v4`;
const PIPELINE_ID = 13448423;   // Venta
const STAGE_ID = 103741147;     // NUEVO

function getHeaders() {
  return { Authorization: `Bearer ${process.env.KOMMO_TOKEN}` };
}

async function createContact({ name, firstName, lastName, email, phone, phoneForm }) {
  // Dedup: si ya existe un contacto con este teléfono, reusarlo.
  if (phone) {
    const existing = await findContactByPhone(phone);
    if (existing) return existing;
  }
  if (!phone && phoneForm) {
    const existing = await findContactByPhone(phoneForm);
    if (existing) return existing;
  }

  const body = {
    name: name || 'Sin nombre',
    custom_fields_values: []
  };
  if (firstName) body.first_name = firstName;
  if (lastName) body.last_name = lastName;

  // Armar valores de teléfono: nativo Meta + respuesta del form (si son distintos)
  const phoneValues = [];
  if (phone) phoneValues.push({ value: phone, enum_id: 844844 });  // MOB
  if (phoneForm && phoneForm !== phone) phoneValues.push({ value: phoneForm, enum_id: 844840 });  // WORK

  if (phoneValues.length) {
    body.custom_fields_values.push({ field_code: 'PHONE', values: phoneValues });
  }

  if (email) {
    body.custom_fields_values.push({
      field_code: 'EMAIL',
      values: [{ value: email, enum_id: 844852 }]  // WORK
    });
  }

  const res = await axios.post(`${KOMMO_BASE_URL}/contacts`, [body], { headers: getHeaders() });
  return res.data._embedded.contacts[0];
}

// Cache en memoria: { 'nombre o code de campo' -> field_id } para leads.
let leadFieldIdCache = null;

async function getLeadFieldIdByName(name) {
  if (leadFieldIdCache && leadFieldIdCache[name] !== undefined) return leadFieldIdCache[name];
  const res = await axios.get(
    `${KOMMO_BASE_URL}/leads/custom_fields?limit=250`,
    { headers: getHeaders() }
  );
  const fields = res.data._embedded?.custom_fields || [];
  leadFieldIdCache = {};
  for (const f of fields) {
    if (f.name) leadFieldIdCache[f.name] = f.id;
    if (f.code) leadFieldIdCache[f.code] = f.id;
  }
  return leadFieldIdCache[name] || null;
}

async function createLead({ title, contactId, note, tags = [], customFields = {}, stageId = null }) {
  const leadBody = {
    name: title,
    pipeline_id: PIPELINE_ID,
    status_id: stageId || STAGE_ID,
    _embedded: {
      contacts: [{ id: contactId }],
      tags: tags.map(t => ({ name: t }))
    }
  };

  // Resolver custom fields por nombre/code -> field_id
  const customFieldsValues = [];
  for (const [name, value] of Object.entries(customFields || {})) {
    if (value == null || value === '') continue;
    const fieldId = await getLeadFieldIdByName(name);
    if (fieldId) {
      customFieldsValues.push({ field_id: fieldId, values: [{ value: String(value) }] });
    } else {
      console.warn(`[kommoService] Custom field no encontrado en Kommo: "${name}"`);
    }
  }
  if (customFieldsValues.length) {
    leadBody.custom_fields_values = customFieldsValues;
  }

  const res = await axios.post(`${KOMMO_BASE_URL}/leads`, [leadBody], { headers: getHeaders() });
  const lead = res.data._embedded.leads[0];

  if (note) {
    await axios.post(
      `${KOMMO_BASE_URL}/leads/${lead.id}/notes`,
      [{ note_type: 'common', params: { text: note } }],
      { headers: getHeaders() }
    );
  }

  return lead;
}

async function processLead(leadData, formLabel = 'General', tags = []) {
  const fieldData = {};
  if (leadData.field_data) {
    leadData.field_data.forEach(f => { fieldData[f.name] = f.values[0]; });
  }

  const STANDARD = ['full_name', 'nombre_completo', 'first_name', 'last_name', 'nombre', 'apellido', 'email', 'correo_electrónico', 'phone', 'phone_number', 'número_de_teléfono'];
  const PHONE_KEYWORDS = ['teléfono', 'telefono', 'número', 'numero', 'celular', 'contacto'];

  const firstName = fieldData.first_name || fieldData.nombre || null;
  const lastName = fieldData.last_name || fieldData.apellido || null;
  const name = fieldData.full_name || fieldData.nombre_completo ||
    [firstName, lastName].filter(Boolean).join(' ') ||
    'Sin nombre';
  const email = fieldData.email || fieldData['correo_electrónico'] || fieldData.correo_electronico || '';
  // Teléfono nativo de Meta
  const phone = fieldData.phone || fieldData.phone_number || fieldData['número_de_teléfono'] || fieldData.numero_de_telefono || '';
  // Teléfono respondido en el formulario (pregunta personalizada)
  const phoneFormEntry = leadData.field_data?.find(f =>
    !STANDARD.includes(f.name) && PHONE_KEYWORDS.some(k => f.name.toLowerCase().includes(k))
  );
  const phoneForm = phoneFormEntry?.values?.[0] || '';

  // Nota: respuestas del formulario
  let note = 'Respuestas del formulario\n--\n';
  if (leadData.field_data) {
    leadData.field_data
      .filter(f => !STANDARD.includes(f.name))
      .forEach(f => {
        const q = f.name.replace(/_/g, ' ');
        const a = f.values[0].replace(/_/g, ' ');
        note += `• ${q}: ${a}\n`;
      });
  }

  note += '\n---\nDatos de seguimiento\n--\n';
  note += `• Plataforma: ${leadData.platform || 'N/A'}\n`;
  note += `• Campaña: ${leadData.campaign_name || 'N/A'}\n`;
  note += `• Ad Set: ${leadData.adset_name || 'N/A'}\n`;
  note += `• Ad: ${leadData.ad_name || 'N/A'}`;

  const contact = await createContact({ name, firstName, lastName, email, phone, phoneForm });
  const lead = await createLead({
    title: `${formLabel} - ${name}`,
    contactId: contact.id,
    note,
    tags
  });

  return { contact, lead };
}

async function findContactByPhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  if (!digits || digits.length < 8) return null;
  const last10 = digits.slice(-10);

  // Variantes que un contacto puede tener en Kommo (AR):
  //   1150131723      (10 dígitos, local)
  //   541150131723    (12 dígitos, +54)
  //   5491150131723   (13 dígitos, +54 9 celular)
  const variants = Array.from(new Set([last10, '54' + last10, '549' + last10]));

  const seen = new Set();
  const found = [];
  for (const q of variants) {
    try {
      const r = await axios.get(`${KOMMO_BASE_URL}/contacts`, {
        headers: getHeaders(),
        params: { query: q, limit: 20 }
      });
      for (const c of (r.data?._embedded?.contacts || [])) {
        if (seen.has(c.id)) continue;
        seen.add(c.id);
        found.push(c);
      }
    } catch (e) {
      if (e.response?.status !== 204) {
        console.error('[kommoService] findContactByPhone query err (' + q + '):', e.response?.data?.title || e.message);
      }
    }
  }

  for (const c of found) {
    const phones = (c.custom_fields_values || [])
      .filter(f => f.field_code === 'PHONE')
      .flatMap(f => (f.values || []).map(v => String(v.value || '').replace(/\D/g, '')));
    if (phones.some(p => p.endsWith(last10) || last10.endsWith(p.slice(-10)))) {
      return c;
    }
  }
  return null;
}

const CLOSED_STATUSES = new Set([142, 143]);

async function findActiveLeadForContact(contactId, pipelineId = PIPELINE_ID) {
  try {
    const r = await axios.get(`${KOMMO_BASE_URL}/contacts/${contactId}`, {
      headers: getHeaders(),
      params: { with: 'leads' }
    });
    const leads = r.data?._embedded?.leads || [];
    if (!leads.length) return null;
    for (const stub of leads) {
      try {
        const lr = await axios.get(`${KOMMO_BASE_URL}/leads/${stub.id}`, { headers: getHeaders() });
        const l = lr.data;
        if (l.pipeline_id === pipelineId && !CLOSED_STATUSES.has(l.status_id)) return l;
      } catch (_) {}
    }
    return null;
  } catch (e) {
    console.error('[kommoService] findActiveLeadForContact error:', e.response?.data || e.message);
    return null;
  }
}

async function updateLeadStatus(leadId, statusId, pipelineId = PIPELINE_ID) {
  const r = await axios.patch(
    `${KOMMO_BASE_URL}/leads/${leadId}`,
    { pipeline_id: pipelineId, status_id: statusId },
    { headers: getHeaders() }
  );
  return r.data;
}

async function addNote({ leadId, text }) {
  const r = await axios.post(
    `${KOMMO_BASE_URL}/leads/${leadId}/notes`,
    [{ note_type: 'common', params: { text } }],
    { headers: getHeaders() }
  );
  return r.data?._embedded?.notes?.[0] || null;
}

module.exports = {
  processLead,
  createContact,
  createLead,
  getLeadFieldIdByName,
  findContactByPhone,
  findActiveLeadForContact,
  updateLeadStatus,
  addNote,
};
