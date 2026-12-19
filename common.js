/* Fungsi kongsi untuk laman awam & admin */
window.RS = (() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rm = n => 'RM' + Number(n || 0).toLocaleString('en-MY', { maximumFractionDigits: 2 });
  const rm2 = n => 'RM ' + Number(n || 0).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const DEP = { securityMonths: 2, advanceMonths: 1, utilityRate: 0.5, indahWater: 0 };
  function deposit(rent, cfg) {
    const c = Object.assign({}, DEP, cfg || {});
    const r = Number(rent) || 0;
    const security = r * c.securityMonths, advance = r * c.advanceMonths;
    const utility = Math.round(r * c.utilityRate), iw = Number(c.indahWater) || 0;
    return { cfg: c, security, advance, utility, iw, total: security + advance + utility + iw };
  }

  const MONTHS = ['JANUARI', 'FEBRUARI', 'MAC', 'APRIL', 'MEI', 'JUN', 'JULAI', 'OGOS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DISEMBER'];
  const MSHORT = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV', 'DIS'];
  const parseD = s => { if (!s) return null; const [y, m, d] = String(s).split('-').map(Number); return y ? new Date(y, (m || 1) - 1, d || 1) : null; };
  const isoD = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dateMY = s => { const d = typeof s === 'string' ? parseD(s) : s; return d ? `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}` : ''; };
  const monthName = s => { const d = parseD(s); return d ? MONTHS[d.getMonth()].charAt(0) + MONTHS[d.getMonth()].slice(1).toLowerCase() : ''; };
  const endDate = (start, months) => { const d = parseD(start); if (!d) return null; const e = new Date(d.getFullYear(), d.getMonth() + Number(months || 0), d.getDate()); e.setDate(e.getDate() - 1); return e; };
  const tempohText = m => { m = Number(m) || 0; const y = Math.floor(m / 12), r = m % 12; return [y ? y + ' TAHUN' : '', r ? r + ' BULAN' : ''].filter(Boolean).join(' ') || '-'; };
  const today = () => isoD(new Date());

  const CATS = {
    lrt: { label: 'LRT', group: 'Rel' }, mrt: { label: 'MRT', group: 'Rel' }, ktm: { label: 'KTM', group: 'Rel' }, monorail: { label: 'Monorel', group: 'Rel' },
    school: { label: 'Sekolah', group: 'Sekolah' }, mall: { label: 'Mall / Kedai', group: 'Mall' },
    highway: { label: 'Lebuhraya', group: 'Lebuhraya' }, hospital: { label: 'Hospital / Klinik', group: 'Hospital' }, mosque: { label: 'Masjid / Surau', group: 'Masjid' }
  };
  const ICON = {
    lrt: '<path d="M7 3h10a3 3 0 013 3v8a3 3 0 01-3 3H7a3 3 0 01-3-3V6a3 3 0 013-3zm-1 4v4h12V7zM8 14a1 1 0 100 .01M16 14a1 1 0 100 .01M8 18l-2 3M16 18l2 3"/>',
    school: '<path d="M12 3L2 8l10 5 10-5zM6 10.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-5.5"/>',
    mall: '<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2"/>',
    highway: '<path d="M8 3L4 21M16 3l4 18M12 4v3M12 10v3M12 16v4"/>',
    hospital: '<path d="M4 4h16v16H4zM12 8v8M8 12h8"/>',
    mosque: '<path d="M12 3c-3 3-6 4-6 8v9h12v-9c0-4-3-5-6-8zM4 20h16M10 20v-4a2 2 0 014 0v4"/>'
  };
  const icon = cat => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICON[cat] || ICON[{ mrt: 'lrt', ktm: 'lrt', monorail: 'lrt' }[cat]] || ICON.mall}</svg>`;
  const nearestOf = (l, group) => (l.nearby || []).filter(n => (CATS[n.cat] || {}).group === group).sort((a, b) => a.km - b.km)[0];

  const km = (a, b, c, d) => { const R = 6371, t = x => x * Math.PI / 180, dl = t(c - a), dg = t(d - b); const h = Math.sin(dl / 2) ** 2 + Math.cos(t(a)) * Math.cos(t(c)) * Math.sin(dg / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };

  const waNum = n => String(n || '').replace(/\D/g, '').replace(/^0/, '60');
  const telHref = p => 'tel:+' + waNum(p);
  const waLink = (num, text) => 'https://wa.me/' + waNum(num) + (text ? '?text=' + encodeURIComponent(text) : '');
  const slug = s => String(s || '').normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '');

  /* Ilustrasi rumah bila tiada gambar */
  function houseArt(l) {
    const t = (l.type || '').toLowerCase();
    const hue = [...(l.id || 'x')].reduce((a, c) => a + c.charCodeAt(0), 0) % 4;
    const wall = ['#24221f', '#1f1e1c', '#282521', '#21201e'][hue];
    const roof = ['#b3821f', '#8f6a26', '#a8781c', '#7a6230'][hue];
    let body;
    if (/apart|condo|flat|shop/.test(t)) {
      const wins = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) wins.push(`<rect x="${118 + c * 42}" y="${44 + r * 34}" width="26" height="20" rx="2" fill="${(r + c + hue) % 3 ? '#34312c' : '#e0bb5a'}"/>`);
      body = `<rect x="100" y="26" width="200" height="174" fill="${wall}"/><rect x="100" y="26" width="200" height="12" fill="${roof}"/><rect x="290" y="26" width="10" height="174" fill="#000" opacity=".06"/>${wins.join('')}${/shop/.test(t) ? `<rect x="100" y="176" width="200" height="24" fill="${roof}"/><rect x="112" y="182" width="176" height="18" fill="#e6c98a" opacity=".85"/>` : ''}`;
    } else {
      body = `<path d="M70 110L170 40 270 110z" fill="${roof}"/><path d="M170 40l100 70h60l-90-70z" fill="${roof}" opacity=".8"/><rect x="86" y="108" width="168" height="92" fill="${wall}"/><rect x="254" y="108" width="70" height="92" fill="${wall}" opacity=".9"/><rect x="254" y="108" width="70" height="92" fill="#000" opacity=".06"/><rect x="152" y="140" width="34" height="60" fill="#0e0d0c"/><rect x="104" y="128" width="34" height="28" fill="#e0bb5a"/><rect x="202" y="128" width="34" height="28" fill="#34312c"/><rect x="270" y="150" width="38" height="50" fill="#171614"/>`;
    }
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustrasi ${esc(l.type)}"><defs><linearGradient id="sky${esc(l.id)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090909"/><stop offset="1" stop-color="#1d1b18"/></linearGradient></defs><rect width="400" height="220" fill="url(#sky${esc(l.id)})"/><circle cx="345" cy="46" r="15" fill="#e0bb5a"/><circle cx="351" cy="41" r="13" fill="#0b0b0b"/><rect y="196" width="400" height="24" fill="#0f0e0d"/>${body}<ellipse cx="60" cy="182" rx="24" ry="20" fill="#1c1f1a"/><rect x="57" y="186" width="6" height="12" fill="#0e0d0c"/></svg>`;
  }
  const cover = l => (l.photos && l.photos[0]) ? `<img src="${esc(l.photos[0])}" alt="${esc(l.title)}" loading="lazy">` : houseArt(l);

  /* Simpanan IndexedDB ringkas (admin sahaja – kekal di pelayar ini) */

  /* Senarai kawasan untuk penapis (Selangor & W.P. Kuala Lumpur) */
  const KL = 'W.P. Kuala Lumpur';
  const PLACES = {
    'Selangor': ['Ampang', 'Ara Damansara', 'Balakong', 'Bandar Botanic', 'Bandar Mahkota Cheras', 'Bandar Saujana Putra', 'Bandar Sunway', 'Bandar Utama', 'Bangi', 'Banting', 'Batang Kali', 'Batu Caves', 'Batu 9 Cheras', 'Beranang', 'Bestari Jaya', 'Bukit Beruntung', 'Bukit Jelutong', 'Bukit Raja', 'Bukit Sentosa', 'Cheras', 'Cyberjaya', 'Damansara Damai', 'Damansara Perdana', 'Denai Alam', 'Dengkil', 'Elmina', 'Glenmarie', 'Gombak', 'Hulu Kelang', 'Hulu Langat', 'Ijok', 'Jenjarom', 'Jeram', 'Kajang', 'Kapar', 'Kelana Jaya', 'Klang', 'Kota Damansara', 'Kota Kemuning', 'Kuala Kubu Bharu', 'Kuala Selangor', 'Kuang', 'Meru', 'Mutiara Damansara', 'Pandamaran', 'Pandan Indah', 'Pandan Jaya', 'Pelabuhan Klang', 'Petaling Jaya', 'Puchong', 'Puncak Alam', 'Rawang', 'Sabak Bernam', 'Salak Tinggi', 'Sekinchan', 'Selayang', 'Semenyih', 'Sepang', 'Serdang', 'Serendah', 'Seri Kembangan', 'Setia Alam', 'Shah Alam', 'Subang Bestari', 'Subang Jaya', 'Sungai Besar', 'Sungai Buloh', 'Sungai Long', 'Tanjong Karang', 'Tanjung Sepat', 'Telok Panglima Garang', 'USJ', 'Ulu Yam'],
    [KL]: ['Ampang', 'Bandar Tun Razak', 'Bangsar', 'Bangsar South', 'Batu', 'Brickfields', 'Bukit Bintang', 'Bukit Damansara', 'Bukit Jalil', 'Cheras', 'Chow Kit', 'Damansara Heights', 'Desa ParkCity', 'Desa Petaling', 'Jalan Ipoh', 'Jinjang', 'Kampung Baru', 'Kepong', 'Keramat', 'KLCC', 'Kuchai Lama', 'Mid Valley', 'Mont Kiara', 'Old Klang Road', 'Pantai Dalam', 'Salak Selatan', 'Segambut', 'Sentul', 'Seputeh', 'Setapak', 'Setiawangsa', 'Sri Hartamas', 'Sri Petaling', 'Sungai Besi', 'Taman Desa', 'Taman Melawati', 'Taman Tun Dr Ismail (TTDI)', 'Titiwangsa', 'Wangsa Maju']
  };
  const stateKey = s => { s = String(s || '').trim(); if (/kuala\s*lumpur|^w\.?\s*p\.?$|^kl$/i.test(s)) return KL; if (/selangor/i.test(s)) return 'Selangor'; return s || 'Selangor'; };
  const areaKey = l => stateKey(l.state) + '|' + String(l.city || '').trim();
  const areaMatch = (l, v) => !v || (v.startsWith('*|') ? stateKey(l.state) === v.slice(2) : areaKey(l).toLowerCase() === v.toLowerCase());

  const IDB = (() => {
    let p;
    const db = () => p || (p = new Promise((res, rej) => { const r = indexedDB.open('rumahsewa', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
    const run = (mode, fn) => db().then(d => new Promise((res, rej) => { const tx = d.transaction('kv', mode); const q = fn(tx.objectStore('kv')); tx.oncomplete = () => res(q && q.result); tx.onerror = () => rej(tx.error); }));
    return { get: k => run('readonly', s => s.get(k)).catch(() => undefined), set: (k, v) => run('readwrite', s => s.put(v, k)), del: k => run('readwrite', s => s.delete(k)) };
  })();

  async function loadSite() {
    const base = JSON.parse(JSON.stringify(window.SITE_DATA || { agent: {}, listings: [] }));
    let draft = null;
    try { if (localStorage.getItem('rs-admin') === '1') draft = await IDB.get('site'); } catch (e) {}
    return draft ? Object.assign({ _draft: true }, draft) : base;
  }

  return { esc, rm, rm2, deposit, MONTHS, MSHORT, parseD, isoD, dateMY, monthName, endDate, tempohText, today, CATS, icon, nearestOf, km, waNum, telHref, waLink, slug, houseArt, cover, IDB, loadSite, KL, PLACES, stateKey, areaKey, areaMatch };
})();
