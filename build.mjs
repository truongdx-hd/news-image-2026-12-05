// Builds page.html (one 1024x1024 news page, inline SVG art) from data/stories.json.
import { readFileSync, writeFileSync } from 'node:fs';

const dir = import.meta.dirname;
const data = JSON.parse(readFileSync(`${dir}/data/stories.json`, 'utf8'));
const S = data.stories;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const ST = {
  confirmed: ['C', '#1d7a43'], official: ['O', '#2456a8'], reported: ['R', '#b0600a'], claim: ['?', '#c42323'],
};
const chip = (st) => `<i class="chip" style="background:${ST[st][1]}">${ST[st][0]}</i>`;
const label = (s) => `<div class="lab">${chip(s.status)}<b style="color:${ST[s.status][1]}">${s.status}</b> · ${esc(s.outlet)}</div>`;

// ---------- illustrations (card viewBox 160x80) ----------
const T = (x, y, t, size = 11, fill = '#fff', extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="700" font-family="Ubuntu,sans-serif" ${extra}>${t}</text>`;
const sky = (a, b) => `<defs><linearGradient id="g${a.slice(1)}${b.slice(1)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g${a.slice(1)}${b.slice(1)})"/>`;
const smoke = (x, y, s = 1) => `<g fill="#555" opacity=".8"><circle cx="${x}" cy="${y}" r="${7 * s}"/><circle cx="${x + 8 * s}" cy="${y - 9 * s}" r="${9 * s}"/><circle cx="${x + 20 * s}" cy="${y - 16 * s}" r="${11 * s}"/></g>`;
const flame = (x, y, s = 1) => `<path d="M${x} ${y}c${-8 * s} ${-6 * s} ${-4 * s} ${-14 * s} 0 ${-20 * s}c${1 * s} ${6 * s} ${8 * s} ${8 * s} ${6 * s} ${14 * s}c${-1 * s} ${4 * s} ${-3 * s} ${6 * s} ${-6 * s} ${6 * s}z" fill="#ff8a1c"/><path d="M${x} ${y}c${-3 * s} ${-3 * s} ${-2 * s} ${-7 * s} 0 ${-10 * s}c${1 * s} ${4 * s} ${4 * s} ${5 * s} ${2 * s} ${8 * s}z" fill="#ffd54a"/>`;

const ART = {
  strike: [320, 100, () => `${sky('#0f1830', '#5a3a4a')}
    ${[[0, 46, 34], [38, 60, 26], [68, 36, 30], [150, 52, 36], [190, 66, 24]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${100 - y}" fill="#1b1f2b"/>${[0, 1, 2].map((i) => `<rect x="${x + 5 + i * 8}" y="${y + 8}" width="4" height="5" fill="#ffd66b"/>`).join('')}`).join('')}
    <rect x="102" y="44" width="44" height="56" fill="#2a2430"/>${flame(114, 58, 1.2)}${flame(130, 52, 1.6)}${smoke(126, 30, 1.2)}
    <path d="M10 8 L92 34" stroke="#ffb070" stroke-width="2" stroke-dasharray="8 4"/><path d="M96 35 l-14 -1 5 -9z" fill="#eee"/>
    <rect x="224" y="10" width="90" height="80" rx="6" fill="#000" opacity=".82"/>
    ${T(269, 62, '12+', 44, '#ffd23f', 'text-anchor="middle"')}${T(269, 82, 'KILLED', 13, '#fff', 'text-anchor="middle"')}
    ${T(8, 94, 'KYIV AND OTHER CITIES · UKRAINE', 10, '#fff')}`],
  mine: [160, 80, () => `${sky('#f3a65a', '#fbe0b0')}
    <path d="M0 52 L30 30 L52 44 L84 20 L112 42 L136 30 L160 44 V80 H0z" fill="#a0673a"/><path d="M0 64 L50 54 L100 64 L160 56 V80 H0z" fill="#7a4a26"/>
    <g stroke="#2b2b2b" stroke-width="3" fill="none"><path d="M60 66 L72 22 L84 66 M64 50 H80 M67 36 H77"/><path d="M84 32 L124 60"/></g>
    <circle cx="72" cy="20" r="4" fill="#2b2b2b"/>${smoke(104, 46, 1)}${smoke(26, 50, .8)}
    ${T(80, 76, 'BALOCHISTAN', 10, '#fff', 'text-anchor="middle"')}`],
  tents: [160, 80, () => `${sky('#566475', '#97a6b5')}
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${8 + i * 11} ${4 + (i % 3) * 7} l-5 12" stroke="#dce8f5" stroke-width="1.4"/>`).join('')}
    ${[24, 68, 112, 150].map((x, i) => `<path d="M${x - 21} 64 L${x} ${34 + (i % 2) * 5} L${x + 21} 64z" fill="${i % 2 ? '#e8e2d2' : '#cfc6ad'}"/><path d="M${x - 5} 64 L${x} 50 L${x + 5} 64z" fill="#4a4436"/>`).join('')}
    <path d="M0 60 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V80 H0z" fill="#3f6f8f"/>${T(6, 76, 'GAZA', 10)}`],
  tanker: [160, 80, () => `${sky('#d98b52', '#f4d3a0')}<rect y="56" width="160" height="24" fill="#27566f"/>
    <path d="M18 46 H126 L116 62 H30z" fill="#7c2d2d"/><rect x="24" y="30" width="20" height="16" fill="#e8e8e8"/><path d="M50 42 H114" stroke="#333" stroke-width="4"/>
    ${flame(78, 46, 1.2)}${flame(94, 46, .9)}${smoke(80, 22, 1.1)}${T(6, 76, 'HORMUZ', 10)}`],
  gavel: [160, 80, () => `<rect width="160" height="80" fill="#1f2a3a"/>
    <g transform="rotate(-30 46 40)"><rect x="22" y="24" width="44" height="18" rx="4" fill="#9a6a3c"/><rect x="40" y="40" width="7" height="34" fill="#7a5230"/></g>
    <rect x="18" y="66" width="52" height="7" rx="2" fill="#7a5230"/>
    ${T(118, 28, 'FIRST', 12, '#ffd23f', 'text-anchor="middle"')}${T(118, 42, 'SINCE', 12, '#ffd23f', 'text-anchor="middle"')}${T(118, 70, '1961', 28, '#fff', 'text-anchor="middle"')}`],
  marbles: [160, 80, () => `${sky('#bfe3f5', '#eaf6fb')}
    ${[[38, '#2e7d32'], [80, '#f2c230'], [122, '#c62828']].map(([x, c]) => `<rect x="${x - 17}" y="30" width="34" height="44" rx="4" fill="${c}"/><ellipse cx="${x}" cy="30" rx="17" ry="5" fill="#444"/><rect x="${x - 3}" y="16" width="6" height="14" fill="#666"/>`).join('')}
    <circle cx="80" cy="9" r="5" fill="#eee" stroke="#888"/><path d="M80 15 v4" stroke="#888" stroke-dasharray="2 2"/>
    ${T(80, 58, 'VOTE', 10, '#222', 'text-anchor="middle"')}`],
  roadblock: [160, 80, () => `${sky('#30343f', '#6b5b52')}<rect y="58" width="160" height="22" fill="#3a3a3a"/>
    ${[40, 62, 84].map((x) => `<ellipse cx="${x}" cy="62" rx="12" ry="6" fill="#111" stroke="#333" stroke-width="3"/>${flame(x, 58, 1.1)}`).join('')}
    ${smoke(70, 26, 1)}<rect x="122" y="18" width="2" height="44" fill="#ddd"/><rect x="124" y="18" width="24" height="15" fill="#f5d000"/>
    ${T(6, 76, 'BEIRUT', 10)}`],
  podium: [160, 80, () => `<rect width="160" height="80" fill="#14324f"/><rect x="0" y="6" width="160" height="16" fill="#7a1f3d"/>
    ${T(80, 18, 'DOHA FORUM', 11, '#fff', 'text-anchor="middle"')}
    <path d="M56 80 L62 44 H98 L104 80z" fill="#c9d3dd"/><rect x="58" y="40" width="44" height="7" fill="#e7edf2"/>
    <path d="M74 40 L70 28 M86 40 L90 28" stroke="#222" stroke-width="2"/><circle cx="70" cy="27" r="3" fill="#222"/><circle cx="90" cy="27" r="3" fill="#222"/>
    ${T(80, 66, 'QATAR', 10, '#14324f', 'text-anchor="middle"')}`],
  jet: [160, 80, () => `${sky('#8fb8d8', '#d8e8f3')}<rect y="56" width="160" height="24" fill="#2c6a96"/>
    <path d="M0 56 Q20 46 46 52 L70 56z" fill="#c8a978"/>
    <g transform="translate(70 30) rotate(28)" fill="#555"><path d="M-30 0 L22 -3 L30 0 L22 3z"/><path d="M-4 -2 L-16 -18 L-10 -18 L6 -2z M-4 2 L-16 18 L-10 18 L6 2z"/><path d="M-26 -1 L-32 -9 L-28 -9 L-22 -1z"/></g>
    <path d="M44 22 q-10 -6 -18 -2" stroke="#666" stroke-width="2" fill="none" stroke-dasharray="3 3"/>
    ${T(132, 46, '?', 40, '#c42323', 'text-anchor="middle"')}${T(6, 74, 'HORMUZ', 10)}`],
  village: [160, 80, () => `${sky('#f4c27a', '#fbe7c4')}<rect y="60" width="160" height="20" fill="#9c7a3c"/>
    ${[[30, 1], [74, 1.2], [118, .9]].map(([x, s]) => `<rect x="${x - 12 * s}" y="${60 - 18 * s}" width="${24 * s}" height="${18 * s}" fill="#b8865a"/><path d="M${x - 17 * s} ${60 - 17 * s} L${x} ${60 - 34 * s} L${x + 17 * s} ${60 - 17 * s}z" fill="#6f4e2a"/>`).join('')}
    ${smoke(64, 18, 1)}${smoke(112, 24, .8)}${T(6, 76, 'PLATEAU STATE', 10)}`],
  bitcoin: [160, 80, () => `<rect width="160" height="80" fill="#fff4e3"/><circle cx="46" cy="40" r="28" fill="#f7931a"/>
    ${T(46, 52, '₿', 34, '#fff', 'text-anchor="middle"')}
    <path d="M86 16 L106 36 L118 28 L140 58" stroke="#c42323" stroke-width="6" fill="none" stroke-linejoin="round"/><path d="M128 60 L146 66 L144 46z" fill="#c42323"/>
    ${T(118, 18, '$41K', 15, '#222', 'text-anchor="middle"')}`],
  lock: [160, 80, () => `<rect width="160" height="80" fill="#0e2a1e"/>
    ${[12, 26, 40, 54, 68].map((y, i) => T(4, y, '1011001010110100110'.slice(i, i + 13), 10, '#2f7d55', 'font-family="monospace"')).join('')}
    <path d="M98 34 V22 a14 14 0 0 1 28 0 V12" stroke="#ddd" stroke-width="6" fill="none"/>
    <rect x="88" y="34" width="46" height="36" rx="5" fill="#f2c230"/><circle cx="111" cy="50" r="5" fill="#333"/><rect x="109" y="52" width="4" height="10" fill="#333"/>
    <path d="M112 34 l-5 10 6 6 -4 10" stroke="#0e2a1e" stroke-width="2" fill="none"/>`],
  f1: [160, 80, () => `${sky('#141c2c', '#2a3a5a')}<rect y="58" width="160" height="22" fill="#444"/><path d="M0 70 H160" stroke="#fff" stroke-dasharray="10 8" stroke-width="2"/>
    <g fill="#1e3a8a"><path d="M20 58 L36 46 H70 L84 40 H104 L112 50 H136 L140 58z"/></g><rect x="128" y="40" width="14" height="5" fill="#d71920"/>
    <circle cx="44" cy="58" r="9" fill="#111"/><circle cx="122" cy="58" r="9" fill="#111"/><path d="M80 48 h18" stroke="#ffcc00" stroke-width="3"/>
    ${T(150, 26, 'P1', 22, '#ffcc00', 'text-anchor="end"')}${T(6, 20, 'ABU DHABI', 10)}`],
  bus: [160, 80, () => `${sky('#9fb6c9', '#dfe7ee')}<rect y="66" width="160" height="14" fill="#666"/>
    <rect x="70" y="24" width="84" height="40" rx="6" fill="#d71920"/>${[78, 96, 114, 132].map((x) => `<rect x="${x}" y="30" width="14" height="12" fill="#bfe1f5"/>`).join('')}
    <circle cx="88" cy="66" r="6" fill="#222"/><circle cx="140" cy="66" r="6" fill="#222"/>
    ${[10, 22, 34, 46, 58].map((x, i) => `<circle cx="${x}" cy="${44 + (i % 2) * 3}" r="5" fill="#333"/><rect x="${x - 5}" y="${50 + (i % 2) * 3}" width="10" height="16" rx="3" fill="${i % 2 ? '#d71920' : '#222'}"/>`).join('')}
    ${T(112, 18, "95 MIN", 13, '#222', 'text-anchor="middle"')}`],
  mic: [160, 80, () => `<rect width="160" height="80" fill="#2a1d2e"/>
    <rect x="40" y="10" width="26" height="38" rx="13" fill="#c0c0c0"/>${[18, 24, 30, 36, 42].map((y) => `<path d="M42 ${y} H64" stroke="#888"/>`).join('')}
    <path d="M53 48 V66 M40 70 H66" stroke="#c0c0c0" stroke-width="4"/>
    <circle cx="30" cy="16" r="8" fill="#fff"/><circle cx="30" cy="16" r="3" fill="#f2c230"/>
    ${T(84, 30, '♪', 22, '#f2c230')}${T(104, 22, '♫', 18, '#f2c230')}${T(118, 66, '1947', 20, '#fff', 'text-anchor="middle"')}`],
  court: [160, 80, () => `<rect width="160" height="80" fill="#e9e4da"/>
    <rect x="18" y="6" width="62" height="74" fill="#fff" stroke="#bbb"/>${[18, 26, 34, 42, 50, 58].map((y) => `<path d="M26 ${y} H${y % 16 ? 72 : 60}" stroke="#999" stroke-width="2"/>`).join('')}
    ${T(124, 34, '25', 30, '#1f2a3a', 'text-anchor="middle"')}${T(124, 52, 'YEARS', 12, '#1f2a3a', 'text-anchor="middle"')}${T(124, 68, 'requested', 10, '#666', 'text-anchor="middle"')}`],
  yemen: [160, 80, () => `${sky('#e9b872', '#f6dfb5')}<path d="M0 64 L30 40 L52 56 L84 30 L118 58 L160 44 V80 H0z" fill="#b07d46"/>
    <g fill="#3b3b3b"><path d="M20 18 L48 16 L54 18 L48 20z"/><path d="M34 17 L28 8 L32 8 L40 17z M34 19 L28 28 L32 28 L40 19z"/></g>
    <path d="M58 18 H96" stroke="#3b3b3b" stroke-dasharray="4 4"/>${smoke(104, 54, .9)}${T(6, 76, 'YEMEN', 10)}`],
  ball: [160, 80, () => `<rect width="160" height="80" fill="#169b62"/><path d="M0 64 H160" stroke="#fff" stroke-width="2"/>
    <g stroke="#e6f5ec" stroke-width="1" opacity=".6">${[100, 112, 124, 136, 148].map((x) => `<path d="M${x} 4 V60"/>`).join('')}${[16, 28, 40, 52].map((y) => `<path d="M96 ${y} H156"/>`).join('')}</g>
    <circle cx="48" cy="38" r="22" fill="#fff"/><path d="M48 28 l9 7 -3 10 h-12 l-3 -10z" fill="#222"/>
    ${T(128, 76, 'BRAZIL 2027', 9, '#fff', 'text-anchor="middle"')}`],
};
// Short card frames crop the drawing; keep the edge that carries a caption.
const KEEP_BOTTOM = new Set(['roadblock', 'village', 'yemen', 'ball', 'tents', 'tanker', 'gavel']);
const art = (k, cls) => {
  const [w, h, f] = ART[k];
  const fit = KEEP_BOTTOM.has(k) ? 'xMidYMax slice' : ['bitcoin', 'lock'].includes(k) ? 'xMidYMin slice' : 'xMidYMid slice';
  return `<svg class="${cls}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="${fit}">${f()}</svg>`;
};

// ---------- world map (rough hand-drawn continents, lon/lat) ----------
const LAND = [
  '-168,66 -140,70 -100,72 -80,73 -62,60 -55,50 -66,44 -76,35 -81,25 -90,29 -97,26 -97,20 -88,15 -83,9 -78,8 -86,13 -105,20 -112,30 -118,33 -124,40 -124,48 -133,56 -150,60 -165,60',
  '-50,82 -25,82 -20,70 -42,60 -55,68',
  '-78,8 -60,10 -50,0 -35,-7 -40,-22 -48,-28 -58,-38 -65,-55 -72,-50 -72,-30 -70,-18 -81,-5 -78,2',
  '-10,36 -9,43 -2,44 -5,48 5,53 8,57 5,62 15,69 28,71 40,67 60,69 80,73 100,77 120,73 140,72 160,70 180,68 178,62 160,60 163,55 156,51 140,54 135,43 128,38 126,35 122,40 118,38 122,31 118,24 108,21 106,10 100,13 100,3 104,1 98,8 97,17 92,21 88,22 80,15 77,8 72,20 67,25 57,25 56,27 50,30 48,29 51,24 56,25 59,22 52,16 44,12 42,16 35,28 33,31 35,36 27,37 26,40 23,36 20,40 15,38 12,44 8,44 3,43 -1,37 -6,36',
  '-17,21 -16,12 -8,4 5,5 9,4 10,-3 13,-12 12,-18 15,-27 18,-34 25,-34 33,-27 35,-20 40,-15 40,-5 44,2 51,11 43,12 38,18 33,28 32,31 20,31 10,37 -5,36 -10,30',
  '-5,50 1,51 0,53 -2,57 -5,58 -6,55 -3,54 -5,52', '-10,52 -6,52 -6,55 -9,54',
  '130,31 136,34 141,38 141,42 145,44 140,45 137,37 131,34',
  '95,5 106,-6 100,-1', '109,2 117,7 119,0 116,-4 110,-3', '106,-6 114,-8 106,-8',
  '131,-1 141,-3 150,-10 141,-9 137,-5',
  '114,-22 122,-18 130,-12 137,-12 142,-11 146,-19 153,-25 150,-37 141,-38 135,-35 129,-32 115,-34',
  '172,-34 178,-38 174,-41 167,-46 171,-44', '44,-25 50,-15 48,-13 44,-17', '-24,64 -14,66 -14,64 -22,63',
];
const MW = 330, MH = 132, LON0 = -170, LAT0 = 80, K = MW / 350;
const P = (lon, lat) => [((lon - LON0) * K).toFixed(1), ((LAT0 - lat) * K).toFixed(1)];
const map = () => {
  const land = LAND.map((p) => `<polygon points="${p.split(' ').map((q) => P(...q.split(',').map(Number)).join(',')).join(' ')}"/>`).join('');
  const dots = S.filter((s) => s.tier !== 'lead').map((s) => {
    const [x, y] = P(s.lon, s.lat);
    return `<circle cx="${x}" cy="${y}" r="${s.tier === 'card' ? 4.6 : 3.6}"/>`;
  }).join('');
  const leads = S.filter((s) => s.tier === 'lead').map((s, i) => { const [x, y] = P(s.lon, s.lat); return `<circle cx="${x}" cy="${y}" r="8" fill="#e8333a" stroke="#fff" stroke-width="1.5"/><text x="${x}" y="${+y + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${i + 1}</text>`; }).join('');
  return `<svg class="map" viewBox="0 0 ${MW} ${MH}"><g fill="#47658d" stroke="#5b7aa3" stroke-width=".6">${land}</g><g fill="#ffd23f" stroke="#0d1726" stroke-width=".8">${dots}</g>${leads}</svg>`;
};

// ---------- page ----------
const day = new Date(`${data.date}T12:00:00Z`);
const wd = day.toLocaleDateString('en-GB', { weekday: 'long', timeZone: 'UTC' }).toUpperCase();
const dm = day.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).toUpperCase();
const title = (u) => u.toLowerCase().replace(/\b[a-z]/g, (c) => c.toUpperCase());
const leads = S.filter((s) => s.tier === 'lead');
const cards = S.filter((s) => s.tier === 'card');
const list = S.filter((s) => s.tier === 'list');
const regions = [...new Set(list.map((s) => s.region))];
const cols = [['Americas', 'Africa'], ['Europe'], ['Middle East', 'Asia & Oceania']];
const leadHtml = leads.map((s, i) => `<div class="lead l${i}">
  <div class="pic">${art(s.art, 'art')}<i class="num">${i + 1}</i></div>
  <h2>${esc(s.headline)}</h2><p>${esc(s.sub)}</p>${label(s)}</div>`).join('');
const cardHtml = cards.map((s) => `<div class="card">${art(s.art, 'art')}<h3>${esc(s.headline)}</h3>${label(s)}</div>`).join('');
const listHtml = cols.map((c) => `<div class="col">${c.filter((r) => regions.includes(r)).map((r) => `<h4>${r}</h4>${list.filter((s) => s.region === r).map((s) => `<div class="li">${chip(s.status)}${esc(s.headline)}</div>`).join('')}`).join('')}</div>`).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><title>World news, ${wd} ${dm}</title><style>
*{box-sizing:border-box;margin:0;padding:0}
body{width:1024px;height:1024px;overflow:hidden;background:#f4f1ea;font-family:Ubuntu,'DejaVu Sans',sans-serif;color:#15181d}
.top{height:176px;background:#0d1726;color:#fff;position:relative;padding:10px 18px}
.wd{font:700 50px/1 'Liberation Sans Narrow','Ubuntu',sans-serif;color:#ffd23f;letter-spacing:2px}
.dm{font:700 92px/0.95 'Liberation Sans Narrow','Ubuntu',sans-serif;letter-spacing:1px;margin-top:2px}
.tag{font-size:14px;font-weight:700;letter-spacing:1.2px;color:#a9bdd3;margin-top:6px;display:flex;gap:14px;align-items:center}
.tag span{display:flex;align-items:center;gap:4px;letter-spacing:0;color:#fff;font-weight:500}
.map{position:absolute;right:14px;top:12px;width:330px;height:132px}
.mapcap{position:absolute;right:16px;top:150px;font-size:11px;color:#a9bdd3;font-weight:700;letter-spacing:1px}
.chip{display:inline-flex;width:15px;height:15px;border-radius:3px;color:#fff;font:700 11px/15px Ubuntu,sans-serif;justify-content:center;font-style:normal;flex:none}
.leads{display:flex;gap:10px;padding:10px 16px 0}
.lead{background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 1px 3px #0002;padding-bottom:6px}
.lead .pic{position:relative}.art{display:block;width:100%}
.num{position:absolute;left:8px;top:8px;width:30px;height:30px;border-radius:50%;background:#e8333a;color:#fff;font:700 19px/30px Ubuntu;text-align:center;font-style:normal;border:2px solid #fff}
.l0{width:476px}.l0 .art{height:148px}.l1,.l2{width:250px}.l1 .art,.l2 .art{height:118px}
.lead h2{font-size:27px;line-height:1.08;margin:7px 10px 3px;letter-spacing:-.3px;text-wrap:balance}
.l1 h2,.l2 h2{font-size:23px}
.lead p{font-size:15.5px;line-height:1.24;color:#222;margin:0 10px 4px}
.lab{display:flex;align-items:center;gap:4px;font-size:11.5px;color:#555;margin:0 10px}
.lab b{font-weight:700}
.cards{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;padding:8px 16px 0}
.card{position:relative;height:157px;background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 1px 3px #0002;border-top:3px solid #0d1726}
.card .art{height:73px}
.card h3{font-size:16.8px;line-height:1.08;margin:4px 7px 1px;letter-spacing:-.4px;text-wrap:balance}
.card p{font-size:11.5px;color:#444;margin:0 7px;white-space:nowrap;overflow:hidden}
.card .lab{position:absolute;bottom:5px;left:0;margin:0 7px;font-size:10.5px}.card .chip{width:13px;height:13px;font-size:10px;line-height:13px}
.also{padding:7px 16px 0}.also>h5{font-size:14px;letter-spacing:1.5px;border-bottom:2px solid #15181d;padding-bottom:2px;margin-bottom:3px}
.cols{display:flex;gap:18px}.col{flex:1}
h4{font-size:12.5px;letter-spacing:1.2px;color:#b3261e;text-transform:uppercase;margin-top:2px}
.li{display:flex;align-items:center;gap:7px;white-space:nowrap;font-size:15.5px;line-height:21px;font-weight:500}
.foot{position:absolute;bottom:4px;left:16px;right:16px;font-size:10px;color:#666}
</style></head><body>
<div class="top"><div class="wd">${wd}</div><div class="dm">${dm}</div>
<div class="tag">THE WORLD'S NEWS IN ONE PICTURE · ${S.length} STORIES ${Object.entries(ST).map(([k]) => `<span>${chip(k)}${k}</span>`).join('')}</div>
${map()}<div class="mapcap">WHERE IT HAPPENED · 1-3 = TOP STORIES</div></div>
<div class="leads">${leadHtml}</div>
<div class="cards">${cardHtml}</div>
<div class="also"><h5>ALSO ON ${wd} ${dm.replace(/ \d{4}$/, '')}</h5><div class="cols">${listHtml}</div></div>
<div class="foot">Covers events of ${title(wd)} ${title(dm)} in any time zone, or first reported that day. Sources: BBC, Al Jazeera, DW, France 24, AP, AFP, CNBC, NPR, NYT (links in data/stories.json).</div>
</body></html>`;
writeFileSync(`${dir}/page.html`, html);
console.log(`page.html: ${S.length} stories, ${leads.length + cards.length} illustrated`);
