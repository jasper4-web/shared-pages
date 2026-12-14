// Shared by the 3 "Talk to Claude" mockups (E3, crew 12/13): icons (his side's set + a few), the made-up receipts data,
// drawn receipt photos, the status bar + tab bar, and the moment switch (?m=1..6 · ?still=1 · ?bp_speed=N).
// Every word a job shows comes from CONTRACT.md §8 (FROZEN 12/13 4:35 PM). Made-up people and numbers only.
(function () {
  "use strict";
  // ── icons: his side's V4I paths (worker/deck/js/j88-v4-shell.mjs) + the few a chat needs ──
  var P = {
    money: '<circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/>',
    mega: '<path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14"/><path d="M8 6v8"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    paper: '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    pay: '<path d="M12 17V7"/><path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8"/><path d="M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z"/>',
    flag: '<path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    mac: '<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>',
    chev: '<path d="m9 18 6-6-6-6"/>', chevd: '<path d="m6 9 6 6 6-6"/>', back: '<path d="m15 18-6-6 6-6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    lock: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    gear: '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"/><circle cx="12" cy="12" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    cam: '<path d="M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"/><circle cx="12" cy="13" r="3"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    folder: '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    todo: '<path d="M13 5h8"/><path d="M13 12h8"/><path d="M13 19h8"/><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/>',
    sales: '<path d="M16 7h6v6"/><path d="m22 7-8.5 8.5-5-5L2 17"/>',
    bible: '<path d="M10 2v8l3-3 3 3V2"/><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
    msgs: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/>',
    clip: '<path d="m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551"/>',
    up: '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    play: '<path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.4-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z"/>',
    stop: '<rect x="6" y="6" width="12" height="12" rx="2.5"/>',
    pen: '<path d="M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z"/>',
    image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
    wave: '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
    resume: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    hourglass: '<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>',
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    eye: '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>'
  };
  // the Claude mark: a plain 4-point spark (filled), never anyone's logo
  var SPARK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5c.5 4.9 2.6 8.4 10.5 10.5-7.9 2.1-10 5.6-10.5 10.5C11.5 17.6 9.4 14.1 1.5 12 9.4 9.9 11.5 6.4 12 1.5z"/></svg>';
  function ic(name, size, cls, sw) {
    var s = size || 20;
    return '<svg class="ic2' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" style="width:' + s + 'px;height:' + s + 'px' + (sw ? ';stroke-width:' + sw : '') + '" aria-hidden="true">' + (P[name] || "") + '</svg>';
  }
  function clav(size) { size = size || 28; return '<span class="clav" style="width:' + size + 'px;height:' + size + 'px">' + SPARK + '</span>'; }

  // ── switches: ?m=N opens that moment · ?still=1 freezes live parts (for the picture frames) · ?bp_speed=N fast-forward ──
  var q = new URLSearchParams(location.search);
  var SPEED = Math.max(1, +(q.get("bp_speed") || 1));
  var STILL = q.has("still");
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms / SPEED); }); }

  // ── made-up receipt photos (drawn, so no real photo is ever on the page) ──
  var RC = [
    { bg: ["#4a4d52", "#2b2d31"], rot: -5, w: 92, logo: "#c8102e", logo2: "#1d4f91", lines: 9, dots: "#5b5e63" },   // warehouse store on a dark counter
    { bg: ["#3a3a3c", "#1f1f21"], rot: 7, w: 84, logo: "#1d4f91", logo2: "#f2a900", lines: 6, dots: "#444" },       // gas, car seat
    { bg: ["#a47a52", "#6e4d30"], rot: -9, w: 86, logo: "#d52b1e", logo2: "#ffd400", lines: 6, dots: "#8c6440" },    // gas, wood table
    { bg: ["#d9d6cf", "#b9b5ad"], rot: 4, w: 94, logo: "#c8102e", logo2: "#1d4f91", lines: 8, dots: "#c9c5bd" }      // warehouse store, kitchen counter
  ];
  var RCACHE = {};
  function receipt(i) {
    if (RCACHE[i]) return RCACHE[i];
    var r = RC[i % 4], x = 100 - r.w / 2, lines = "", y = 50, k;
    var seed = i * 7 + 3;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (k = 0; k < r.lines; k++) {
      var lw = 26 + rnd() * 34;
      lines += '<rect x="' + (x + 9) + '" y="' + y + '" width="' + lw.toFixed(1) + '" height="4.2" rx="1" fill="#9a968d" opacity=".75"/>' +
        '<rect x="' + (x + r.w - 9 - 14) + '" y="' + y + '" width="14" height="4.2" rx="1" fill="#8a867d" opacity=".8"/>';
      y += 10;
    }
    var specks = "";
    for (k = 0; k < 40; k++) specks += '<circle cx="' + (rnd() * 200).toFixed(1) + '" cy="' + (rnd() * 200).toFixed(1) + '" r="' + (0.6 + rnd() * 1.4).toFixed(1) + '" fill="' + r.dots + '" opacity=".55"/>';
    var bars = "";
    for (k = 0; k < 26; k++) { var bw = rnd() > 0.6 ? 2.2 : 1.1; bars += '<rect x="' + (x + 16 + k * 2.4).toFixed(1) + '" y="' + (y + 22) + '" width="' + bw + '" height="13" fill="#2a2a2a"/>'; }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="400" height="400">' +
      '<defs><radialGradient id="l" cx="35%" cy="30%" r="85%"><stop offset="0" stop-color="' + r.bg[0] + '"/><stop offset="1" stop-color="' + r.bg[1] + '"/></radialGradient>' +
      '<linearGradient id="p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f6f4ee"/><stop offset="1" stop-color="#e6e2d8"/></linearGradient>' +
      '<filter id="s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.5"/></filter></defs>' +
      '<rect width="200" height="200" fill="url(#l)"/>' + specks +
      '<g transform="rotate(' + r.rot + ' 100 100)">' +
      '<rect x="' + (x + 3) + '" y="10" width="' + r.w + '" height="' + (y + 44) + '" fill="#000" opacity=".45" filter="url(#s)"/>' +
      '<path d="M' + x + ' 6 h' + r.w + ' v' + (y + 40) + ' l-6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 -6 4 -6 -4 V6z" fill="url(#p)"/>' +
      '<rect x="' + (x + r.w / 2 - 22) + '" y="14" width="26" height="11" rx="2" fill="' + r.logo + '"/><rect x="' + (x + r.w / 2 + 6) + '" y="14" width="16" height="11" rx="2" fill="' + r.logo2 + '"/>' +
      '<rect x="' + (x + r.w / 2 - 20) + '" y="31" width="40" height="3.6" rx="1" fill="#8a867d"/><rect x="' + (x + r.w / 2 - 14) + '" y="38" width="28" height="3.6" rx="1" fill="#a39f96"/>' +
      lines +
      '<rect x="' + (x + 9) + '" y="' + (y + 4) + '" width="30" height="6" rx="1" fill="#3d3b37"/><rect x="' + (x + r.w - 9 - 20) + '" y="' + (y + 4) + '" width="20" height="6" rx="1" fill="#3d3b37"/>' +
      bars + '</g>' +
      '<rect width="200" height="200" fill="url(#l)" opacity=".08"/></svg>';
    RCACHE[i] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    return RCACHE[i];
  }
  function rimg(i, cls, w, h, radius) {
    return '<img class="rph' + (cls ? " " + cls : "") + '" src="' + receipt(i) + '" alt="Receipt photo ' + (i + 1) + '" width="' + w + '" height="' + (h || w) + '" style="width:' + w + 'px;height:' + (h || w) + 'px;border-radius:' + (radius == null ? 10 : radius) + 'px">';
  }

  // ── the made-up data (same in all 3 options, so he compares the format, not the words) ──
  var D = {
    day: "SUN 12/13",
    card: { title: "File this week’s receipts", rule: "every Friday", late: "Late 2 days", sub: "Every receipt from the week filed, added up and sent to the CPA by Friday." },
    note: "These are from Costco + gas",
    voice: { len: "0:06", said: "Both gas stops were work drives." },
    steps: ["Read the 4 receipts", "Sort them: supplies + gas", "File them in Money › Receipts", "Make a one-page summary", "Email the summary to your CPA"],
    found: [["Costco", "Tue 12/8", "$186.42"], ["Gas", "Wed 12/9", "$58.10"], ["Costco", "Thu 12/10", "$92.17"], ["Gas", "Fri 12/11", "$61.75"]],
    total: "$398.44", supplies: "$278.59", gas: "$119.85",
    folder: "Money › Receipts › Week of Dec 7",
    pdf: { name: "Receipts, week of Dec 7.pdf", meta: "1 page · 84 KB" },
    // the approval (CONTRACT §3): action send · exact target · exact text · suggested_by · why · 72 h
    ok: {
      label: "Waiting on you: send email to Dana Cole, CPA",
      ask: "Email the summary to your CPA?",
      to: "Dana Cole, CPA", addr: "dana@example.com",
      subject: "Receipts, week of Dec 7: 4 receipts, $398.44",
      body: "Hi Dana,\n\nThis week’s receipts are attached: 4 receipts, $398.44.\n• Office supplies (Costco): $278.59\n• Gas, work driving: $119.85\n\nThe photos and a one-page summary are attached.\n\nThanks!",
      files: ["Receipts, week of Dec 7.pdf", "4 photos"],
      by: "your card “File this week’s receipts”",
      why: "Your card says the receipts go to your CPA every Friday.",
      ends: "No answer by Wed 12/16, 4:11 PM counts as No."
    },
    doneAt: "4:12 PM",
    memory: "Saved to this card’s memory: Dana gets the summary every Friday.",
    // the Claude inbox (general chats + card chats). Labels are CONTRACT §8 words.
    inbox: [
      { id: "gas", kind: "inbox", title: "Gas receipt", hat: null, label: "New", tone: "new", time: "4:15 PM", unread: true, photo: 1,
        prev: "Looks like gas from today, $44.20.", move: "Money › File this week’s receipts" },
      { id: "rc", kind: "card", title: "File this week’s receipts", hat: "money", label: "Done", tone: "good", time: "4:12 PM",
        prev: "Sent to Dana at 4:12 PM. 4 receipts, $398.44." },
      { id: "fb", kind: "card", title: "Draft Tuesday’s Facebook post", hat: "marketing", label: "Waiting on you: post to the SANO Facebook page", short: "Waiting on you", tone: "due", time: "4:02 PM", unread: true,
        prev: "Two versions are ready. Post the short one or the story one?" },
      { id: "ev", kind: "card", title: "Find 3 chamber events in January", hat: "clients", label: "In line, #2", tone: "wait", time: "3:50 PM",
        prev: "Starts after the job ahead of it." },
      { id: "pr", kind: "inbox", title: "Compare two flyer printers", hat: null, label: "Waiting for the Mac mini", tone: "wait", time: "3:41 PM",
        prev: "Starts as soon as the Mac mini answers again." },
      { id: "ins", kind: "card", title: "Read the insurance renewal letter", hat: "papers", label: "Interrupted · Resume?", tone: "late", time: "2:58 PM",
        prev: "Stopped at step 2 of 4 when the Mac mini restarted. Nothing was sent." }
    ],
    hats: { money: ["Money", "money", "#FF3B30"], marketing: ["Marketing", "mega", "#AF52DE"], clients: ["Clients", "star", "#FF9500"], papers: ["Papers", "paper", "#8E8E93"], payroll: ["Payroll", "pay", "#34C759"] }
  };

  // ── the phone's own bars ──
  function statusBar(time, cls) {
    return '<div class="sb' + (cls ? " " + cls : "") + '" id="sb"><span class="mono" id="sbTime">' + (time || "4:08") + '</span><span class="r">' +
      '<svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor" aria-hidden="true"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>' +
      '<svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true"><path d="M8 2.3c2.3 0 4.4.9 6 2.4l1.2-1.3C13.3 1.6 10.8.5 8 .5S2.7 1.6.8 3.4L2 4.7c1.6-1.5 3.7-2.4 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3C11.4 4.8 9.8 4.1 8 4.1s-3.4.7-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3zm0 3.6c-.6 0-1.1.2-1.5.6L8 11.7l1.5-1.6c-.4-.4-.9-.6-1.5-.6z"/></svg>' +
      '<svg width="27" height="13" viewBox="0 0 27 13" aria-hidden="true"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="9" rx="2.5" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="currentColor" opacity=".45"/></svg>' +
      '</span></div>';
  }
  var TABS = [["todo", "To do", "todo"], ["money", "Money", "money"], ["sales", "Sales", "sales"], ["mkt", "Marketing", "mega"], ["bible", "Bible", "bible"], ["msgs", "Messages", "msgs"]];
  function tabBar(on, badges, id) {
    badges = badges || {};
    return '<nav class="tabs" id="' + (id || "tabs") + '" aria-label="Tabs">' + TABS.map(function (t) {
      var b = badges[t[0]];
      return '<button type="button" class="tab' + (t[0] === on ? " on" : "") + '" data-tab="' + t[0] + '">' + ic(t[2], 22) + '<span>' + t[1] + '</span>' + (b ? '<b' + (b.cl ? ' class="cl"' : '') + '>' + (b.n || b) + '</b>' : "") + '</button>';
    }).join("") + '</nav><div class="edge"></div>';
  }
  function hatTile(key, size, radius) {
    var h = D.hats[key]; size = size || 30;
    if (!h) return '<span class="hattile" style="width:' + size + 'px;height:' + size + 'px;border-radius:' + (radius == null ? 8 : radius) + 'px;background:var(--clT);color:var(--clD);display:grid;place-items:center;flex:none">' + ic("msgs", Math.round(size * .55)) + '</span>';
    return '<span class="hattile" style="width:' + size + 'px;height:' + size + 'px;border-radius:' + (radius == null ? 8 : radius) + 'px;background:' + h[2] + ';color:#fff;display:grid;place-items:center;flex:none">' + ic(h[1], Math.round(size * .58), "", 2.1) + '</span>';
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function nl(s) { return esc(s).replace(/\n/g, "<br>"); }

  // ── the moment switch: each page sets M.scenes = {1: fn, …}; the options page sends {go:N} ──
  var M = { ic: ic, clav: clav, SPARK: SPARK, receipt: receipt, rimg: rimg, D: D, statusBar: statusBar, tabBar: tabBar, hatTile: hatTile, esc: esc, nl: nl,
    wait: wait, SPEED: SPEED, STILL: STILL, q: q, cur: 0, run: 0, scenes: {} };
  M.go = function (n, opts) {
    n = Math.max(1, Math.min(6, +n || 1));
    M.run++;                                   // a newer go() cancels any live sequence still playing
    M.cur = n;
    document.documentElement.setAttribute("data-m", n);
    var f = M.scenes[n]; if (f) f(opts || {}, M.run);
    try { parent.postMessage({ e3moment: n, page: document.title }, "*"); } catch (e) {}
  };
  M.alive = function (run) { return run === M.run; };
  M.setTime = function (t) { var e = document.getElementById("sbTime"); if (e) e.textContent = t; };
  window.addEventListener("message", function (ev) { var d = ev.data || {}; if (d && d.go) M.go(d.go, { fromParent: true }); });
  M.start = function () { M.go(+(q.get("m") || 1), { first: true }); };
  window.M = M;
})();
