// StageCase-Universum auf der Startseite: animierter Sternenhimmel mit StageCase in der Mitte, Go und Player als Planeten,
// Gerätegruppen als Sternhaufen (öffnen sich beim Drüberfahren oder Antippen). Zeichnet in <section id="uni">.
// Sprache folgt <html lang> (die Seite schaltet DE/EN um). Läuft nur, solange der Abschnitt sichtbar ist.
(() => {
const box = document.getElementById('uni'); if (!box) return;
const cv = box.querySelector('canvas.u-sky'), cx = cv.getContext('2d'), bv = box.querySelector('canvas.u-band'), bx = bv.getContext('2d'), card = box.querySelector('.u-card');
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
const byId = Object.fromEntries(N.map(n => [n.id, n]));
N.forEach((n, i) => { n.ph = i * 1.7; n.e = 0; if (n.cat !== 'core') n.col = CAT[n.cat].c; if (n.kids) n.kids.forEach((k, j) => Object.assign(k, { parent: n, cat: n.cat, col: n.col, i: j })); });

// ---------------- Geometrie
let W = 0, H = 0, DPR = 1, U = 1, port = false, stars = [], dust = [], T = 0;
function pos(n) {
  if (n.parent) return kidPos(n);
  let x = n.x, y = n.y; if (port) [x, y] = [y * .92, x];
  const sx = port ? W * .36 : Math.min(W * .40, H * .9), sy = port ? H * .25 : H * .27;
  return [W / 2 + x * sx, H * (port ? .35 : .37) + y * sy];
}
const ease = (v) => v < .5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
function kidPos(k) {
  const g = k.parent, [gx, gy] = pos(g), [sx, sy] = pos(byId.sc), n = g.kids.length;
  const a0 = (RM ? 0 : T * .0005) + k.i * 6.2832 / n, cX = gx + Math.cos(a0) * 16 * U, cY = gy + Math.sin(a0) * 16 * U;
  const base = Math.atan2(gy - sy, gx - sx), spread = Math.min(3.7, .9 * (n - 1));
  const a = n === 1 ? base : base - spread / 2 + k.i * spread / (n - 1), R = (port ? 96 : 140) * U;
  const ex = Math.max(60, Math.min(W - 60, gx + Math.cos(a) * R)), ey = Math.max(40, Math.min(H * .7, gy + Math.sin(a) * R)), e = ease(g.e);
  return [cX + (ex - cX) * e, cY + (ey - cY) * e];
}
function resize() {
  const r = box.getBoundingClientRect(); DPR = Math.min(devicePixelRatio || 1, 2); W = r.width; H = r.height; port = H > W * 1.15;
  cv.width = W * DPR; cv.height = H * DPR; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  bv.width = W * DPR; bv.height = H * DPR; bx.setTransform(DPR, 0, 0, DPR, 0, 0);
  U = Math.max(.62, Math.min(1.2, Math.min(W, H) / 780));
  stars = Array.from({ length: Math.round(W * H / 2600) }, () => ({ x: Math.random() * W, y: Math.random() * H, z: Math.random() ** 2.2, tw: Math.random() * 6.28, sp: .6 + Math.random() * 2.2 }));
  dust = Array.from({ length: 70 }, () => ({ a: Math.random() * 6.28, d: .25 + Math.random() * .9, s: (.02 + Math.random() * .05) * (Math.random() < .5 ? -1 : 1), z: Math.random() }));
}
new ResizeObserver(resize).observe(box); resize();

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
  const n = sel || peek; card.hidden = !n; if (!n) { card.innerHTML = ''; return; }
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
function choose(n, fresh) {
  if (!n) { sel = null; open = null; }
  else if (n.parent) sel = n;
  else if (n.kids) { if (!fresh && open === n && sel === n) { open = null; sel = null; } else { open = n; sel = n; } }
  else { sel = n === sel ? null : n; open = null; }
  render();
}
render();
new MutationObserver(() => render()).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

function rad(n) { return n.cat === 'core' ? 62 * n.r * U : n.kids ? 11 * U : n.parent ? 5.5 * U : 7 * U; }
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
  if (e.pointerType === 'mouse') setPeek(hov && hov.cat === 'core' ? hov : null);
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

// ---------------- Band im Hintergrund (schwache Silhouetten vor Bühnenlicht, eigenes Canvas unter dem Abspann)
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
const BAND = [['keys', .13, 1], ['gtr', .31, 1], ['drums', .5, .82], ['voc', .62, 1.04], ['bass', .82, 1]];
const BEAM = ['#34c759', '#0a84ff', '#bf5af2', '#ff9f0a', '#34c759'];
function band(t) {
  bx.clearRect(0, 0, W, H);
  const span = Math.min(W * .92, 1100), x0 = (W - span) / 2, s = Math.min(H * .25 / 170, span / 5 / 105), base = H - 26, top = base - 300 * s, b = t / 500;
  bx.globalCompositeOperation = 'lighter';
  BAND.forEach(([, fx], i) => {                                         // Lichtkegel vom Rigg
    const x = x0 + fx * span, sw = RM ? 0 : Math.sin(t * .0004 + i * 1.9) * 60 * s, c = BEAM[i], g = bx.createLinearGradient(0, top, 0, base);
    g.addColorStop(0, rgba(c, .5)); g.addColorStop(1, rgba(c, .06));
    bx.fillStyle = g; bx.beginPath(); bx.moveTo(x - 6 * s, top); bx.lineTo(x + 6 * s, top); bx.lineTo(x + sw + 70 * s, base); bx.lineTo(x + sw - 70 * s, base); bx.closePath(); bx.fill();
    const h = bx.createRadialGradient(x, base - 60 * s, 0, x, base - 60 * s, 120 * s); h.addColorStop(0, rgba(c, .45)); h.addColorStop(1, rgba(c, 0));
    bx.fillStyle = h; bx.fillRect(x - 120 * s, base - 180 * s, 240 * s, 240 * s);
  });
  bx.globalCompositeOperation = 'source-over'; bx.fillStyle = bx.strokeStyle = SIL; bx.lineCap = bx.lineJoin = 'round';
  for (const [kind, fx, sc] of BAND) { bx.save(); bx.translate(x0 + fx * span, base - (kind === 'drums' ? 14 * s : 0)); bx.scale(s * sc, s * sc); player(kind, b); bx.restore(); }
  bx.fillRect(0, base, W, H - base);
}

// ---------------- Zeichnen
let last = 0, vis = true, raf = 0;
function txt(s, x, y, font, col) { cx.font = font; cx.fillStyle = col; cx.fillText(s, x, y); }
function frame(t) {
  raf = 0; const dt = Math.min(50, t - last || 16); last = t; T = t;
  for (const n of N) if (n.kids) { const tg = cur() === n ? 1 : 0; n.e += (tg - n.e) * Math.min(1, dt / (RM ? 16 : 140)); if (Math.abs(tg - n.e) < .002) n.e = tg; }
  cx.clearRect(0, 0, W, H); band(t);
  for (const id of ['sc', 'go', 'pl']) { const n = byId[id], [x, y] = pos(n), R = Math.max(W, H) * (id === 'sc' ? .38 : .26);
    const g = cx.createRadialGradient(x, y, 0, x, y, R); g.addColorStop(0, rgba(n.col, .13)); g.addColorStop(.5, rgba(n.col, .035)); g.addColorStop(1, rgba(n.col, 0));
    cx.fillStyle = g; cx.fillRect(0, 0, W, H); }
  for (const s of stars) {
    if (!RM) { s.x -= (.006 + s.z * .03) * dt; if (s.x < -2) { s.x = W + 2; s.y = Math.random() * H; } }
    const tw = RM ? .8 : .55 + .45 * Math.sin(t * .001 * s.sp + s.tw), r = .35 + s.z * 1.25;
    cx.fillStyle = `rgba(225,230,255,${(.18 + s.z * .7) * tw})`; cx.fillRect(s.x - r / 2, s.y - r / 2, r, r);
  }
  if (!RM) {
    if (!shoot && Math.random() < .0022) shoot = { x: Math.random() * W * .8 + W * .2, y: Math.random() * H * .35, l: 0 };
    if (shoot) { shoot.l += dt; const p = shoot.l / 900, x = shoot.x - p * 420, y = shoot.y + p * 190, g = cx.createLinearGradient(x, y, x + 120, y - 54);
      g.addColorStop(0, `rgba(255,255,255,${.85 * (1 - p)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
      cx.strokeStyle = g; cx.lineWidth = 1.4; cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x + 120, y - 54); cx.stroke(); if (p >= 1) shoot = null; }
  }
  const focus = sel || hov || hovG, fset = focus ? linked(focus) : null, on = (n) => !fset || fset.has((n.parent || n).id);
  { const [x0, y0] = pos(byId.sc);
    for (const d of dust) { if (!RM) d.a += d.s * dt * .001; const R = (70 + d.d * 150) * U;
      cx.fillStyle = `rgba(52,199,89,${.12 + d.z * .3})`; cx.beginPath(); cx.arc(x0 + Math.cos(d.a) * R, y0 + Math.sin(d.a) * R * .62, .6 + d.z * 1.2, 0, 6.2832); cx.fill(); } }
  for (const [a, b, both] of E) {
    const A = byId[a], B = byId[b], [x1, y1] = pos(A), [x2, y2] = pos(B), act = on(A) && on(B), g = cx.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0, rgba(A.col, act ? .36 : .06)); g.addColorStop(1, rgba(B.col, act ? .36 : .06));
    cx.strokeStyle = g; cx.lineWidth = focus && act ? 1.4 : .9; cx.setLineDash(both ? [3, 5] : []); cx.beginPath(); cx.moveTo(x1, y1); cx.lineTo(x2, y2); cx.stroke();
  }
  cx.setLineDash([]);
  for (const g of N) if (g.kids && g.e > .02) { const [gx, gy] = pos(g);
    for (const k of g.kids) { const [x, y] = pos(k); cx.strokeStyle = rgba(g.col, .35 * g.e); cx.lineWidth = 1; cx.setLineDash(k.extra ? [2, 4] : []); cx.beginPath(); cx.moveTo(gx, gy); cx.lineTo(x, y); cx.stroke(); }
    cx.setLineDash([]); }
  if (!RM && Math.random() < dt / 140) spawn();
  for (let i = sig.length - 1; i >= 0; i--) {
    const s = sig[i]; s.t += s.v * dt / 16; if (s.t >= 1 || (s.b.parent && s.b.parent !== cur())) { sig.splice(i, 1); continue; }
    const [x1, y1] = pos(s.a), [x2, y2] = pos(s.b), act = on(s.a) && on(s.b), x = x1 + (x2 - x1) * s.t, y = y1 + (y2 - y1) * s.t;
    const c = s.b.cat === 'core' ? s.b.col : s.a.cat === 'core' ? s.a.col : s.b.col, g = cx.createRadialGradient(x, y, 0, x, y, 9 * U);
    g.addColorStop(0, rgba(c, act ? .95 : .2)); g.addColorStop(1, rgba(c, 0)); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, 9 * U, 0, 6.2832); cx.fill();
    cx.fillStyle = act ? '#fff' : 'rgba(255,255,255,.25)'; cx.beginPath(); cx.arc(x, y, 1.4 * U, 0, 6.2832); cx.fill();
  }
  for (const g of N) if (g.kids) {
    const ga = on(g) ? 1 : .22; cx.globalAlpha = ga;
    for (const k of g.kids) { const [x, y] = pos(k), R = rad(k) * (k === focus ? 1.4 : 1) * (.55 + .45 * g.e);
      if (k.extra) { cx.strokeStyle = rgba(g.col, .8); cx.setLineDash([2, 3]); cx.lineWidth = 1.2; cx.beginPath(); cx.arc(x, y, R * 1.5, 0, 6.2832); cx.stroke(); cx.setLineDash([]);
        cx.textAlign = 'center'; cx.textBaseline = 'middle'; txt('+', x, y + .5, `600 ${Math.round(12 * U)}px ${FD}`, rgba(g.col, .9)); cx.textBaseline = 'alphabetic'; }
      else { const gl = cx.createRadialGradient(x, y, 0, x, y, R * 3.6); gl.addColorStop(0, rgba(g.col, .5)); gl.addColorStop(1, rgba(g.col, 0));
        cx.fillStyle = gl; cx.beginPath(); cx.arc(x, y, R * 3.6, 0, 6.2832); cx.fill(); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, R * .6, 0, 6.2832); cx.fill(); }
      if (g.e > .55) { cx.globalAlpha = ga * (g.e - .55) / .45;
        const [gx, gy] = pos(g), dx = x - gx, dy = y - gy, l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, off = R * 1.6 + 8 * U;
        cx.textAlign = ux < -.35 ? 'right' : ux > .35 ? 'left' : 'center';
        const lx = x + ux * off, ly = y + uy * off + (uy < -.35 ? -8 * U : uy > .35 ? 12 * U : 4 * U);
        txt(L(k.t), lx, ly, `600 ${Math.round(12 * U)}px ${FD}`, '#ececf3');
        if (W > 520) txt(L(k.s), lx, ly + 14 * U, `500 ${Math.round(10.5 * U)}px ${FD}`, '#8a8a99');
        cx.globalAlpha = ga; }
    }
    cx.globalAlpha = 1;
  }
  for (const n of N) {
    const [x, y] = pos(n), pulse = RM ? 1 : 1 + .08 * Math.sin(t * .0016 + n.ph); cx.globalAlpha = on(n) ? 1 : .22; cx.textAlign = 'center';
    if (n.cat === 'core') {
      const R = rad(n), g = cx.createRadialGradient(x, y, R * .4, x, y, R * 2.1 * pulse);
      g.addColorStop(0, rgba(n.col, .35)); g.addColorStop(1, rgba(n.col, 0)); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, R * 2.1 * pulse, 0, 6.2832); cx.fill();
      cx.fillStyle = '#0b0b0d'; cx.beginPath(); cx.arc(x, y, R * .86, 0, 6.2832); cx.fill(); logo(n, x, y, R, t);
      if (n === focus) { cx.strokeStyle = rgba(n.col, .6); cx.lineWidth = 1.2; cx.beginPath(); cx.arc(x, y, R * 1.12, 0, 6.2832); cx.stroke(); }
      txt(L(n.t), x, y + R + 24 * U, `800 ${Math.round(15 * U * Math.max(.85, n.r))}px ${FD}`, '#f2f2f7');
      txt(L(n.s), x, y + R + 41 * U, `500 ${Math.round(12 * U)}px ${FD}`, '#9a9aa8');
    } else {
      const R = rad(n) * pulse * (n === focus ? 1.25 : 1), gr = R * (n.kids ? 3.4 : 4), g = cx.createRadialGradient(x, y, 0, x, y, gr);
      g.addColorStop(0, rgba(n.col, .58)); g.addColorStop(1, rgba(n.col, 0)); cx.fillStyle = g; cx.beginPath(); cx.arc(x, y, gr, 0, 6.2832); cx.fill();
      cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(x, y, R * .5, 0, 6.2832); cx.fill();
      cx.strokeStyle = rgba(n.col, .9); cx.lineWidth = 1.3; cx.beginPath(); cx.arc(x, y, R, 0, 6.2832); cx.stroke();
      if (n.kids) { cx.strokeStyle = rgba(n.col, .35 + .3 * n.e); cx.lineWidth = 1; cx.setLineDash([2, 4]); cx.beginPath(); cx.arc(x, y, R * 1.9, 0, 6.2832); cx.stroke(); cx.setLineDash([]); }
      else { cx.strokeStyle = rgba(n.col, .5); cx.lineWidth = .8; cx.beginPath(); cx.moveTo(x - R * 2.4, y); cx.lineTo(x + R * 2.4, y); cx.moveTo(x, y - R * 2.4); cx.lineTo(x, y + R * 2.4); cx.stroke(); }
      const below = port || n.y >= -.1, off = n.kids ? R * 1.9 : R, ly = below ? y + off + 18 * U : y - off - 22 * U;
      txt(n.kids ? `${L(n.t)}  ·  ${n.kids.length}` : L(n.t), x, ly, `${n.kids ? 700 : 600} ${Math.round((n.kids ? 13.5 : 12.5) * U)}px ${FD}`, '#ececf3');
      if (W > 520) txt(L(n.s), x, ly + 15 * U, `500 ${Math.round(11 * U)}px ${FD}`, '#8a8a99');
    }
    cx.globalAlpha = 1;
  }
  if (vis) raf = requestAnimationFrame(frame);
}
for (let i = 0; i < 6; i++) { spawn(); sig[sig.length - 1].t = Math.random(); }
new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }).observe(box);
raf = requestAnimationFrame(frame);
})();
