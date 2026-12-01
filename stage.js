// StageCase-Bühne (Startseite): Produkte auf der Videowand, Optionen als Lichter im Rigg oder dort, wo sie auf der Bühne genutzt werden.
// Gleiche Daten wie universe.js (Sternenhimmel). Zeichnet in <section id="uni">.
(() => {
const box = document.getElementById('uni'); if (!box) return;
const cv = box.querySelector('canvas.u-sky'), cx = cv.getContext('2d'), card = box.querySelector('.u-card');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FD = '"Avenir Next", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif';
const de = () => (document.documentElement.lang || 'de').startsWith('de');
const L = (o) => typeof o === 'string' ? o : (de() ? o.de : o.en);

const CAT = {
  core:   { n: { de: 'Programme', en: 'Apps' }, c: '#ffffff' },
  daw:    { n: { de: 'Ableton', en: 'Ableton' }, c: '#e6e6ee' },
  ctrl:   { n: { de: 'Steuergeräte', en: 'Controllers' }, c: '#ff9f0a' },
  pre:    { n: { de: 'Presets je Song', en: 'Presets per song' }, c: '#ff6b5b' },
  mix:    { n: { de: 'In-Ear-Pulte', en: 'In-ear mixers' }, c: '#64d2ff' },
  light:  { n: { de: 'Licht', en: 'Lights' }, c: '#ffd60a' },
  screen: { n: { de: 'Tablets', en: 'Tablets' }, c: '#ff6fae' },
  data:   { n: { de: 'Austausch', en: 'Exchange' }, c: '#d8e2ff' },
  audio:  { n: { de: 'Audio', en: 'Audio' }, c: '#30d1b0' },
};
const N = [
  { id: 'sc', t: 'StageCase', s: { de: 'Mit Ableton Live', en: 'With Ableton Live' }, x: 0, y: 0, cat: 'core', col: '#34c759', logo: 'sc', r: 1, href: 'live/',
    p: { de: 'Setliste, Click, Lead Sheet, Looper, Licht und Geräte folgen dem Song. Läuft auf dem Mac neben Live und zeigt sich auf jedem Tablet im Raum.',
         en: 'Setlist, click, lead sheet, loopers, lights and devices follow the song. Runs on the Mac next to Live and shows up on every tablet in the room.' } },
  { id: 'go', t: 'StageCase Go', s: { de: 'Ohne DAW', en: 'No DAW' }, x: -.58, y: .5, cat: 'core', col: '#0a84ff', logo: 'go', r: .72, href: 'go/',
    p: { de: 'Für Bands ohne Ableton: Songs mit Tempo und Takten, Setlisten in Minuten, Click und Einzähler aufs Pult, eine Playback-Spur je Song.',
         en: 'For bands without Ableton: songs with tempo and bars, setlists in minutes, click and count-in to the desk, one playback track per song.' } },
  { id: 'pl', t: 'StageCase Player', s: { de: 'iPad-App', en: 'iPad app' }, x: .58, y: .5, cat: 'core', col: '#bf5af2', logo: 'pl', r: .72,
    p: { de: 'Spielt StageCase-Pakete allein auf dem iPad: Setlisten, Click, Stems, Akkorde, Texte und Presets je Song. Änderungen gehen als Paket zurück an StageCase.',
         en: 'Plays StageCase packs on its own on the iPad: setlists, click, stems, chords, lyrics and presets per song. Changes go back to StageCase as a pack.' } },
  { id: 'live', t: 'Ableton Live', s: { de: 'Arrangement · Clips · Looper', en: 'Arrangement · clips · loopers' }, x: 0, y: -.55, cat: 'daw',
    p: { de: 'StageCase liest Songs, Songteile und Steuerspuren direkt aus dem Live-Set und steuert bis zu acht Looper – ohne Max for Live und ohne MIDI-Mapping.',
         en: 'StageCase reads songs, sections and control tracks straight from the Live set and runs up to eight loopers – no Max for Live, no MIDI mapping.' } },
  { id: 'push', t: 'Ableton Push', s: { de: 'hinter Ableton Live', en: 'behind Ableton Live' }, x: .2, y: -.9, cat: 'daw',
    p: { de: 'Push bleibt am Live-Set angeschlossen und spielt mit. StageCase legt seine Spuren so an, dass Push dabei stabil bleibt.',
         en: 'Push stays connected to the Live set and plays along. StageCase builds its tracks so Push keeps running smoothly.' } },
  { id: 'ctrl', t: { de: 'Steuergeräte', en: 'Controllers' }, s: { de: 'Fuß · Pads · Fader', en: 'Feet · pads · faders' }, x: -.55, y: -.45, cat: 'ctrl',
    p: { de: 'Alles, womit ihr StageCase mit Fuß oder Hand bedient: Looper aufnehmen, Szenen starten, Songs wechseln.',
         en: 'Everything you use to run StageCase by foot or hand: record loopers, start scenes, change songs.' },
    kids: [
      { t: 'Morningstar MC6', s: { de: 'Fußschalter', en: 'Foot switch' }, p: { de: 'Looper aufnehmen, Szenen starten, Songs wechseln – mit dem Fuß, ohne die Hände vom Instrument zu nehmen.', en: 'Record loopers, start scenes, change songs – by foot, hands stay on the instrument.' } },
      { t: 'AKAI LPD8', s: { de: 'Pad = Looper', en: 'Pad = looper' }, p: { de: 'Jedes Pad steuert einen Looper, die Beleuchtung zeigt, ob er aufnimmt, spielt oder wartet.', en: 'Each pad runs one looper; the lights show whether it is recording, playing or waiting.' } },
      { t: 'Roland SPD-SX', s: { de: 'Looper per Pad', en: 'Loopers by pad' }, p: { de: 'Die Pads starten und stoppen Looper – mit den Sticks, ohne den Groove zu verlassen.', en: 'The pads start and stop loopers – with your sticks, without leaving the groove.' } },
      { t: 'Korg nanoKONTROL2', s: { de: 'Fader & Tasten', en: 'Faders & buttons' }, p: { de: 'Fader, Regler und Tasten für Looper und Pegel – kompakt auf dem Tisch oder am Ständer.', en: 'Faders, knobs and buttons for loopers and levels – compact on the desk or a stand.' } },
      { t: { de: 'Weitere Controller', en: 'More controllers' }, s: { de: 'per MIDI', en: 'via MIDI' }, extra: true, p: { de: 'Auch andere MIDI-Controller mit Noten oder CCs lassen sich anbinden.', en: 'Other MIDI controllers sending notes or CCs can be connected too.' } },
    ] },
  { id: 'pre', t: { de: 'Presets je Song', en: 'Presets per song' }, s: { de: 'Keyboard · Drums · Pads', en: 'Keys · drums · pads' }, x: -.86, y: .1, cat: 'pre',
    p: { de: 'Geräte, die bei jedem Song oder jeder Szene ihr Preset laden – aus StageCase, Go oder dem Player.',
         en: 'Devices that load their preset for every song or scene – from StageCase, Go or the Player.' },
    kids: [
      { t: 'Nord Electro · Grand', s: 'Keyboard', p: { de: 'Zu jedem Song schaltet das passende Programm per MIDI um.', en: 'The right program for every song, switched via MIDI.' } },
      { t: 'Roland TD-27', s: { de: 'Drum-Kit', en: 'Drum kit' }, p: { de: 'Das Drum-Kit wechselt mit dem Song, per SysEx. Die Zuordnung reist im Paket mit zu Go und zum Player.', en: 'The drum kit changes with the song via SysEx. The mapping travels in the pack to Go and the Player.' } },
      { t: 'Roland SPD-SX', s: { de: 'Sample-Pad', en: 'Sample pad' }, p: { de: 'Das passende Kit für den Song liegt bereit, sobald der Song startet.', en: 'The right kit is ready the moment the song starts.' } },
      { t: { de: 'Weitere MIDI-Geräte', en: 'More MIDI devices' }, s: { de: 'Programmwechsel', en: 'Program change' }, extra: true, p: { de: 'Alles, was Programmwechsel oder SysEx versteht, kann sein Preset je Song oder Szene bekommen.', en: 'Anything that understands program change or SysEx can get its preset per song or scene.' } },
    ] },
  { id: 'mix', t: { de: 'In-Ear-Pulte', en: 'In-ear mixers' }, s: { de: 'Monitor-Mixe', en: 'Monitor mixes' }, x: .84, y: -.14, cat: 'mix',
    p: { de: 'In-Ear-Mix direkt am Monitorpult: Jeder Musiker regelt seinen Mix selbst auf dem Tablet – ohne Umweg über den Techniker.',
         en: 'In-ear mix straight from the monitor desk: every musician sets their own mix on their tablet – no detour via the engineer.' },
    kids: [
      { t: 'Soundcraft Ui24R', s: { de: 'Digitalpult', en: 'Digital mixer' }, p: { de: 'Monitor- und In-Ear-Mixe pro Musiker, direkt vom Tablet.', en: 'Monitor and in-ear mixes per musician, right from the tablet.' } },
      { t: 'PreSonus StudioLive 32R', s: { de: 'Stagebox-Pult', en: 'Stage box mixer' }, p: { de: 'Hängt im selben Monitor-Bild wie das Ui24R.', en: 'Lives in the same monitor view as the Ui24R.' } },
      { t: { de: 'Weitere Pulte', en: 'More mixers' }, s: { de: 'auf Anfrage', en: 'on request' }, extra: true, p: { de: 'Ihr spielt mit einem anderen Pult? Weitere Mischpulte binden wir auf Anfrage an.', en: 'Using a different desk? We add more mixers on request.' } },
    ] },
  { id: 'light', t: { de: 'Licht', en: 'Lights' }, s: { de: 'folgt dem Song', en: 'follows the song' }, x: .5, y: -.52, cat: 'light',
    p: { de: 'Szenen und Cues wechseln mit Song und Songteil.', en: 'Scenes and cues change with the song and its sections.' },
    kids: [
      { t: 'Lightkey', s: { de: 'Lichtprogramm', en: 'Lighting app' }, p: { de: 'Gesteuert über MIDI aus StageCase oder Go: jede Szene im richtigen Moment.', en: 'Driven via MIDI from StageCase or Go: every scene at the right moment.' } },
      { t: { de: 'DMX über USB', en: 'DMX over USB' }, s: { de: 'Lampen am Mac', en: 'Fixtures on the Mac' }, p: { de: 'Ein USB-DMX-Interface bringt das Licht von Lightkey direkt an die Lampen.', en: 'A USB DMX interface takes Lightkey straight to your fixtures.' } },
    ] },
  { id: 'tab', t: { de: 'Tablets im Raum', en: 'Tablets in the room' }, s: { de: 'Lead Sheet · Show-Uhr', en: 'Lead sheet · show clock' }, x: .34, y: .15, cat: 'screen',
    p: { de: 'Jedes iPad im WLAN zeigt Lead Sheet, Setliste, Show-Uhr oder Looper – ohne App, im Browser.',
         en: 'Every iPad on the Wi-Fi shows lead sheet, setlist, show clock or loopers – no app, just the browser.' } },
  { id: 'cloud', t: { de: 'Datenaustausch', en: 'Data exchange' }, s: { de: 'Pakete über iCloud', en: 'Packs via iCloud' }, x: 0, y: .52, cat: 'data',
    p: { de: 'Songs, Setlisten, Akkorde, Texte und Presets wandern als Paket zwischen StageCase, Go und dem Player.',
         en: 'Songs, setlists, chords, lyrics and presets travel as a pack between StageCase, Go and the Player.' } },
];
const E = [['sc','live'],['live','push'],['sc','ctrl'],['live','ctrl'],['sc','pre'],['go','pre'],['pl','pre'],['sc','light'],['go','light'],
  ['sc','mix'],['sc','tab'],['go','tab'],['sc','cloud',1],['go','cloud',1],['pl','cloud',1]];
N.splice(N.findIndex(n => n.id === 'push'), 1); for (let i = E.length - 1; i >= 0; i--) if (E[i].includes('push')) E.splice(i, 1);   // Entwurf: ohne Push
const byId = Object.fromEntries(N.map(n => [n.id, n]));
N.forEach((n, i) => { n.ph = i * 1.7; n.e = 0; if (n.cat !== 'core') n.col = CAT[n.cat].c; if (n.kids) n.kids.forEach((k, j) => Object.assign(k, { parent: n, cat: n.cat, col: n.col, i: j })); });

// ---------------- Bühne: Geometrie
let W = 0, H = 0, DPR = 1, U = 1, T = 0, sw = 0, sh = 0, ox = 0, oy = 0, ww = 0, wg = 0, base = 0, s = 1, haze = [], crowd = [], grid = null;
const STAGE = { sc: [.5, .305], go: [.355, .335], pl: [.645, .335], light: [.62, .065], cloud: [.7, .17], ctrl: [.385, .885], mix: [.945, .69] };
const CORE_R = { sc: .09, go: .062, pl: .062 };
const DIR = { light: Math.PI / 2, ctrl: -Math.PI / 2 - .35, pre: -2.2, mix: -2.45 };
const BX = { keys: .17, gtr: .335, drums: .5, voc: .655, bass: .82 };
const FIX = [.1, .2, .3, .4, .5, .73, .82, .92];
const X = (f) => ox + f * sw, Y = (f) => oy + f * sh;
function resize() {
  const r = box.getBoundingClientRect(); DPR = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height;
  cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ww = Math.max(150, Math.min(360, W * .19)); wg = Math.max(12, W * .015);   // Seitenwände neben der Bühne
  sw = Math.min(W - 2 * (ww + wg) - 2 * wg, H * 1.55); sh = sw / 1.55; ox = (W - sw) / 2; oy = Math.max(10, (H - sh) * .4); base = Y(.86); s = sh * .4 / 170;
  U = Math.max(.62, Math.min(1.2, sw / 1000));
  for (const n of N) { if (STAGE[n.id]) n.xy = [X(STAGE[n.id][0]), Y(STAGE[n.id][1])]; }
  byId.pre.xy = [X(BX.keys), base - 96 * s]; byId.tab.xy = [X(.735), base - 118 * s];
  byId.live.xy = [X(.425), base - 124 * s];   // Mac beim Drummer
  haze = Array.from({ length: 50 }, () => ({ x: Math.random() * W, y: Y(.1) + Math.random() * (base - Y(.1)), r: (40 + Math.random() * 120) * U, v: (Math.random() - .5) * .01, a: Math.random() }));
  crowd = []; for (let x = ox - wg; x < ox + sw + wg; x += (20 + Math.random() * 14) * U) crowd.push({ x, y: Math.min(H - 8 * U, base + 46 * U) + Math.random() * 12 * U, r: (8 + Math.random() * 3) * U, ph: Math.random() * 6.28, arm: Math.random() < .22 ? (Math.random() < .5 ? -1 : 1) : 0 });
  const g = document.createElement('canvas'), k = Math.max(4, Math.round(5 * U)); g.width = g.height = k; const gx = g.getContext('2d');
  gx.fillStyle = 'rgba(0,0,0,.55)'; gx.fillRect(0, k - 1, k, 1); gx.fillRect(k - 1, 0, 1, k); grid = cx.createPattern(g, 'repeat');
}
new ResizeObserver(resize).observe(box);
const ease = (v) => v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
function pos(n) { if (n.parent) return kidPos(n); if (!n.kids || !n.e) return n.xy; const [cxk, cyk] = ring(n), e = ease(n.e); return [n.xy[0] + (cxk - n.xy[0]) * e, n.xy[1] + (cyk - n.xy[1]) * e]; }
function ring(g) {   // Kreis für die Unter-Lichter; rückt vom Rand weg, damit Lichter und Beschriftungen frei stehen
  const n = g.kids.length, R = (n > 4 ? 100 : n > 3 ? 88 : 78) * U, mx = R + 125 * U, [gx, gy] = g.xy;
  const lo = ox + mx, hi = ox + sw - mx;   // innerhalb der Bühne, nicht über die Seitenwände
  return [lo > hi ? ox + sw / 2 : Math.max(lo, Math.min(hi, gx)), Math.max(R + 42 * U, Math.min(Math.min(H - 14, base + 34 * U) - R - 30 * U, gy)), R];
}
function kidPos(k) {   // gleichmäßig im Kreis um das (mitwandernde) Gruppenlicht
  const g = k.parent, n = g.kids.length, [cxk, cyk, R] = ring(g), [gx, gy] = g.xy, e = ease(g.e);
  const a = -Math.PI / 2 + Math.PI / n + k.i * 2 * Math.PI / n, ex = cxk + Math.cos(a) * R, ey = cyk + Math.sin(a) * R;
  return [gx + (ex - gx) * e, gy + (ey - gy) * e];
}
// ---------------- Logos
function rr(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
const rgba = (hex, a) => { const v = parseInt(hex.slice(1), 16); return `rgba(${v >> 16},${(v >> 8) & 255},${v & 255},${a})`; };
function logo(n, x, y, R, t) {
  const k = R / 256; cx.save(); cx.translate(x, y); cx.lineCap = 'round';
  cx.beginPath(); cx.arc(0, 0, 176 * k, 0, 6.2832); cx.strokeStyle = '#2a2a33'; cx.lineWidth = 44 * k; cx.stroke();
  const rot = RM ? 0 : t * .00022 * (n.logo === 'go' ? -1 : 1) + n.ph;
  cx.beginPath(); cx.arc(0, 0, 176 * k, -Math.PI / 2 + rot, Math.PI + rot); cx.strokeStyle = n.col; cx.stroke();
  cx.fillStyle = cx.strokeStyle = '#ff9f0a'; cx.lineJoin = 'round';
  if (n.logo === 'sc') { cx.beginPath(); cx.moveTo(0, 0); cx.arc(0, 0, 102 * k, -Math.PI / 2, Math.PI); cx.closePath(); cx.fill(); }
  else if (n.logo === 'go') { cx.beginPath(); cx.moveTo(-44 * k, -78 * k); cx.lineTo(88 * k, 0); cx.lineTo(-44 * k, 78 * k); cx.closePath(); cx.lineWidth = 28 * k; cx.fill(); cx.stroke(); }
  else { rr(-92 * k, -74 * k, 184 * k, 148 * k, 24 * k); cx.fill(); cx.fillStyle = cx.strokeStyle = '#0b0b0d';
    cx.beginPath(); cx.moveTo(-20 * k, -34 * k); cx.lineTo(38 * k, 0); cx.lineTo(-20 * k, 34 * k); cx.closePath(); cx.lineWidth = 14 * k; cx.fill(); cx.stroke(); }
  cx.restore();
}

// ---------------- Auswahl, Karte, Legende
let sel = null, hov = null, open = null, hovG = null, peek = null, peekT = 0;
const cur = () => open || hovG;
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function render() {
  card.hidden = true; return;   // keine Karte mehr: Infos stehen auf den Seitenwänden (Drüberfahren) bzw. 5 s fest nach Klick
  const n = sel;
  if (n) { const [px, py] = pos(n), u = card.parentElement.style, low = py < H * .45;   // Karte in die gegenüberliegende Ecke
    u.justifyContent = px < W / 2 ? 'flex-end' : 'flex-start'; u.top = low ? 'auto' : '0'; u.bottom = low ? '0' : 'auto'; u.alignItems = low ? 'flex-end' : 'flex-start'; } if (!n) { card.innerHTML = ''; return; }
  card.style.borderColor = rgba(n.col, .45);
  if (n.parent) { card.innerHTML = `<div class="k"><button type="button" class="u-back">‹ ${esc(L(n.parent.t))}</button>${esc(L(n.s))}</div><h3>${esc(L(n.t))}</h3><p>${esc(L(n.p))}</p>`;
    card.querySelector('.u-back').onclick = () => { sel = n.parent; render(); }; return; }
  const kick = n.cat === 'core' ? L(n.s) : L(CAT[n.cat].n) + ' · ' + (n.kids ? n.kids.length + (de() ? ' Sterne' : ' stars') : L(n.s));
  let h = `<div class="k">${esc(kick)}</div><h3>${esc(L(n.t))}</h3><p>${esc(L(n.p))}</p>`;
  if (n.href) h += `<a class="u-more" href="${n.href}">${de() ? 'Zu ' : 'Go to '}${esc(L(n.t))} →</a>`;
  if (n.kids) h += `<ul class="u-kids">` + n.kids.map((k, i) => `<li><button type="button" data-i="${i}"><i class="${k.extra ? 'x' : ''}" style="color:${n.col};background:${k.extra ? 'none' : n.col}"></i>${esc(L(k.t))}<small>${esc(L(k.s))}</small></button></li>`).join('') + `</ul>`;
  card.innerHTML = h;
  card.querySelectorAll('.u-kids button').forEach(b => b.onclick = () => { open = n; sel = n.kids[+b.dataset.i]; render(); });
}
let pinT = 0, flick = -1e9;
function choose(n) {   // Klick hält die Info 5 Sekunden auf den Seitenwänden fest; zweiter Klick auf ein Produkt öffnet seine Seite
  clearTimeout(pinT);
  if (n && n === sel && n.href) { location.href = n.href; return; }
  if (!n) { sel = null; open = null; return; }
  sel = n; open = n.parent || (n.kids ? n : null); flick = T;
  pinT = setTimeout(() => { if (sel === n) { sel = null; open = null; } }, 5000);
}
render();
new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

function rad(n) { return n.cat === 'core' ? CORE_R[n.id] * sh : n.parent ? 5 * U : n.kids ? 8 * U : 6 * U; }
function at(e) { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
function hit(mx, my) {
  let best = null, bd = 1e9;
  for (const n of [...N, ...(cur() ? cur().kids : [])]) { const [x, y] = pos(n), d = Math.hypot(mx - x, my - y);
    if (d < Math.max(rad(n) * (n.kids ? 2 : 1), 24 * U) && d < bd) { bd = d; best = n; } }
  return best;
}
cv.addEventListener('pointermove', e => {
  const [mx, my] = at(e); hov = hit(mx, my); cv.style.cursor = hov ? 'pointer' : 'default';
  if (hov && hov.kids) hovG = hov; else if (hov && hov.parent) hovG = hov.parent;
  else if (hovG) { const [gx, gy] = pos(hovG); if (Math.hypot(mx - gx, my - gy) > 180 * U) hovG = null; }
  if (e.pointerType === 'mouse') setPeek(hov);
});
// Produktsterne zeigen ihre Karte schon beim Drüberfahren; kurz stehen lassen, damit man in die Karte (Link) fahren kann.
function setPeek(n) { clearTimeout(peekT); if (n) { if (peek !== n) { peek = n; if (!sel) render(); } } else if (peek) peekT = setTimeout(() => { peek = null; if (!sel) render(); }, 700); }
cv.addEventListener('pointerleave', () => { hov = null; hovG = null; setPeek(null); });
card.addEventListener('pointerenter', () => clearTimeout(peekT));
card.addEventListener('pointerleave', () => setPeek(null));
cv.addEventListener('click', e => choose(hit(...at(e))));
box.addEventListener('keydown', e => { if (e.key === 'Escape') choose(null); });

// ---------------- Signale
const sig = []; let shoot = null;
function spawn() {
  const og = cur();
  if (og && Math.random() < .45) { sig.push({ a: og, b: og.kids[(Math.random() * og.kids.length) | 0], t: 0, v: .006 + Math.random() * .004 }); return; }
  const e = E[(Math.random() * E.length) | 0], back = e[2] && Math.random() < .5;
  sig.push({ a: byId[back ? e[1] : e[0]], b: byId[back ? e[0] : e[1]], t: 0, v: .0035 + Math.random() * .004 });
}
const linked = (n) => { const g = n.parent || n, s = new Set([g.id]); E.forEach(([a, b]) => { if (a === g.id) s.add(b); if (b === g.id) s.add(a); }); return s; };

const SIL = '#04050a';
function seg(pts, lw) { bx.lineWidth = lw; bx.beginPath(); bx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) bx.lineTo(pts[i][0], pts[i][1]); bx.stroke(); }
function body(bob, legs = true, sit = false) {   // Beine, Rumpf, Kopf; Füße bei y=0, Einheiten ~ 170 hoch
  const hy = sit ? -52 : -80, ny = (sit ? -108 : -140) + bob;
  if (legs && !sit) { seg([[-3, hy], [-9, -40], [-15, 0]], 13); seg([[3, hy], [10, -40], [16, 0]], 13); }
  if (sit) { seg([[-3, hy], [-22, hy + 4], [-24, 0]], 12); seg([[3, hy], [22, hy + 4], [24, 0]], 12); }
  seg([[0, hy], [0, ny + 4]], 23); bx.beginPath(); bx.arc(bob * .4, ny - 14, 12, 0, 6.2832); bx.fill();
  return ny;
}
function guitar(nx, ny, bl, rx, ry) { bx.save(); bx.translate(4, -86); bx.rotate(-.42); bx.beginPath(); bx.ellipse(0, 0, rx, ry, 0, 0, 6.2832); bx.fill(); bx.restore(); seg([[4, -86], [nx, ny]], 5); }
function player(kind, b) {
  const s1 = Math.sin(b * Math.PI), bob = (RM ? 0 : Math.abs(s1)) * 3, hit = (ph) => RM ? .5 : Math.max(0, Math.sin((b + ph) * Math.PI));
  if (kind === 'gtr' || kind === 'bass') {
    const bass = kind === 'bass', ny = body(bob), nx2 = bass ? -78 : -58, ny2 = bass ? -128 : -118;
    guitar(nx2, ny2, bass, bass ? 23 : 20, bass ? 16 : 15);
    seg([[-8, ny + 4], [-30, ny + 30], [nx2 * .72, ny2 * .96]], 10);
    seg([[8, ny + 4], [24, ny + 32], [10, -92 + (RM ? 0 : Math.sin(b * Math.PI * (bass ? 1 : 2)) * 7)]], 10);
  } else if (kind === 'voc') {
    seg([[22, 0], [22, -128], [14, -146]], 4); seg([[10, 0], [34, 0]], 4);
    const ny = body(bob); seg([[6, ny + 4], [14, ny + 20], [14, -146]], 10);
    const up = RM ? 0 : (Math.sin(b * Math.PI / 8) + 1) / 2; seg([[-6, ny + 4], [-26, ny + 22 - up * 34], [-34, ny + 10 - up * 56]], 10);
  } else if (kind === 'keys') {
    seg([[-34, 0], [30, -86]], 4); seg([[34, 0], [-30, -86]], 4);
    const ny = body(bob * .6); bx.fillRect(-46, -94, 92, 9);
    seg([[-8, ny + 4], [-22, ny + 30], [-20 + hit(.3) * 4, -96]], 10); seg([[8, ny + 4], [24, ny + 30], [18 - hit(.8) * 4, -96]], 10);
  } else if (kind === 'drums') {
    bx.fillRect(-80, -2, 160, 14);                          // Podest
    const ny = body(bob, false, true), L1 = hit(0), R1 = hit(.5);
    seg([[-9, ny + 4], [-30, ny + 26], [-34, -74 - L1 * 18], [-54, -96 - L1 * 30]], 9);
    seg([[9, ny + 4], [30, ny + 26], [34, -72 - R1 * 18], [54, -94 - R1 * 30]], 9);
    seg([[-52, 0], [-52, -78]], 3); bx.fillRect(-66, -81, 28, 3);                       // Hi-Hat
    seg([[60, 0], [60, -110]], 3); bx.save(); bx.translate(60, -112); bx.rotate(-.18 + (RM ? 0 : R1 * .08)); bx.fillRect(-26, -2, 52, 3); bx.restore();
    seg([[-66, 0], [-66, -118]], 3); bx.save(); bx.translate(-66, -120); bx.rotate(.2); bx.fillRect(-24, -2, 48, 3); bx.restore();
    bx.beginPath(); bx.arc(0, -28, 28, 0, 6.2832); bx.fill();                          // Bassdrum
    bx.beginPath(); bx.ellipse(-16, -62, 14, 6, 0, 0, 6.2832); bx.ellipse(16, -62, 14, 6, 0, 0, 6.2832); bx.fill();
    bx.fillRect(34, -48, 24, 48);                                                       // Standtom
  }
}
// ---------------- Bühne: Zeichnen
const bx = cx;   // Silhouetten-Funktionen zeichnen hier direkt auf die Bühne
// ---------------- Seitenwände: tragen die Überschrift, beim Drüberfahren die Infos zum Licht oder Produkt
const HEAD = {
  l: { de: ['Der Musical', 'Director für', 'deine Band'], en: ['The musical', 'director for', 'your band'] },
  r: { de: ['mit oder', 'ohne DAW.'], en: ['with or', 'without a DAW.'] },
  sub: { de: 'Setliste, Click, Lead Sheet, In-Ear, Licht und Geräte – alles folgt dem Song.', en: 'Setlist, click, lead sheet, in-ear, lights and devices – everything follows the song.' } };
let wShown = null, wA = 1;
function wrap(str, maxW) { const out = []; let line = ''; for (const w of String(str).split(' ')) { const t = line ? line + ' ' + w : w; if (line && cx.measureText(t).width > maxW) { out.push(line); line = w; } else line = t; } if (line) out.push(line); return out; }
function fitText(parts, x, y, w, h) {   // parts: [{t, size, weight, col, gap}] – verkleinert, bis alles in die Wand passt
  for (let k = 1; k > .3; k -= .05) { let lines = [], tot = 0;
    for (const p of parts) { cx.font = `${p.weight} ${Math.round(p.size * k)}px ${FD}`; const ls = wrap(p.t, w); lines.push([p, ls, k]); tot += ls.length * p.size * k * 1.22 + (p.gap || 0) * k; if (ls.some(l => cx.measureText(l).width > w)) tot = 1e9; }
    if (tot <= h || k <= .35) { let yy = y + Math.max(0, (h - tot) / 2);
      for (const [p, ls, kk] of lines) { const fs = p.size * kk; for (const l of ls) { yy += fs * 1.22; txt(l, x, yy - fs * .25, `${p.weight} ${Math.round(fs)}px ${FD}`, p.col); } yy += (p.gap || 0) * kk; }
      return; } }
}
function sideWall(x0, side, t) {   // hochauflösende Wand neben der Bühne, von oben bis unten
  const y0 = oy + sh * .02, w = ww, h = H - 14 - y0, pad = Math.round(w * .1), r = 8;
  cx.fillStyle = '#16171f'; rr(x0 - 4, y0 - 4, w + 8, h + 8, r + 3); cx.fill();
  cx.save(); rr(x0, y0, w, h, r); cx.clip(); cx.fillStyle = '#06070d'; cx.fillRect(x0, y0, w, h);
  const n = wShown, col = n ? n.col : side === 'l' ? '#34c759' : '#ff9f0a';
  let g = cx.createRadialGradient(x0 + w / 2, y0 + h * .85, 0, x0 + w / 2, y0 + h * .85, h * .9); g.addColorStop(0, rgba(col, .26)); g.addColorStop(1, rgba(col, 0)); cx.fillStyle = g; cx.fillRect(x0, y0, w, h);
  g = cx.createRadialGradient(x0 + w * .2, y0, 0, x0 + w * .2, y0, h * .6); g.addColorStop(0, rgba(col, .12)); g.addColorStop(1, rgba(col, 0)); cx.fillStyle = g; cx.fillRect(x0, y0, w, h);
  const fl = T - flick < 520 && !RM;   // kurzes Flimmern, wenn ein Klick etwas auf der Wand festhält
  cx.globalAlpha = wA * (fl && Math.random() < .35 ? .25 : 1); cx.textAlign = 'center'; const tx = x0 + w / 2, tw = w - pad * 2, ty = y0 + pad, th = h - pad * 2, k = w / 260;
  if (!n) {
    if (side === 'l') fitText(L(HEAD.l).map((t, i, a) => ({ t, size: 40 * k, weight: 800, col: '#f2f2f7', gap: i === a.length - 1 ? 0 : 0 })), tx, ty, tw, th);
    else fitText([...L(HEAD.r).map((t, i) => ({ t, size: 40 * k, weight: 800, col: '#34c759', gap: i === 1 ? 18 * k : 0 })), { t: L(HEAD.sub), size: 17 * k, weight: 600, col: '#c9c9d4' }], tx, ty, tw, th);
  } else if (side === 'l') {
    const kick = n.parent ? L(n.parent.t) : n.cat === 'core' ? L(n.s) : L(CAT[n.cat].n);
    let top = ty;
    if (n.cat === 'core') { const R = w * .26; cx.fillStyle = '#0b0b0d'; cx.beginPath(); cx.arc(x0 + w / 2, ty + R, R * .86, 0, 6.2832); cx.fill(); logo(n, x0 + w / 2, ty + R, R, t); top = ty + R * 2 + 14 * k; cx.textAlign = 'center'; }
    fitText([{ t: kick.toUpperCase(), size: 14 * k, weight: 800, col: n.col, gap: 8 * k }, { t: L(n.t), size: 36 * k, weight: 800, col: '#f2f2f7', gap: 8 * k },
      ...(n.parent || n.cat === 'core' ? [] : [{ t: L(n.s), size: 17 * k, weight: 600, col: '#a5a5b4' }])], tx, top, tw, ty + th - top);
  } else {
    const parts = [{ t: L(n.p), size: 19 * k, weight: 600, col: '#e9e9f0', gap: 16 * k }];
    if (n.kids) n.kids.forEach(c => parts.push({ t: '● ' + L(c.t), size: 15 * k, weight: 700, col: n.col, gap: 4 * k }));
    if (n.href) parts.push({ t: (sel === n ? (de() ? 'Nochmal klicken: zu ' : 'Click again: go to ') : (de() ? 'Klicken: mehr zu ' : 'Click: more on ')) + L(n.t) + ' →', size: 14 * k, weight: 700, col: '#8a8a99' });
    fitText(parts, tx, ty, tw, th);
  }
  cx.globalAlpha = 1;
  if (sel && wShown === sel) { const f = Math.max(0, 1 - (T - flick) / 5000); cx.fillStyle = rgba(sel.col, .85); cx.fillRect(x0 + pad, y0 + h - pad * .6, (w - 2 * pad) * f, 3); }   // Restzeit
  if (fl) { const ph = (T - flick) / 520; if (Math.random() < .5) { cx.fillStyle = `rgba(255,255,255,${.1 * (1 - ph)})`; cx.fillRect(x0, y0, w, h); }
    for (let i = 0; i < 7; i++) { cx.fillStyle = `rgba(255,255,255,${.22 * (1 - ph) * Math.random()})`; cx.fillRect(x0, y0 + Math.random() * h, w, 1 + Math.random() * 3); } }
  g = cx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, 'rgba(255,255,255,.035)'); g.addColorStop(.5, 'rgba(255,255,255,0)'); cx.fillStyle = g; cx.fillRect(x0, y0, w, h);
  cx.restore();
}
function sideWalls(t, dt) {
  const want = sel || peek, pinned = sel && wShown === sel;
  if (wShown !== want) { wA -= dt / (RM ? 16 : 120); if (wA <= 0) { wShown = want; wA = 0; } } else wA = Math.min(1, wA + dt / (RM ? 16 : 160));
  sideWall(ox - wg - ww, 'l', t); sideWall(ox + sw + wg, 'r', t);
}
const PAL = [['#34c759', '#ff9f0a'], ['#0a84ff', '#bf5af2'], ['#bf5af2', '#ff6fae'], ['#ffd60a', '#0a84ff'], ['#34c759', '#64d2ff']];
function wall(t, focus) {
  const x0 = X(.265), y0 = Y(.13), w = X(.735) - x0, h = Y(.56) - y0, song = Math.floor(t / 8000) % PAL.length;
  cx.fillStyle = '#0d0e16'; cx.fillRect(x0 - 6 * U, y0 - 6 * U, w + 12 * U, h + 12 * U);
  cx.save(); cx.beginPath(); cx.rect(x0, y0, w, h); cx.clip();
  cx.fillStyle = '#05060c'; cx.fillRect(x0, y0, w, h);
  for (const id of ['go', 'sc', 'pl']) { const n = byId[id], [x, y] = n.xy, R = w * (id === 'sc' ? .45 : .3) * (RM ? 1 : 1 + .06 * Math.sin(t * .002 + n.ph));
    const g = cx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, rgba(n.col, focus && focus !== n && focus.cat === 'core' ? .08 : .28)); g.addColorStop(1, rgba(n.col, 0)); cx.fillStyle = g; cx.fillRect(x0, y0, w, h); }
  for (const id of ['go', 'sc', 'pl']) { const n = byId[id], [x, y] = n.xy, R = CORE_R[id] * sh, dim = focus && focus.cat === 'core' && focus !== n;
    cx.globalAlpha = dim ? .35 : 1; cx.fillStyle = '#0b0b0d'; cx.beginPath(); cx.arc(x, y, R * .86, 0, 6.2832); cx.fill(); logo(n, x, y, R, t);
    if (n === focus) { cx.strokeStyle = rgba(n.col, .8); cx.lineWidth = 2; cx.beginPath(); cx.arc(x, y, R * 1.08, 0, 6.2832); cx.stroke(); }
    cx.textAlign = 'center'; txt(L(n.t), x, y + R + 20 * U, `800 ${Math.round((id === 'sc' ? 16 : 13) * U)}px ${FD}`, '#f2f2f7');
    txt(L(n.s), x, y + R + 35 * U, `500 ${Math.round(11 * U)}px ${FD}`, '#9a9aa8'); cx.globalAlpha = 1; }
  cx.fillStyle = grid; cx.fillRect(x0, y0, w, h); cx.restore();
}
function rig(t) {
  const y = Y(.05), x0 = X(.05), x1 = X(.95), d = 9 * U, song = Math.floor(t / 8000) % PAL.length;
  cx.strokeStyle = '#2a2c38'; cx.lineWidth = 1.5; cx.beginPath(); cx.moveTo(x0, y); cx.lineTo(x1, y); cx.moveTo(x0, y + d); cx.lineTo(x1, y + d);
  for (let x = x0, i = 0; x < x1; x += d, i++) { cx.moveTo(x, y + (i % 2 ? d : 0)); cx.lineTo(x + d, y + (i % 2 ? 0 : d)); } cx.stroke();
  cx.globalCompositeOperation = 'lighter';
  FIX.forEach((f, i) => { const fx = X(f), fy = y + d + 8 * U, c = PAL[song][i % 2], tx = fx + (RM ? 0 : Math.sin(t * .0005 + i * 1.3)) * sw * .1, bw = 46 * s;
    const g = cx.createLinearGradient(fx, fy, tx, base); g.addColorStop(0, rgba(c, .34)); g.addColorStop(1, rgba(c, .03));
    cx.fillStyle = g; cx.beginPath(); cx.moveTo(fx - 4 * U, fy); cx.lineTo(fx + 4 * U, fy); cx.lineTo(tx + bw, base); cx.lineTo(tx - bw, base); cx.closePath(); cx.fill();
    const p = cx.createRadialGradient(tx, base, 0, tx, base, bw * 1.6); p.addColorStop(0, rgba(c, .3)); p.addColorStop(1, rgba(c, 0)); cx.fillStyle = p;
    cx.beginPath(); cx.ellipse(tx, base, bw * 1.6, bw * .35, 0, 0, 6.2832); cx.fill(); });
  for (const h of haze) { if (!RM) h.x += h.v * 16; if (h.x < -h.r) h.x = W + h.r; if (h.x > W + h.r) h.x = -h.r;
    const g = cx.createRadialGradient(h.x, h.y, 0, h.x, h.y, h.r); g.addColorStop(0, `rgba(170,180,255,${.018 + h.a * .02})`); g.addColorStop(1, 'rgba(170,180,255,0)'); cx.fillStyle = g; cx.fillRect(h.x - h.r, h.y - h.r, h.r * 2, h.r * 2); }
  cx.globalCompositeOperation = 'source-over';
  FIX.forEach((f, i) => { const fx = X(f), fy = y + d; cx.fillStyle = '#15161f'; cx.fillRect(fx - 6 * U, fy, 12 * U, 9 * U); cx.fillStyle = PAL[song][i % 2]; cx.beginPath(); cx.arc(fx, fy + 9 * U, 3 * U, 0, 6.2832); cx.fill(); });
}
function props() {
  cx.fillStyle = cx.strokeStyle = SIL; cx.lineCap = 'round';
  const rz = base - 14 * s; cx.lineWidth = 3 * s;                               // Ständer für Mac und Push neben dem Schlagzeug
  for (const id of ['live']) { const [x, y] = byId[id].xy; cx.beginPath(); cx.moveTo(x, rz); cx.lineTo(x, y + 6 * s); cx.moveTo(x - 10 * s, rz); cx.lineTo(x, rz - 12 * s); cx.lineTo(x + 10 * s, rz); cx.stroke(); }
  const [lx, ly] = byId.live.xy; cx.fillStyle = '#1b1d28'; cx.fillRect(lx - 22 * s, ly - 14 * s, 44 * s, 28 * s); cx.fillStyle = 'rgba(220,230,255,.5)'; cx.fillRect(lx - 19 * s, ly - 11 * s, 38 * s, 22 * s);
  const ml = X(.895), mr = X(.995), my = base - 66 * s; cx.fillStyle = cx.strokeStyle = SIL;   // Monitorpult rechts
  cx.fillRect(ml, my, mr - ml, 5 * s); cx.beginPath(); cx.moveTo(ml + 6 * s, my); cx.lineTo(ml + 6 * s, base); cx.moveTo(mr - 6 * s, my); cx.lineTo(mr - 6 * s, base); cx.stroke();
  const [mx, mmy] = byId.mix.xy; cx.fillStyle = '#14151d'; cx.fillRect(mx - 26 * s, mmy - 8 * s, 52 * s, 16 * s);
  for (let i = 0; i < 8; i++) { cx.fillStyle = '#64d2ff'; cx.fillRect(mx - 23 * s + i * 6 * s, mmy - 4 * s + ((i * 7 + Math.floor(T / 700)) % 5) * 1.4 * s, 3 * s, 1.6 * s); }
  const [sx, sy] = byId.tab.xy; cx.strokeStyle = SIL; cx.lineWidth = 3 * s; cx.beginPath(); cx.moveTo(sx, base); cx.lineTo(sx, sy + 10 * s); cx.stroke();   // Notenständer mit Tablet
  cx.fillStyle = '#1b1d28'; cx.fillRect(sx - 15 * s, sy - 10 * s, 30 * s, 21 * s); cx.fillStyle = 'rgba(255,111,174,.55)'; cx.fillRect(sx - 13 * s, sy - 8 * s, 26 * s, 17 * s);
  const [bx0, by0] = byId.ctrl.xy; cx.fillStyle = '#111218'; cx.fillRect(bx0 - 30 * s, by0 - 5 * s, 60 * s, 9 * s);   // Pedalboard
  for (let i = 0; i < 6; i++) { cx.fillStyle = i === Math.floor(T / 600) % 6 ? '#ff9f0a' : '#5a3a10'; cx.beginPath(); cx.arc(bx0 - 25 * s + i * 10 * s, by0 - 2 * s, 1.6 * s, 0, 6.2832); cx.fill(); }
}
function stageBand(t) {
  cx.fillStyle = cx.strokeStyle = SIL; cx.lineCap = cx.lineJoin = 'round'; const b = t / 500;
  for (const [kind, sc] of [['drums', .92], ['keys', 1], ['gtr', 1], ['voc', 1.04], ['bass', 1]]) {
    cx.save(); cx.translate(X(BX[kind]), base - (kind === 'drums' ? 14 * s : 0)); cx.scale(s * sc, s * sc); player(kind, b); cx.restore(); cx.fillStyle = cx.strokeStyle = SIL; }
  const g = cx.createLinearGradient(0, base, 0, H); g.addColorStop(0, '#0b0c12'); g.addColorStop(1, '#05060b'); cx.fillStyle = g; cx.fillRect(ox - wg, base, sw + 2 * wg, H - base);
  cx.strokeStyle = 'rgba(255,255,255,.06)'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(ox - wg, base + .5); cx.lineTo(ox + sw + wg, base + .5); cx.stroke();
}
function audience(t) {
  cx.fillStyle = cx.strokeStyle = '#020307'; cx.lineCap = 'round';
  for (const p of crowd) { const bob = RM ? 0 : Math.max(0, Math.sin(t / 500 * Math.PI + p.ph)) * 3 * U, y = p.y - bob;
    cx.beginPath(); cx.ellipse(p.x, y + p.r * 2.4, p.r * 1.9, p.r * 1.3, 0, 0, 6.2832); cx.fill(); cx.beginPath(); cx.arc(p.x, y, p.r, 0, 6.2832); cx.fill();
    if (p.arm) { cx.lineWidth = p.r * .7; cx.beginPath(); cx.moveTo(p.x + p.arm * p.r * 1.2, y + p.r * 1.6); cx.lineTo(p.x + p.arm * p.r * 1.9, y - p.r * 2.6 - bob); cx.stroke(); } }
}
function lamp(n, x, y, R, focus, t) {
  const pulse = RM ? 1 : 1 + .12 * Math.sin(t * .003 + (n.ph ?? n.i * 1.3)), g = cx.createRadialGradient(x, y, 0, x, y, R * 4.2 * pulse);
  g.addColorStop(0, rgba(n.col, .7)); g.addColorStop(1, rgba(n.col, 0)); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, R * 4.2 * pulse, 0, 6.2832); cx.fill();
  cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, R * .55, 0, 6.2832); cx.fill();
  cx.strokeStyle = rgba(n.col, .95); cx.lineWidth = n === focus ? 2 : 1.2; cx.beginPath(); cx.arc(x, y, R * (n === focus ? 1.3 : 1), 0, 6.2832); cx.stroke();
  if (n.kids) { cx.strokeStyle = rgba(n.col, .4 + .3 * n.e); cx.setLineDash([2, 4]); cx.lineWidth = 1; cx.beginPath(); cx.arc(x, y, R * 1.9, 0, 6.2832); cx.stroke(); cx.setLineDash([]); }
}
function label(a, b, x, y, big) {
  cx.shadowColor = 'rgba(0,0,0,.9)'; cx.shadowBlur = 6;
  txt(a, x, y, `${big ? 700 : 600} ${Math.round((big ? 12.5 : 11.5) * U)}px ${FD}`, '#f2f2f7');
  if (b && W > 520) txt(b, x, y + 14 * U, `500 ${Math.round(10.5 * U)}px ${FD}`, '#a5a5b4');
  cx.shadowBlur = 0;
}
let last = 0, vis = true, raf = 0;
function txt(s, x, y, font, col) { cx.font = font; cx.fillStyle = col; cx.fillText(s, x, y); }
function frame(t) {
  raf = 0; if (!W || !H) return; const dt = Math.min(50, t - last || 16); last = t; T = t;
  for (const n of N) if (n.kids) { const tg = cur() === n ? 1 : 0; n.e += (tg - n.e) * Math.min(1, dt / (RM ? 16 : 140)); if (Math.abs(tg - n.e) < .002) n.e = tg; }
  const bg = cx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#04050a'); bg.addColorStop(1, '#090a11'); cx.fillStyle = bg; cx.fillRect(0, 0, W, H);
  const focus = sel || hov || hovG, fset = focus ? linked(focus) : null, on = (n) => !fset || fset.has((n.parent || n).id);
  wall(t, focus); sideWalls(t, dt); rig(t); stageBand(t); props(); audience(t);   // Publikum vor der Bühne, aber hinter allen Lichtern und Beschriftungen
  // Verbindungen nur zum gewählten Licht, Signale als Lichtpunkte
  if (focus) for (const [a, b2] of E) { const A = byId[a], B = byId[b2]; if (!(on(A) && on(B))) continue; const [x1, y1] = pos(A), [x2, y2] = pos(B);
    cx.strokeStyle = rgba(A.cat === 'core' ? B.col : A.col, .45); cx.lineWidth = 1; cx.setLineDash([3, 5]); cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke(); cx.setLineDash([]); }
  if (!RM && Math.random() < dt / 160) spawn();
  for (let i = sig.length - 1; i >= 0; i--) { const q = sig[i]; q.t += q.v * dt / 16; if (q.t >= 1 || (q.b.parent && q.b.parent !== cur())) { sig.splice(i, 1); continue; }
    const [x1, y1] = pos(q.a), [x2, y2] = pos(q.b), act = on(q.a) && on(q.b), x = x1 + (x2 - x1) * q.t, y = y1 + (y2 - y1) * q.t, c = q.a.cat === 'core' ? q.b.col : q.a.col;
    const g = cx.createRadialGradient(x, y, 0, x, y, 8 * U); g.addColorStop(0, rgba(c, act ? (focus ? .9 : .45) : .1)); g.addColorStop(1, rgba(c, 0)); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, 8 * U, 0, 6.2832); cx.fill(); }
  for (const g of N) if (g.kids && g.e > .02) { const [gx, gy] = pos(g); cx.globalAlpha = on(g) ? 1 : .3;
    for (const k of g.kids) { const [x, y] = pos(k), R = 5 * U * (k === focus ? 1.4 : 1) * (.55 + .45 * g.e);
      cx.strokeStyle = rgba(g.col, .35 * g.e); cx.lineWidth = 1; cx.setLineDash(k.extra ? [2, 4] : []); cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(x, y); cx.stroke(); cx.setLineDash([]);
      if (k.extra) { cx.strokeStyle = rgba(g.col, .9); cx.setLineDash([2, 3]); cx.beginPath(); cx.arc(x, y, R * 1.5, 0, 6.2832); cx.stroke(); cx.setLineDash([]); cx.textAlign = 'center'; cx.textBaseline = 'middle'; txt('+', x, y + .5, `600 ${Math.round(12 * U)}px ${FD}`, g.col); cx.textBaseline = 'alphabetic'; }
      else lamp(k, x, y, R, focus, t);
      if (g.e > .55) { cx.globalAlpha = (on(g) ? 1 : .3) * (g.e - .55) / .45; const dx = x - gx, dy = y - gy, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, off = R * 1.8 + 8 * U;
        cx.textAlign = ux < -.35 ? 'right' : ux > .35 ? 'left' : 'center'; label(L(k.t), L(k.s), x + ux * off, y + uy * off + (uy < -.35 ? -8 * U : uy > .35 ? 12 * U : 4 * U)); cx.globalAlpha = on(g) ? 1 : .3; } }
    cx.globalAlpha = 1; }
  for (const n of N) { if (n.cat === 'core') continue; const [x, y] = pos(n), R = (n.kids ? 8 : 6) * U; cx.globalAlpha = on(n) ? 1 : .3; lamp(n, x, y, R, focus, t);
    const up = ['ctrl', 'tab', 'pre', 'live'].includes(n.id); cx.textAlign = n.id === 'mix' || n.id === 'cloud' ? 'right' : 'center';
    const lx = cx.textAlign === 'left' ? x + R * 2.2 : cx.textAlign === 'right' ? x - R * 2.2 : x, ly = up ? y - R * 2.4 - 16 * U : (cx.textAlign === 'center' ? y + R * 2.2 + 13 * U : y + 4 * U);
    if (n.kids) cx.globalAlpha *= 1 - n.e;   // offen: Titel steht in der Karte, die Unter-Lichter brauchen den Platz
    label(n.kids ? `${L(n.t)} · ${n.kids.length}` : L(n.t), L(n.s), lx, ly, !!n.kids); cx.globalAlpha = 1; }
  if (vis) raf = requestAnimationFrame(frame);
}
for (let i = 0; i < 6; i++) { spawn(); sig[sig.length - 1].t = Math.random(); }
resize();
new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }).observe(box);
raf = requestAnimationFrame(frame);
})();
