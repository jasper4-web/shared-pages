/* Shared nav + footer — SANO Systems (D-0051 doctrine language).
   Requires industries.js to be loaded first. Spanish pages (<html lang="es">) also load
   i18n/shared.es.js first (build.mjs injects it), which sets window.SANO_I18N; every string
   below has its English default in S and is overridden from there. Assets resolve from this
   file's own URL, so the same file works at / and at /es/.
   Each page sets <body data-page="home|product|industries|pricing|resources|about|demo">. */
(function () {
  var page = document.body.getAttribute('data-page') || '';
  var ES = (document.documentElement.getAttribute('lang') || '').slice(0, 2) === 'es';
  var I = (ES && window.SANO_I18N) || {};
  var BASE = (function () {
    var s = document.currentScript;
    return s && s.src ? s.src.replace(/shared\.js(\?.*)?$/, '') : '';
  })();
  var PH = I.phone || {};
  var PHONE = PH.e164 || '+18323962496', PHONE_D = PH.display || '(832) 396-2496';
  var IND = window.SANO_INDUSTRIES || [];
  function pick(o, d) { var r = {}; for (var k in d) r[k] = (o && o[k] != null) ? o[k] : d[k]; return r; }
  var N = pick(I.nav, { whatWeRun: 'What we run', industries: 'Industries', pricing: 'Pricing', resources: 'Resources',
    why: 'Why SANO', demoCta: 'Request a demo', demoShort: 'Demo', menu: 'Menu', closeMenu: 'Close menu', callUs: 'Call us', home: 'SANO Systems — home',
    navLabel: 'Main' });
  /* 11/18 (Brandon, option A of 3): the Demo button asks "Which demo?": see the web app, or call the demo line and hear the
     phone answered; "Request a demo" stays as a small link inside. English only (the line speaks English); the two medical
     pages keep the plain "Request a demo" button (the line hands a practice to Brandon). The number comes from
     site.config.json → demoLine (build.mjs fills the tokens); unfilled tokens = no chooser, the plain link stays. */
  var IND_SLUG = document.body.getAttribute('data-ind') || '';
  var DEMO_LINE = { e164: '+13465846076', display: '(346) 584-6076' };
  var CHOOSER = !ES && IND_SLUG !== 'dental' && IND_SLUG !== 'med-spa' && DEMO_LINE.e164.charAt(0) === '+';
  var DEMO_LABEL = CHOOSER ? 'See a demo' : N.demoCta;
  /* 11/19 (Brandon, "yes for 7"): on English pages every CALL link rings the demo line, the same number Google and
     Yelp show (346) 584-6076; every TEXT link keeps his cell. Spanish pages keep their own phone (site.config sebPhone). */
  var CALL = (!ES && DEMO_LINE.e164.charAt(0) === '+') ? DEMO_LINE.e164 : PHONE;
  var CALL_D = (!ES && DEMO_LINE.e164.charAt(0) === '+') ? DEMO_LINE.display : PHONE_D;
  var F = pick(I.foot, { tagline: 'You run your business. We run the systems.', textUs: 'Text', callUs: 'Call', colWhatWeRun: 'What we run',
    colIndustries: 'Industries', colCompany: 'Company', colFollow: 'Follow us', allIndustries: 'All industries →',
    frontDesk: 'The front desk', reviews: 'Reviews', marketing: 'Marketing &amp; payments', hiring: 'Hiring &amp; team systems',
    blueprint: 'Sample blueprint', why: 'Why SANO', resources: 'Resources', pricing: 'Pricing', demo: 'Request a demo',
    bilingual: 'Se habla español', privacy: 'Privacy Policy', terms: 'Terms of Service', city: 'Houston, Texas', book: 'Book a time', cancel: 'Cancel a plan',
    navLabel: 'Footer' });
  var LANGSW = pick(I.lang, { switchTo: 'Español', short: 'ES', switchLabel: 'Ver esta página en español', hreflang: 'es' });
  var DROP = I.dropWhatWeRun || [
    ['The front desk', 'Booking, reminders &amp; every call answered'],
    ['The follow-up', 'Chased until you get an answer'],
    ['Reviews', 'Asked for after every job'],
    ['Marketing &amp; payments', 'Campaigns, follow-up, pay-by-text'],
    ['Hiring &amp; team systems', 'Hiring, training &amp; paperwork, run for you'],
    ['Your monthly report', 'What happened, in plain English'],
    ['See a sample blueprint', 'The document a client actually approves']];
  var DROP_HREF = ['what-we-run.html#frontdesk', 'what-we-run.html#followup', 'what-we-run.html#reviews',
    'what-we-run.html#marketing', 'what-we-run.html#backoffice', 'what-we-run.html#command', 'sample-blueprint.html'];

  var indDrop = IND.map(function (i) {
    return '<a href="industry-' + i.slug + '.html"><b>' + i.label + '</b><span>' + i.tag + '</span></a>';
  }).join('');

  /* /pricing and /pricing.html are the same page (the Worker serves both) */
  var HERE = (location.pathname.split('/').pop() || 'index.html');
  if (HERE.indexOf('.') < 0) HERE += '.html';
  function here(f) { return HERE === f; }
  var caret = '<svg class="caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
  function cur(p, f) { return page === p ? (here(f) ? ' aria-current="page"' : ' aria-current="true"') : ''; }
  function mcur(p, f) { return page === p ? ' class="mm-on" aria-current="' + (here(f) ? 'page' : 'true') + '"' : ''; }
  /* the language switch: lang.js points it at this page's twin. It names the language you can SWITCH TO, as a
     full word at every width ("Español" on English pages, "English" on Spanish ones) with a globe, so it reads as
     the button that changes language, never as a badge saying which language you are on (Jasper, J1 10/15). */
  var GLOBE = '<svg class="nl-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
  var langPill = '<a href="#" class="nav-lang" data-lang-switch lang="' + LANGSW.hreflang + '" hreflang="' + LANGSW.hreflang + '" aria-label="' + LANGSW.switchLabel + '">' +
    GLOBE + '<span class="nl-full">' + LANGSW.switchTo + '</span></a>';

  var nav =
    '<header><div class="wrap nav">' +
      '<a href="index.html" class="brand" aria-label="' + N.home + '"><img src="' + BASE + 'sano-logo.png?v=3ff2f195" alt="" width="30" height="30"/><span class="bt">SANO Systems</span></a>' +
      '<nav aria-label="' + N.navLabel + '"><ul class="nav-links">' +
        '<li class="' + (page === 'product' ? 'active' : '') + '"><a href="what-we-run.html"' + cur('product', 'what-we-run.html') + '>' + N.whatWeRun + ' ' + caret + '</a>' +
          '<div class="dropdown">' + DROP.map(function (d, i) { return '<a href="' + DROP_HREF[i] + '"><b>' + d[0] + '</b><span>' + d[1] + '</span></a>'; }).join('') + '</div>' +
        '</li>' +
        '<li class="' + (page === 'industries' ? 'active' : '') + '"><a href="industries.html"' + cur('industries', 'industries.html') + '>' + N.industries + ' ' + caret + '</a>' +
          '<div class="dropdown dd-ind">' + indDrop + '</div>' +
        '</li>' +
        '<li class="' + (page === 'pricing' ? 'active' : '') + '"><a href="pricing.html"' + cur('pricing', 'pricing.html') + '>' + N.pricing + '</a></li>' +
        '<li class="' + (page === 'resources' ? 'active' : '') + '"><a href="resources.html"' + cur('resources', 'resources.html') + '>' + N.resources + '</a></li>' +
        '<li class="' + (page === 'about' ? 'active' : '') + '"><a href="about.html"' + cur('about', 'about.html') + '>' + N.why + '</a></li>' +
      '</ul></nav>' +
      '<div class="nav-right">' +
        '<div class="nav-contact"><a href="tel:' + CALL + '" class="nav-phone">' + CALL_D + '</a></div>' +
        langPill +
        '<a href="tel:' + CALL + '" class="nav-call" aria-label="' + N.callUs + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.11 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>' +
        '<a href="demo.html" class="btn btn-blue nav-cta" aria-label="' + DEMO_LABEL + '" data-short="' + N.demoShort + '"' + (page === 'demo' ? ' aria-current="page"' : '') + (CHOOSER ? ' aria-haspopup="dialog" data-demo-choose' : '') + '>' + DEMO_LABEL + '</a>' + '<button class="nav-burger" aria-label="' + N.menu + '" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span></span></button>' +
      '</div>' +
    '</div></header>' +
    '<div class="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="' + N.menu + '">' +
      '<button class="mm-close" aria-label="' + N.closeMenu + '">&times;</button>' +
      '<a href="index.html" class="mm-home"><img src="' + BASE + 'sano-logo.png?v=3ff2f195" alt="" width="26" height="26"/> SANO Systems</a>' +
      '<a href="what-we-run.html"' + mcur('product', 'what-we-run.html') + '>' + N.whatWeRun + '</a>' +
      '<a href="industries.html"' + mcur('industries', 'industries.html') + '>' + N.industries + '</a>' +
      '<a href="pricing.html"' + mcur('pricing', 'pricing.html') + '>' + N.pricing + '</a>' +
      '<a href="resources.html"' + mcur('resources', 'resources.html') + '>' + N.resources + '</a>' +
      '<a href="about.html"' + mcur('about', 'about.html') + '>' + N.why + '</a>' +
      '<a href="book.html">' + F.book + '</a>' +
      '<a href="tel:' + CALL + '">' + CALL_D + '</a>' +
      '<a href="#" data-lang-switch lang="' + LANGSW.hreflang + '" hreflang="' + LANGSW.hreflang + '">' + LANGSW.switchTo + '</a>' +
      '<a href="demo.html" class="btn btn-blue btn-lg"' + (CHOOSER ? ' aria-haspopup="dialog" data-demo-choose' : '') + '>' + DEMO_LABEL + '</a>' +
    '</div>';

  var indFoot = IND.slice(0, 4).map(function (i) {
    return '<a href="industry-' + i.slug + '.html">' + i.label + '</a>';
  }).join('') + '<a href="industries.html">' + F.allIndustries + '</a>';

  /* SANO's social accounts, quick links in the footer. Handles come from
     content/social-rollout/SOCIAL-ACCOUNTS.md (never guess one). Icons: Simple Icons (CC0). */
  var SOCIAL = [
    ['YouTube', 'https://www.youtube.com/@SanoSystemshq',
     'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
    ['Instagram', 'https://www.instagram.com/sanosystemshq/',
     'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
    ['Threads', 'https://www.threads.com/@sanosystemshq',
     'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z'],
    ['TikTok', 'https://www.tiktok.com/@sanosystemshq',
     'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'],
    ['X (Twitter)', 'https://x.com/sanosystemshq',
     'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z'],
    ['Facebook', 'https://www.facebook.com/profile.php?id=61594694144569',
     'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z']
  ];
  var socialFoot = SOCIAL.map(function (s) {
    return '<a href="' + s[1] + '" class="soc" target="_blank" rel="noopener">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + s[2] + '"/></svg>' + s[0] + '</a>';
  }).join('');

  var foot =
    '<footer><div class="wrap">' +
      '<nav aria-label="' + F.navLabel + '"><div class="foot-grid">' +
        '<div class="foot-brand">' +
          '<div class="brand"><img src="' + BASE + 'sano-logo.png?v=3ff2f195" alt="" width="30" height="30"/> SANO Systems</div>' +
          '<p>' + F.tagline + '</p>' +
          '<a href="tel:' + CALL + '" class="c">' + F.callUs + ' ' + CALL_D + '</a>' +
          '<a href="sms:' + PHONE + '?&body=' + encodeURIComponent(ES ? 'Quisiera una demostración para mi negocio' : 'I\'d like a demo for my business') + '" class="c">' + F.textUs + ' ' + PHONE_D + '</a>' +
          '<p class="foot-city">' + F.city + '</p>' +
        '</div>' +
        '<div class="foot-col"><h2 class="foot-col-h">' + F.colWhatWeRun + '</h2>' +
          '<a href="what-we-run.html#frontdesk">' + F.frontDesk + '</a><a href="what-we-run.html#reviews">' + F.reviews + '</a>' +
          '<a href="what-we-run.html#marketing">' + F.marketing + '</a><a href="what-we-run.html#backoffice">' + F.hiring + '</a><a href="sample-blueprint.html">' + F.blueprint + '</a></div>' +
        '<div class="foot-col"><h2 class="foot-col-h">' + F.colIndustries + '</h2>' + indFoot + '</div>' +
        '<div class="foot-col"><h2 class="foot-col-h">' + F.colCompany + '</h2>' +
          '<a href="about.html">' + F.why + '</a><a href="resources.html">' + F.resources + '</a><a href="pricing.html">' + F.pricing + '</a>' +
          '<a href="about.html#bilingual"' + (ES ? '' : ' lang="es"') + '>' + F.bilingual + '</a><a href="demo.html">' + F.demo + '</a><a href="book.html">' + F.book + '</a></div>' +
        '<div class="foot-col foot-social"><h2 class="foot-col-h">' + F.colFollow + '</h2>' + socialFoot + '</div>' +
      '</div></nav>' +
      '<div class="foot-base"><span>© 2026 SANO Systems LLC · ' + F.city + '</span>' +
        '<span><a href="privacy.html" style="color:#8A8A93">' + F.privacy + '</a> · <a href="terms.html" style="color:#8A8A93">' + F.terms + '</a> · <a href="/checkout/cancel/?lang=' + (document.documentElement.lang === 'es' ? 'es' : 'en') + '" style="color:#8A8A93">' + F.cancel + '</a></span></div>' +
    '</div></footer>';

  /* One source of truth for the risk-reversal + contact lines under every CTA.
     These were hardcoded in 18 files and had already drifted apart. Setup: full up front first,
     two payments as the option (CEO ruling M2, 2026-10-14). */
  /* Trim 10/27 (CEO go): one line each, every fact kept: 30 days, from go-live, on the monthly fee, taking it ends the
     minimum term, setup can be split in two, and the second half is on us if we don't deliver the approved blueprint. */
  /* Round 2 (10/27, all three reviewers): the line under every CTA is SHORT: 30 days, on the monthly, from go-live, plus a
     link to pricing's top terms strip (id="terms"), which keeps the full terms (minimum term, the two setup halves, the
     second half on us). Relative link, so /es/ pages land on /es/pricing.html#terms. */
  var GUARANTEE = I.guarantee || ('<strong>30-day money-back on the monthly, from go-live.</strong> ' +
    '<a href="pricing.html#terms" style="text-decoration:underline;text-underline-offset:3px">How setup is protected&nbsp;&rarr;</a>');
  var PHONE_LINK = '<a href="sms:' + PHONE + '?&body=' + encodeURIComponent(ES ? 'Quisiera una demostración para mi negocio' : 'I\'d like a demo for my business') + '">';
  /* the number never breaks across two lines */
  var PHONE_NW = '<span class="tel-nw">' + PHONE_D + '</span>';
  var CONTACT = I.contact ? I.contact.replace('[[PHONE_LINK]]', PHONE_LINK).replace('[[PHONE]]', PHONE_NW)
    : 'Or <a href="book.html">book a time</a>, or ' + PHONE_LINK + 'text ' + PHONE_NW + '</a>. A real person replies.';
  document.querySelectorAll('.cta-box').forEach(function (box) {
    var g = box.querySelector('.cta-guarantee'); if (g) g.innerHTML = GUARANTEE;
    var c = box.querySelector('.cta-phone:not(.cta-hire)'); if (c) c.innerHTML = CONTACT;
  });

  /* The picker's whole value is the branch it puts a visitor on. Every demo link
     that lives in the nav, the mobile menu or the footer used to drop it, so a
     visitor who read the dental blueprint arrived at a blank form. Carry it. */
  var IND_CTX = '';
  try {
    var q0 = new URLSearchParams(location.search).get('ind');
    var stored = null;
    try { stored = sessionStorage.getItem('sano_ind'); } catch (e0) {}
    IND_CTX = q0 || document.body.getAttribute('data-ind') || stored || '';
    if (IND_CTX && !IND.some(function (x) { return x.slug === IND_CTX; })) IND_CTX = '';
    if (IND_CTX) { try { sessionStorage.setItem('sano_ind', IND_CTX); } catch (e1) {} }
  } catch (e) { IND_CTX = ''; }
  function carryInd(force) {
    if (!IND_CTX) return;
    document.querySelectorAll('a[href^="demo.html"]').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      var hash = h.indexOf('#') > -1 ? h.slice(h.indexOf('#')) : '';
      var base = hash ? h.slice(0, h.indexOf('#')) : h;
      var bits = base.split('?');
      var sp = new URLSearchParams(bits[1] || '');
      /* force: the visitor just changed their mind in the picker, so an older
         industry already on the link must be overwritten, not kept. */
      if (sp.get('ind') && !force) return;
      sp.set('ind', IND_CTX);
      a.setAttribute('href', bits[0] + '?' + sp.toString() + hash);
    });
    /* A visitor on a non-HVAC branch should not be closed with the HVAC artifact.
       Scoped to CTA buttons only -- nav and footer links to it are navigation, not
       an ask -- and reversible, because the visitor can change their mind.
       Never on the pricing page itself: there "See what it costs" would point at
       the page the visitor is already reading. */
    if (page === 'pricing' || HERE === 'pricing.html') return;
    document.querySelectorAll('.cta-box a[href], .hero-cta a[href]').forEach(function (a) {
      if (!a.hasAttribute('data-orig-href')) {
        if (!/^sample-blueprint\.html/.test(a.getAttribute('href') || '')) return;
        a.setAttribute('data-orig-href', a.getAttribute('href'));
        a.setAttribute('data-orig-text', a.textContent);
      }
      if (IND_CTX && IND_CTX !== 'hvac') {
        a.setAttribute('href', 'pricing.html');
        a.textContent = I.seeCost || 'See what it costs';
      } else {
        a.setAttribute('href', a.getAttribute('data-orig-href'));
        a.textContent = a.getAttribute('data-orig-text');
      }
    });
  }

  /* The trade page spends its whole middle section getting the owner to choose a
     level, then threw that choice away at the handoff: every CTA linked to
     demo.html?ind=<trade> with no plan, while demo.html already reads ?plan= and
     the pricing page already passes it. Carry it exactly the way we carry the
     industry. No-op on pages without a tier switch, so pricing.html keeps the
     plan its own buttons set. */
  /* A buyer who picks a level on pricing.html arrives here as ?plan=scale. The tier
     switch below defaults to Growth, and carryPlan() then wrote that default over
     their choice — so the pricing-first path silently downgraded every Scale and
     Total prospect. Adopt an incoming plan before anything reads the switch, and
     persist it the way sano_ind is already persisted so it survives the next hop. */
  /* Returns true only when the visitor's own earlier pick was adopted. The switch
     shows Growth by default, but a default is not a choice: carrying it would tell
     the demo form (and the lead) "Growth — $999/mo" for someone who never touched it. */
  function adoptPlan() {
    var incoming = '';
    try { incoming = new URLSearchParams(location.search).get('plan') || ''; } catch (e) {}
    if (!incoming) { try { incoming = sessionStorage.getItem('sano_plan') || ''; } catch (e) {} }
    if (!incoming) return false;
    var radio = document.getElementById('t-' + incoming);
    if (!radio || !radio.classList.contains('tier-radio')) return false;
    radio.checked = true;
    try { sessionStorage.setItem('sano_plan', incoming); } catch (e) {}
    return true;
  }

  function carryPlan() {
    var picked = document.querySelector('.tier-radio:checked');
    if (!picked) return;
    var plan = picked.id.replace(/^t-/, '');
    /* remember the latest pick, including a change of mind made on this page */
    try { sessionStorage.setItem('sano_plan', plan); } catch (e) {}
    document.querySelectorAll('a[href^="demo.html"]').forEach(function (a) {
      var h = a.getAttribute('href') || '';
      var hash = h.indexOf('#') > -1 ? h.slice(h.indexOf('#')) : '';
      var base = hash ? h.slice(0, h.indexOf('#')) : h;
      var bits = base.split('?');
      var sp = new URLSearchParams(bits[1] || '');
      sp.set('plan', plan);
      a.setAttribute('href', bits[0] + '?' + sp.toString() + hash);
    });
  }

  var navMount = document.getElementById('site-nav');
  var footMount = document.getElementById('site-footer');
  if (navMount) navMount.innerHTML = nav;
  if (footMount) footMount.innerHTML = foot;
  if (window.SANO_LANG_WIRE) window.SANO_LANG_WIRE();
  carryInd();
  if (adoptPlan()) carryPlan();
  /* the visitor can change level any number of times before they click */
  document.querySelectorAll('.tier-radio').forEach(function (r) {
    r.addEventListener('change', carryPlan);
  });

  /* Escape closes an open capability sheet, the way it already closes the mobile
     menu. The sheet is pure CSS (a radio group), so this is the one thing it
     cannot do for itself; with JS off, the scrim and the close button still
     close it, exactly as before. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('input[name="capopen"]:checked');
    var none = document.getElementById('co-none');
    if (!open || !none || open === none) return;
    none.checked = true;
    /* put focus back on the tile that was opened (the checked radio IS the tile), not adrift at
       the top -- and without scrolling the page away from where the visitor was reading */
    try { open.focus({ preventScroll: true }); } catch (err) {}
  });
  /* While a sheet is open it is the only thing on screen (the scrim covers the page), so Tab
     must not wander to controls behind it: focus cycles between the open tile and the sheet's
     × (a <label for="co-none" tabindex="0">, build/trade.mjs) -- B041. Only while the sheet is
     really showing (it sits inside the "See all" drawer) and never under the mobile menu. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var open = document.querySelector('input[name="capopen"]:checked');
    if (!open || open.id === 'co-none' || (open.closest && open.closest('[inert]'))) return;
    var sheet = open.nextElementSibling && open.nextElementSibling.nextElementSibling;
    if (!sheet || !sheet.classList.contains('cap-sheet') || !sheet.getClientRects().length) return;
    /* the cycle: the open tile, then whatever can take focus inside its sheet (today: the ×) */
    var f = [open].concat([].filter.call(sheet.querySelectorAll('a[href],button,input,select,textarea,[tabindex]'),
      function (el) { return el.tabIndex >= 0 && el.getClientRects().length; }));
    if (f.length < 2) return;
    var i = f.indexOf(document.activeElement);
    /* focus somewhere behind the scrim: Tab goes into the sheet, Shift+Tab to its last control */
    var to = i < 0 ? (e.shiftKey ? f[f.length - 1] : f[1]) : f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length];
    e.preventDefault();
    try { to.focus({ preventScroll: true }); } catch (err) {}
  });
  /* a tap or click on the scrim or the × closes the sheet AND hands focus back to its tile,
     so a keyboard or screen-reader visitor continues from where they were */
  document.addEventListener('click', function (e) {
    var c = e.target && e.target.closest ? e.target.closest('.cap-sheet label.cs-scrim, .cap-sheet label.cs-x') : null;
    if (!c) return;
    var sheet = c.closest('.cap-sheet');
    var tile = sheet.previousElementSibling && sheet.previousElementSibling.previousElementSibling;
    var none = document.getElementById('co-none');
    if (!tile || !none || !tile.classList.contains('cap-radio')) return;
    e.preventDefault();
    none.click();
    try { tile.focus({ preventScroll: true }); } catch (err) {}
  });

  document.querySelectorAll('.nav-links > li').forEach(function (li) {
    var trigger = li.querySelector('a'); var dd = li.querySelector('.dropdown');
    if (!trigger || !dd) return;
    trigger.setAttribute('aria-expanded', 'false');
    dd.setAttribute('role', 'group');
    li.addEventListener('focusin', function () {
      if (li.classList.contains('dismissed')) return;
      trigger.setAttribute('aria-expanded', 'true');
    });
    li.addEventListener('focusout', function (e) {
      if (!li.contains(e.relatedTarget)) { trigger.setAttribute('aria-expanded', 'false'); li.classList.remove('dismissed'); }
    });
    li.addEventListener('mouseleave', function () { li.classList.remove('dismissed'); });
    li.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        li.classList.add('dismissed');
        trigger.setAttribute('aria-expanded', 'false');
        trigger.focus();
      } else if (li.classList.contains('dismissed')) {
        li.classList.remove('dismissed');
      }
    });
  });

  var burger = document.querySelector('.nav-burger');
  var menu = document.querySelector('.mobile-menu');
  function setMenu(open) {
    if (!menu || !burger) return;
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    [document.querySelector('header'), document.getElementById('main'), document.getElementById('site-footer'), document.querySelector('.skip')]
      .forEach(function (el) { if (!el) return; if (open) { el.setAttribute('inert',''); } else { el.removeAttribute('inert'); } });
    var skip = document.querySelector('.skip');
    if (skip) { if (open) { skip.setAttribute('tabindex','-1'); } else { skip.removeAttribute('tabindex'); } }
  }
  var closeBtn = menu ? menu.querySelector('.mm-close') : null;
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = !menu.classList.contains('open');
      setMenu(open);
      if (open) { var f = menu.querySelector('.mm-close') || menu.querySelector('a'); if (f) f.focus(); }
    });
    /* focus goes back to the burger WITHOUT scrolling: the visitor stays where they were reading */
    if (closeBtn) closeBtn.addEventListener('click', function () { setMenu(false); burger.focus({ preventScroll: true }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus({ preventScroll: true }); } });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    /* rotating to desktop must never leave the scroll lock on. Asked of the same media
       query the CSS uses (the burger shows up to 1140px), so the two can never drift. */
    var deskMQ = window.matchMedia ? window.matchMedia('(min-width:1141px)') : null;
    window.addEventListener('resize', function () { if ((deskMQ ? deskMQ.matches : window.innerWidth > 1140) && menu.classList.contains('open')) setMenu(false); });
  }

  /* ---- the demo chooser (11/18, Brandon's pick: option A, "two big cards") ----
     Phone: a sheet slides up from the bottom. Computer: a box in the middle. On a business page "See the web app" jumps to
     that page's web app (#app-stage); anywhere else it shows the business list first. Styles: styles.css "the Demo chooser". */
  if (CHOOSER) {
    var APPS = IND.filter(function (i) { return i.slug !== 'dental' && i.slug !== 'med-spa'; });
    var onTrade = !!document.getElementById('app-stage') && APPS.some(function (i) { return i.slug === IND_SLUG; });
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    var svg = function (d, w) { return '<svg width="' + w + '" height="' + w + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + d + '</svg>'; };
    var I_APP = svg('<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="10" y1="18" x2="14" y2="18"/><line x1="9" y1="7" x2="15" y2="7"/><line x1="9" y1="11" x2="13" y2="11"/>', 26);
    var I_CALL = svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>', 26);
    var I_NEXT = svg('<polyline points="9 6 15 12 9 18"/>', 18), I_BACK = svg('<polyline points="15 6 9 12 15 18"/>', 18);
    var X_BTN = '<button type="button" class="dc-x" data-dc="close" aria-label="Close">&times;</button>';
    var dcBox = null, dcBack = null, dcFrom = null;
    var dcMain = function () {
      return X_BTN + '<h2 class="dc-h" id="dc-title">Which demo?</h2><p class="dc-sub">Pick one. Each takes a few minutes.</p>' +
        '<div class="dc-cards">' +
          '<a class="dc-card" href="' + (onTrade ? '#app-stage' : 'industries.html') + '" data-dc="app"><span class="dc-ico">' + I_APP + '</span>' +
            '<span class="dc-txt"><b>See the web app</b><span>' + (onTrade ? 'Tap through the one we’d run for you.' : 'Pick your business, then tap through it, with sample numbers.') + '</span></span><span class="dc-go">' + I_NEXT + '</span></a>' +
          '<a class="dc-card dc-call" href="tel:' + DEMO_LINE.e164 + '"><span class="dc-ico">' + I_CALL + '</span>' +
            '<span class="dc-txt"><b>Hear your phone answered</b><span>Call our demo line, <span class="dc-num">' + DEMO_LINE.display + '</span>. Any hour.</span></span><span class="dc-go">' + I_NEXT + '</span></a>' +
        '</div>' +
        '<p class="dc-foot">Rather talk it through? <a href="demo.html' + (IND_SLUG ? '?ind=' + encodeURIComponent(IND_SLUG) : '') + '">Request a demo&nbsp;&rarr;</a></p>';
    };
    var dcList = function () {
      return X_BTN + '<button type="button" class="dc-backbtn" data-dc="back">' + I_BACK + 'Back</button>' +
        '<h2 class="dc-h" id="dc-title">Which business is yours?</h2><p class="dc-sub">You’ll land on its web app, with sample numbers.</p>' +
        '<div class="dc-list">' + APPS.map(function (i) {
          return '<a href="industry-' + i.slug + '.html#app-stage">' + esc(i.label) + '<span class="dc-go">' + I_NEXT + '</span></a>';
        }).join('') + '</div>';
    };
    var dcInert = function (on) {
      [document.querySelector('header'), document.getElementById('main'), document.getElementById('site-footer'), document.querySelector('.skip')]
        .forEach(function (el) { if (!el) return; if (on) { el.setAttribute('inert', ''); } else { el.removeAttribute('inert'); } });
    };
    var dcFill = function (html, focusSel) {
      dcBox.innerHTML = html;
      var f = dcBox.querySelector(focusSel || '.dc-card'); if (f) f.focus({ preventScroll: true });
    };
    var dcClose = function (leaving) {
      if (!dcBox) return;
      var b = dcBox, k = dcBack; dcBox = dcBack = null;
      document.documentElement.classList.remove('dc-on');
      dcInert(false); document.body.style.overflow = '';
      setTimeout(function () { b.remove(); k.remove(); }, 260);
      if (!leaving && dcFrom) dcFrom.focus({ preventScroll: true });
    };
    var dcOpen = function (from) {
      if (dcBox) return;
      dcFrom = from || null;
      dcBack = document.createElement('div'); dcBack.className = 'dc-back';
      dcBox = document.createElement('div'); dcBox.className = 'dc';
      dcBox.setAttribute('role', 'dialog'); dcBox.setAttribute('aria-modal', 'true'); dcBox.setAttribute('aria-labelledby', 'dc-title');
      document.body.appendChild(dcBack); document.body.appendChild(dcBox);
      dcFill(dcMain());
      dcInert(true); document.body.style.overflow = 'hidden';
      dcBack.addEventListener('click', function () { dcClose(); });
      dcBox.addEventListener('click', function (e) {
        var t = e.target.closest('[data-dc]');
        if (!t) {
          var l = e.target.closest('a[href]');
          /* Harold 11/18: on a computer a tel: click dials nothing, so the box (and the number) stays put */
          if (l && !(/^tel:/.test(l.getAttribute('href')) && window.innerWidth >= 760)) dcClose(true);
          return;
        }
        var k = t.getAttribute('data-dc');
        if (k === 'close') { e.preventDefault(); dcClose(); }
        else if (k === 'back') { e.preventDefault(); dcFill(dcMain()); }
        else if (k === 'app' && !onTrade) { e.preventDefault(); dcFill(dcList(), '.dc-backbtn'); }
        else if (k === 'app') { dcClose(true); }
      });
      requestAnimationFrame(function () { requestAnimationFrame(function () { document.documentElement.classList.add('dc-on'); }); });
    };
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-demo-choose]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button > 0) return; /* a new-tab click keeps the plain link */
      e.preventDefault(); e.stopPropagation();
      var fromMenu = !!a.closest('.mobile-menu');
      if (fromMenu) setMenu(false);
      dcOpen(fromMenu ? burger : a);
    }, true);
    document.addEventListener('keydown', function (e) {
      if (!dcBox) return;
      if (e.key === 'Escape') { e.preventDefault(); dcClose(); return; }
      if (e.key !== 'Tab') return;
      var f = dcBox.querySelectorAll('a[href], button'); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* Pricing on a phone: the "Show the five hiring & team systems" toggle is a checkbox
     (no JS needed); Space already works, Enter should too, as on any button. */
  document.querySelectorAll('.price .gx').forEach(function (c) {
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); c.click(); } });
  });

  /* Sample app (trade pages): its screens are CSS radios. A tap never scrolls the page
     (styles.css pins the radios to the viewport); with the KEYBOARD, bring the control
     the visitor is on, and the screen it changed, into view. */
  /* A tap on one of their labels (the app's tabs, tiles, threads, contacts; the capability tiles) checks the
     hidden input without the browser's focus-scroll -- the inputs live away from their labels, and while the
     block is still sliding in (.reveal) the CSS pin cannot hold them. Focus still lands on the input. */
  document.addEventListener('click', function (e) {
    var l = e.target && e.target.closest ? e.target.closest('.appdemo label[for], label.cap[for]') : null;
    if (!l) return;
    var inp = document.getElementById(l.getAttribute('for'));
    if (!inp || l.contains(inp) || (inp.type !== 'radio' && inp.type !== 'checkbox')) return;
    e.preventDefault();
    inp.click();
    try { inp.focus({ preventScroll: true }); } catch (err) {}
  });
  var kbd = false;
  document.addEventListener('keydown', function () { kbd = true; }, true);
  document.addEventListener('pointerdown', function () { kbd = false; }, true);
  document.querySelectorAll('.appdemo input[type="radio"]').forEach(function (r) {
    function show() {
      if (!kbd) return;
      var ls = document.querySelectorAll('.appdemo .adnav label[for="' + r.id + '"], .appdemo label[for="' + r.id + '"]');
      for (var i = 0; i < ls.length; i++) {
        if (ls[i].getClientRects().length) { try { ls[i].scrollIntoView({ block: 'nearest' }); } catch (e) {} return; }
      }
    }
    r.addEventListener('focus', show);
    r.addEventListener('change', show);
  });

  /* the header/ribbon mount after the browser resolved the fragment — re-scroll */
  if (location.hash) {
    /* fragments arrive from the wild (#_=_, tracking junk) — never let a bad
       selector throw and kill the reveal system below */
    var target = null;
    try { target = document.getElementById(location.hash.slice(1)); } catch (e) {}
    if (target) requestAnimationFrame(function () { target.scrollIntoView(); });
  }

  /* Reveal-on-scroll animation with a hard guarantee that content is NEVER
     left invisible (a real customer read the un-revealed dark bands as "broken"). */
  function sweep() {
    var vh = window.innerHeight || 800;
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) {
      if (el.getBoundingClientRect().top < vh + 300) el.classList.add('in');
    });
  }
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries, o) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); o.unobserve(e.target); } });
    }, { threshold: 0, rootMargin: '0px 0px 300px 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { obs.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
  window.addEventListener('scroll', sweep, { passive: true });
  window.addEventListener('resize', sweep);
  sweep();
  /* timer-driven sweep does not depend on scroll events firing; after 4s,
     reveal everything unconditionally so nothing can ever stay hidden. */
  var ticks = 0;
  var iv = setInterval(function () {
    sweep();
    if (++ticks > 16) { document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); }); clearInterval(iv); }
  }, 250);
})();
