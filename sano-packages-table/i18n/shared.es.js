/* Spanish strings for the shared nav, footer, language button and CTA lines (shared.js reads
   window.SANO_I18N on <html lang="es"> pages; every key has its English default in shared.js).
   Owner: E3. Shape: E2's day-1 contract. Tokens (832) 396-2496 / +18323962496 are filled
   by build.mjs (Sebastian's cell once he OKs it, ruling A16).
   ⚠ DRAFT — every line pending Sebastian's read (ruling A5). Usted, Mexican Spanish, Houston words. */
window.SANO_I18N = {
  phone: { e164: '+18323962496', display: '(832) 396-2496' },
  nav: {
    whatWeRun: 'Lo que manejamos',
    industries: 'Industrias',
    pricing: 'Precios',
    resources: 'Recursos',
    why: 'Por qué SANO',
    demoCta: 'Pida una demo',
    demoShort: 'Demo',
    menu: 'Menú',
    closeMenu: 'Cerrar el menú',
    callUs: 'Llámenos',
    home: 'SANO Systems, página de inicio',
    navLabel: 'Principal'
  },
  /* [bold, small] ×7, same order as English: front desk, follow-up, reviews, marketing, hiring, report, blueprint */
  dropWhatWeRun: [
    ['La recepción', 'Citas, recordatorios y cada llamada contestada'],
    ['El seguimiento', 'Hasta que le den una respuesta'],
    ['Reseñas', 'Pedidas después de cada trabajo'],
    ['Promoción y cobros', 'Campañas, seguimiento y pagos por texto'],
    ['Contratación y equipo', 'Contratar, capacitar y los papeles, todo manejado por nosotros'],
    ['Su reporte mensual', 'Lo que pasó, en palabras sencillas'],
    ['Vea un plan de ejemplo', 'El documento que un cliente de verdad aprueba']
  ],
  foot: {
    tagline: 'Usted maneja su negocio. Nosotros manejamos los sistemas.',
    textUs: 'Mándenos un texto al',
    callUs: 'Llámenos al',
    colWhatWeRun: 'Lo que manejamos',
    colIndustries: 'Industrias',
    colCompany: 'La compañía',
    colFollow: 'Síganos',
    allIndustries: 'Todas las industrias →',
    frontDesk: 'La recepción',
    reviews: 'Reseñas',
    marketing: 'Promoción y cobros',
    hiring: 'Contratación y equipo',
    blueprint: 'Plan de ejemplo',
    why: 'Por qué SANO',
    resources: 'Recursos',
    pricing: 'Precios',
    demo: 'Pida una demostración',
    bilingual: 'En inglés y en español',
    privacy: 'Política de privacidad',
    terms: 'Términos del servicio',
    city: 'Houston, Texas',
    book: 'Agende una cita',
    cancel: 'Cancelar un plan',
    navLabel: 'Pie de página'
  },
  /* English source: GUARANTEE in shared.js (full setup first, two payments as the option — ruling M2) */
  /* ronda 2 (10/27): una línea corta y la liga a la franja de términos de precios (#terms), que guarda los términos completos */
  guarantee: '<strong>30 días de devolución de la mensualidad, desde que empieza a funcionar.</strong> ' +
    '<a href="pricing.html#terms" style="text-decoration:underline;text-underline-offset:3px">Cómo se protege la instalación&nbsp;&rarr;</a>',
  /* English source: CONTACT in shared.js. [[PHONE_LINK]] opens the sms link, [[PHONE]] is the number. */
  contact: 'O <a href="book.html">escoja una hora</a>, o [[PHONE_LINK]]mándenos un texto al [[PHONE]]</a>. Una persona de verdad le contesta.',
  /* the header button names the language you switch TO, full word at every width (J1); short is no longer shown */
  lang: { switchTo: 'English', short: 'EN', switchLabel: 'View this page in English', hreflang: 'en' },
  skip: 'Ir al contenido',
  /* shared.js reads this for the non-HVAC CTA swap (never on the pricing page itself) */
  seeCost: 'Vea cuánto cuesta'
};
