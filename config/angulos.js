// Mapeo ángulo publicitario → template inicial del Agente AI.
// El matching se hace por ad_id exacto (no por regex del ad_name, que es frágil).
//
// Fuente de ad_ids: scripts/analisis-cbo/out_leads.json (campaña
// FORM - CBO - Formularios instantáneos, 120251293114860238).
//
// Agregar un nuevo ad al ángulo correspondiente cuando se duplique/renombre
// un creativo en Meta.

const FORM_IDS_AGENTE_AI = [
  '1455521609383913',  // FORM - CBO - Formularios instantáneos
];

const ANGULOS = {
  casas_apta_credito: {
    template_id: 105222,
    template_name: 'Agente AI - 2026-12-14 - inicio - casas apta credito',
    waba_template_name: 'agente_ai_inicio_casas_apta_credito_v2',
    waba_template_language: 'es',
    waba_template_text: 'Hola, soy Emi de Patagónica Propiedades (Villa La Angostura). Dejaste tus datos consultando por casas apta crédito. ¿Qué monto necesitás financiar?',
    ad_ids: [
      '120251295887260238',  // Casas listas para créditos - estático v3
      '120251295916250238',  // Casas listas para créditos - estático v4
      '120251295948320238',  // Casas listas para créditos - estático v7
      '120251295933060238',  // Casas listas para créditos - estático v6
    ],
  },
  vivienda_en_el_sur: {
    template_id: 105224,
    template_name: 'Agente AI - 2026-12-14 - inicio - 5 años para tu vivienda en el sur',
    waba_template_name: 'agente_ai_inicio_vivienda_en_el_sur_v2',
    waba_template_language: 'es',
    waba_template_text: 'Hola, soy Emi de Patagónica Propiedades (Villa La Angostura). Dejaste tus datos para empezar a planificar tu casa en el sur. ¿Qué te gustaría o cómo te la imaginás?',
    ad_ids: [
      '120251295864150238',  // 5 años para tu vivienda en el sur - estático v4
      '120251295874720238',  // 5 años para tu vivienda en el sur - estático v5
      '120251293114880238',  // 5 años para tu vivienda en el sur - estático v2
    ],
  },
  construido_o_a_construir: {
    template_id: 105226,
    template_name: 'Agente AI - 2026-12-14 - inicio - construido o a construir',
    waba_template_name: 'agente_ai_inicio_construido_o_construir_v2',
    waba_template_language: 'es',
    waba_template_text: 'Hola, soy Emi de Patagónica Propiedades (Villa La Angostura). Dejaste tus datos consultando por opciones terminadas o a construir. ¿Qué información te gustaría recibir?',
    ad_ids: [
      '120251296101950238',  // Construido o a construir - video
      '120251295961550238',  // Construido o a construir - carrusel v1
      '120251296044950238',  // Construido o a construir - carrusel v2
    ],
  },
  exterior: {
    template_id: 105228,
    template_name: 'Agente AI - 2026-12-14 - inicio - comprar viviendo en el exterior',
    waba_template_name: 'agente_ai_inicio_exterior_v2',
    waba_template_language: 'es',
    waba_template_text: 'Hola, soy Emi de Patagónica Propiedades (Villa La Angostura). Dejaste tus datos consultando cómo comprar desde el exterior. ¿El dinero lo tenés en una cuenta en el exterior y necesitás traerlo?',
    ad_ids: [
      '120251296067530238',  // Como comprar cuando vivís en el exterior - carrusel
    ],
  },
};

const AD_ID_INDEX = Object.fromEntries(
  Object.entries(ANGULOS).flatMap(([angulo, cfg]) =>
    cfg.ad_ids.map(adId => [adId, { angulo, ...cfg }])
  )
);

function matchAngulo(adId) {
  if (!adId) return null;
  return AD_ID_INDEX[String(adId)] || null;
}

function isAgenteAiForm(formId) {
  return FORM_IDS_AGENTE_AI.includes(String(formId));
}

module.exports = { ANGULOS, FORM_IDS_AGENTE_AI, matchAngulo, isAgenteAiForm };
