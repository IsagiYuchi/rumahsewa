{
const { esc, rm, deposit, dateMY, monthName, endDate, tempohText, isoD, parseD, today, CATS, cover, IDB, km, waNum, slug } = RS;
const $ = id => document.getElementById(id);
let S, PRIV = {}, QUEUE = [], editing = null, ePhotos = [], eNb = [];
const toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); };
const saveS = () => { setTimeout(() => window.updPub && updPub()); return IDB.set('site', S).catch(() => toast('Gagal simpan – storan pelayar penuh?')); };
const saveP = () => IDB.set('private', PRIV);
const saveQ = () => IDB.set('queue', QUEUE);
const copy = async t => { try { await navigator.clipboard.writeText(t); toast('Disalin'); } catch (e) { toast('Tidak dapat salin – pilih teks dan salin manual'); } };
const download = (name, text, type = 'text/plain') => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------------- PIN ---------------- */
const hash = async s => { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('rs:' + s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''); };
const pinSet = () => { try { return localStorage.getItem('rs-pin'); } catch (e) { return null; } };
if (!pinSet()) $('gateMsg').textContent = 'Kali pertama: tetapkan PIN admin (sekurang-kurangnya 4 digit).';
if (sessionStorage.getItem('rs-in') === '1') $('gate').remove();
else $('gateForm').addEventListener('submit', async e => {
  e.preventDefault(); const p = $('pin').value; if (p.length < 4) { $('gateMsg').textContent = 'PIN mesti sekurang-kurangnya 4 digit.'; return; }
  const h = await hash(p);
  if (!pinSet()) localStorage.setItem('rs-pin', h); else if (pinSet() !== h) { $('gateMsg').textContent = 'PIN salah.'; return; }
  sessionStorage.setItem('rs-in', '1'); localStorage.setItem('rs-admin', '1'); $('gate').remove();
});

/* ---------------- Tab ---------------- */
const showTab = t => { document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === t)); document.querySelectorAll('.panel').forEach(p => p.classList.toggle('on', p.id === 'p-' + t)); if (t === 'agree') renderAg(); if (t === 'fb') renderQ(); };
$('tabs').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { showTab(b.dataset.t); location.hash = b.dataset.t; } });

/* ---------------- Senarai rumah ---------------- */
function renderList() {
  const L = S.listings;
  $('lList').innerHTML = L.length ? L.map(l => `<div class="lrow"><div class="th">${cover(l)}</div>
    <div><b>${esc(l.title)}</b>${l.sample ? ' <span class="muted small">(contoh)</span>' : ''}<div class="muted small">${esc(l.area)}, ${esc(l.city)} · ${rm(l.rent)} · ${esc(l.beds)}B${esc(l.baths)}T · ${(l.photos || []).length} gambar</div></div>
    <div class="row"><select data-st="${esc(l.id)}" aria-label="Status">${['Available', 'Booked', 'Rented'].map(s => `<option ${s === l.status ? 'selected' : ''}>${s}</option>`).join('')}</select>
    <button data-ed="${esc(l.id)}">Edit</button><button data-ad="${esc(l.id)}">Iklan</button><button data-ag="${esc(l.id)}">Perjanjian</button><button data-del="${esc(l.id)}" aria-label="Padam">Padam</button></div></div>`).join('') : '<div class="empty">Belum ada rumah. Klik “Tambah rumah”.</div>';
  const opts = '<option value="">— Pilih —</option>' + L.map(l => `<option value="${esc(l.id)}">${esc(l.title)} (${rm(l.rent)})</option>`).join('');
  ['adL', 'agL'].forEach(id => { const v = $(id).value; $(id).innerHTML = opts; $(id).value = v; });
}
$('lList').addEventListener('change', e => { const id = e.target.dataset.st; if (!id) return; S.listings.find(l => l.id === id).status = e.target.value; saveS(); toast('Status dikemas kini'); });
$('lList').addEventListener('click', e => {
  const d = e.target.dataset;
  if (d.ed) openEdit(d.ed);
  if (d.ad) { $('adL').value = d.ad; fillAd(d.ad); showTab('iklan'); }
  if (d.ag) { $('agL').value = d.ag; fillAg(d.ag); showTab('agree'); }
  if (d.del && confirm('Padam rumah ini?')) { S.listings = S.listings.filter(l => l.id !== d.del); saveS(); renderList(); }
});

/* ---------------- Edit rumah ---------------- */
const EF = ['title', 'type', 'status', 'area', 'city', 'state', 'rent', 'sqft', 'beds', 'baths', 'furnish', 'availableFrom', 'description', 'lat', 'lng'];
const OF = ['ownerName', 'ownerIC', 'bankName', 'bankAcc', 'bankHolder', 'payDay', 'address'];
function openEdit(id) {
  editing = id; const l = S.listings.find(x => x.id === id) || { state: 'Selangor', status: 'Available', furnish: 'Not Furnished', type: 'Apartment' };
  EF.forEach(f => $('e_' + f).value = l[f] ?? '');
  $('e_features').value = (l.features || []).join('\n'); $('e_sample').checked = !!l.sample;
  const p = PRIV[id] || {}; OF.forEach(f => $('o_' + f).value = p[f] ?? '');
  ePhotos = [...(l.photos || [])]; eNb = JSON.parse(JSON.stringify(l.nearby || []));
  $('eTitle').textContent = id ? 'Edit rumah' : 'Tambah rumah'; $('eNearMsg').textContent = '';
  drawPhotos(); drawNb(); $('eDlg').showModal();
}
$('addL').onclick = () => openEdit(null);
$('eClose').onclick = () => $('eDlg').close();
function drawPhotos() {
  $('ePhotos').innerHTML = ePhotos.map((p, i) => `<figure><img src="${esc(p)}" alt="Gambar ${i + 1}"><div><button data-pl="${i}" aria-label="Ke kiri">‹</button><button data-pd="${i}" aria-label="Buang">✕</button><button data-pr="${i}" aria-label="Ke kanan">›</button></div></figure>`).join('');
}
$('ePhotos').addEventListener('click', e => {
  const d = e.target.dataset, sw = (i, j) => { if (j < 0 || j >= ePhotos.length) return; [ePhotos[i], ePhotos[j]] = [ePhotos[j], ePhotos[i]]; };
  if (d.pd) ePhotos.splice(+d.pd, 1); if (d.pl) sw(+d.pl, +d.pl - 1); if (d.pr) sw(+d.pr, +d.pr + 1); drawPhotos();
});
const shrink = file => new Promise((res, rej) => { const img = new Image(); img.onload = () => { const s = Math.min(1, 1280 / Math.max(img.width, img.height)); const c = document.createElement('canvas'); c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src); res(c.toDataURL('image/jpeg', 0.72)); }; img.onerror = rej; img.src = URL.createObjectURL(file); });
$('ePhotoIn').addEventListener('change', async e => { for (const f of e.target.files) { try { ePhotos.push(await shrink(f)); } catch (x) { toast('Gagal baca gambar ' + f.name); } } e.target.value = ''; drawPhotos(); });
function drawNb() {
  $('eNb').innerHTML = eNb.map((n, i) => `<div class="nb"><select data-ni="${i}" data-k="cat">${Object.entries(CATS).map(([k, c]) => `<option value="${k}" ${k === n.cat ? 'selected' : ''}>${c.label}</option>`).join('')}</select><input data-ni="${i}" data-k="name" value="${esc(n.name)}" placeholder="Nama tempat"><input data-ni="${i}" data-k="km" type="number" step="0.1" value="${esc(n.km)}" placeholder="km"><button data-nd="${i}" aria-label="Buang">✕</button></div>`).join('');
}
$('eNb').addEventListener('input', e => { const i = e.target.dataset.ni; if (i == null) return; const k = e.target.dataset.k; eNb[i][k] = k === 'km' ? +e.target.value : e.target.value; });
$('eNb').addEventListener('click', e => { if (e.target.dataset.nd != null) { eNb.splice(+e.target.dataset.nd, 1); drawNb(); } });
$('eNbAdd').onclick = () => { eNb.push({ cat: 'lrt', name: '', km: 1 }); drawNb(); };
$('eSave').onclick = () => {
  const o = {}; EF.forEach(f => o[f] = $('e_' + f).value.trim());
  ['rent', 'sqft', 'beds', 'baths'].forEach(f => o[f] = +o[f] || 0); ['lat', 'lng'].forEach(f => o[f] = o[f] === '' ? null : +o[f]);
  if (!o.title) { toast('Sila isi tajuk'); return; }
  o.features = $('e_features').value.split('\n').map(s => s.trim()).filter(Boolean);
  o.photos = ePhotos; o.nearby = eNb.filter(n => n.name).map(n => Object.assign(n, { km: +n.km || 0 })); o.sample = $('e_sample').checked;
  let id = editing;
  if (!id) { id = (slug(o.area || o.title).toLowerCase() + '-' + o.rent) || 'rumah'; let n = 1, b = id; while (S.listings.some(l => l.id === id)) id = b + '-' + (++n); S.listings.unshift(Object.assign({ id }, o)); }
  else Object.assign(S.listings.find(l => l.id === id), o);
  const p = {}; OF.forEach(f => p[f] = $('o_' + f).value.trim()); PRIV[id] = p;
  saveS().then(() => toast('Disimpan')); saveP(); renderList(); $('eDlg').close();
};
/* Geokod & kemudahan berdekatan (OpenStreetMap – percuma) */
$('eGeo').onclick = async () => {
  const q = [$('o_address').value || $('e_area').value, $('e_city').value, $('e_state').value, 'Malaysia'].filter(Boolean).join(', ');
  $('eNearMsg').textContent = 'Mencari…';
  try { const r = await (await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=my&q=' + encodeURIComponent(q))).json(); if (!r[0]) throw 0; $('e_lat').value = (+r[0].lat).toFixed(5); $('e_lng').value = (+r[0].lon).toFixed(5); $('eNearMsg').textContent = 'Jumpa: ' + r[0].display_name.slice(0, 80); }
  catch (e) { $('eNearMsg').textContent = 'Tidak jumpa. Masukkan koordinat manual dari Google Maps.'; }
};
$('eNear').onclick = async () => {
  const lat = +$('e_lat').value, lng = +$('e_lng').value; if (!lat || !lng) { toast('Isi latitud & longitud dahulu'); return; }
  $('eNearMsg').textContent = 'Mencari kemudahan dalam 5 km…';
  const a = `(around:5000,${lat},${lng})`;
  const ql = `[out:json][timeout:25];(node["railway"="station"]${a};node["amenity"="school"]${a};way["amenity"="school"]${a};node["shop"="mall"]${a};way["shop"="mall"]${a};node["highway"="motorway_junction"]${a};node["amenity"="hospital"]${a};way["amenity"="hospital"]${a};node["amenity"="place_of_worship"]["religion"="muslim"]${a};way["amenity"="place_of_worship"]["religion"="muslim"]${a};);out center 300;`;
  try {
    const r = await (await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: 'data=' + encodeURIComponent(ql) })).json();
    const best = {};
    r.elements.forEach(el => {
      const t = el.tags || {}, y = el.lat ?? el.center?.lat, x = el.lon ?? el.center?.lon; if (!y) return;
      const name = t.name || t['name:ms'] || t['name:en']; if (!name) return;
      let cat = t.amenity === 'school' ? 'school' : t.shop === 'mall' ? 'mall' : t.highway === 'motorway_junction' ? 'highway' : t.amenity === 'hospital' ? 'hospital' : t.amenity === 'place_of_worship' ? 'mosque' : null;
      if (t.railway === 'station') { const n = (name + ' ' + (t.network || '') + ' ' + (t.operator || '')).toLowerCase(); cat = /mrt/.test(n) ? 'mrt' : /ktm|komuter/.test(n) ? 'ktm' : /monorel|monorail/.test(n) ? 'monorail' : 'lrt'; }
      if (!cat) return;
      const d = +km(lat, lng, y, x).toFixed(1); (best[cat] ||= []).push({ cat, name: t.highway === 'motorway_junction' ? 'Susur keluar ' + name : name, km: d, lat: y, lng: x });
    });
    const add = Object.values(best).flatMap(arr => arr.sort((p, q) => p.km - q.km).slice(0, 2));
    const have = new Set(eNb.map(n => n.name.toLowerCase())); add.forEach(n => { if (!have.has(n.name.toLowerCase())) eNb.push(n); });
    eNb.sort((p, q) => p.km - q.km); drawNb(); $('eNearMsg').textContent = add.length ? `${add.length} tempat ditambah – semak & buang yang tidak berkaitan.` : 'Tiada data dijumpai.';
  } catch (e) { $('eNearMsg').textContent = 'Gagal hubungi pelayan peta. Cuba lagi atau isi manual.'; }
};

/* ---------------- Iklan ---------------- */
const AD = ['ad_title', 'ad_loc', 'ad_rent', 'ad_furn', 'ad_sqft', 'ad_beds', 'ad_baths', 'ad_from', 'ad_feat', 'ad_sec', 'ad_adv', 'ad_util', 'ad_iw'];
let seed = 0, tagsTouched = false;
function fillAd(id) {
  const l = S.listings.find(x => x.id === id); if (!l) return;
  $('ad_title').value = l.title; $('ad_loc').value = (l.title.toLowerCase().includes((l.area || '').toLowerCase()) ? [l.city, l.state] : [l.area, l.city, l.state]).filter(Boolean).join(', '); $('ad_rent').value = l.rent; $('ad_furn').value = l.furnish;
  $('ad_sqft').value = l.sqft; $('ad_beds').value = l.beds; $('ad_baths').value = l.baths; $('ad_from').value = l.availableFrom || '';
  const rail = (l.nearby || []).filter(n => ['lrt', 'mrt', 'ktm', 'monorail'].includes(n.cat) && n.km <= 3).sort((a, b) => a.km - b.km)[0];
  $('ad_feat').value = [...(l.features || []), rail ? `${rail.km} km ke ${rail.name}` : ''].filter(Boolean).join('\n');
  tagsTouched = false; genAd(true);
}
$('adL').addEventListener('change', e => fillAd(e.target.value));
function adData() {
  const v = id => $(id).value.trim(); const dcfg = { securityMonths: +v('ad_sec'), advanceMonths: +v('ad_adv'), utilityRate: +v('ad_util'), indahWater: +v('ad_iw') };
  const l = S.listings.find(x => x.id === $('adL').value);
  return { title: v('ad_title'), loc: v('ad_loc'), rent: +v('ad_rent') || 0, furn: v('ad_furn'), sqft: v('ad_sqft'), beds: v('ad_beds'), baths: v('ad_baths'), from: v('ad_from'), feats: v('ad_feat').split('\n').map(s => s.trim()).filter(Boolean), dep: deposit(+v('ad_rent'), dcfg), l };
}
function hashtags(d) {
  const parts = d.loc.split(',').map(s => s.trim()).filter(Boolean), state = parts[parts.length - 1] || 'Selangor', city = parts.length > 1 ? parts[parts.length - 2] : '';
  const T = s => slug(s.replace(/\b\w/g, c => c.toUpperCase()));
  const type = (d.l && d.l.type) || d.title.split(' ').slice(0, 2).join(' ');
  const pool = [`#RumahSewa${T(state)}`, city && `#RumahSewa${T(city)}`, `#RumahSewa${d.beds}Bilik`, `#Sewa${T(parts[0] || d.title)}`, city && `#${T(city)}`,
    d.rent && d.rent <= 1000 ? '#RumahSewaMurah' : '#RumahSewaSelesa', d.rent ? `#RumahSewaBawah${Math.ceil(d.rent / 500) * 500 >= 1000 ? (Math.ceil(d.rent / 500) * 500 / 1000) + 'K' : Math.ceil(d.rent / 500) * 500}` : '',
    /fully/i.test(d.furn) ? '#FullyFurnished' : /partial/i.test(d.furn) ? '#PartiallyFurnished' : '#RumahKosong', `#${T(type)}ForRent`, '#HouseForRent', '#RumahUntukDisewa', `#${T(state)}`,
    d.feats.some(f => /lrt|mrt|ktm/i.test(f)) ? '#DekatLRT' : '', '#SewaRumah'].filter(Boolean);
  const must = pool.slice(0, 3), rest = pool.slice(3).sort(() => Math.random() - .5).slice(0, 4);
  return [...new Set([...must, ...rest])].join(' ');
}
function genAd(newTags) {
  const d = adData(), A = S.agent, r = rm(d.rent), mon = d.from ? monthName(d.from).toUpperCase() : 'SEGERA', F = d.furn.toUpperCase();
  const full = `${d.title}${d.loc ? ', ' + d.loc : ''}`;
  if (newTags || !tagsTouched) $('adTags').value = hashtags(d);
  const head = pick([`🏠 RUMAH UNTUK DISEWA – ${full}`, `🏡 UNIT UNTUK DISEWA – ${full}`, `📢 RUMAH SEWA KOSONG – ${full}`, `🏠 FOR RENT – ${full}`, `🔑 SEWA RUMAH – ${full}`]);
  const price = pick([`💰 SEWA HANYA ${r}/ BULAN!`, `💰 ${r} SEBULAN SAHAJA!`, `💸 SEWA ${r}/BULAN – HARGA BERPATUTAN!`, `💰 SEWA SERENDAH ${r} SEBULAN!`]);
  const furn = pick([`🔥 ${F}\n– BOLEH MASUK ${mon}!`, `✅ ${F} | 📅 BOLEH MASUK ${mon}`, `🔥 ${F} – READY MASUK ${mon}!`, `🗓️ BOLEH MASUK ${mon} – ${F}`]);
  const unit = d.title.match(/apartment|kondo|condo|flat/i) ? 'unit' : 'unit rumah';
  const intro = pick([`Saya mempunyai 1 ${unit} untuk disewakan di ${full}.`, `Ada 1 ${unit} kosong untuk disewakan di ${full}.`, `Sedang cari rumah sewa${d.loc ? ' sekitar ' + d.loc.split(',')[0] : ''}? Saya ada 1 ${unit} di ${full} yang sedia untuk didiami.`, `Satu ${unit} di ${full} kini dibuka untuk sewaan.`]);
  const h1 = pick(['✨ BUTIRAN UNIT:', '📋 MAKLUMAT RUMAH:', '🏘️ SPESIFIKASI UNIT:']);
  const h2 = pick(['🎓 SESUAI UNTUK:', '👨‍👩‍👧 SESUAI UNTUK:', '✅ SESUAI UNTUK:']);
  const cta = pick(['📲 BERMINAT? HUBUNGI', '📲 NAK VIEWING? HUBUNGI', '📞 SILA HUBUNGI', '📲 MINAT? TERUS HUBUNGI']);
  const close = pick(['Siapa cepat, dia dapat! Viewing boleh diaturkan.', 'Unit terhad – viewing boleh diatur, WhatsApp sekarang!', 'Jangan lepaskan peluang! Viewing boleh diaturkan ikut masa anda.', 'First come, first served. Hubungi segera untuk viewing!']);
  const det = [d.sqft && `• Keluasan: ${d.sqft} sqft`, d.beds && `• ${d.beds} Bilik Tidur`, d.baths && `• ${d.baths} Bilik Air`, ...d.feats.map(f => '• ' + f)].filter(Boolean);
  const dp = d.dep, depLines = [`• ${dp.cfg.securityMonths} Bulan Deposit Keselamatan: ${rm(dp.security)}`, `• ${dp.cfg.advanceMonths} Bulan Advance Rental: ${rm(dp.advance)}`, dp.utility ? `• Utility: ${rm(dp.utility)}` : '', dp.iw ? `• Indah Water: ${rm(dp.iw)}` : ''].filter(Boolean);
  const waShort = `http://wasap.my/${waNum(A.whatsapp)}/${slug(d.title)}${slug(r)}`;
  const txt = [head, '', price, '', furn, '', A.greeting, '', intro, '', '', h1, '', ...det, '', h2, '', ...(A.suitable || []).map(s => '• ' + s), '', '💵 KADAR SEWA:', `${r}/ BULAN`, '', '🔑 DEPOSIT MASUK:', '', ...depLines, '', `JUMLAH: ${rm(dp.total)}`, '', cta, '', A.name, `📞 Call / WhatsApp: ${A.phone}`, '', '👉 WhatsApp Direct:', waShort, '', `📍 Lokasi: ${full}`, '', close, '', $('adTags').value].join('\n');
  $('adOut').value = txt; $('adVar').textContent = `Variasi #${++seed}`;
  $('adWa').href = 'https://wa.me/?text=' + encodeURIComponent(txt);
}
AD.forEach(id => $(id).addEventListener('input', () => genAd(false)));
$('adTags').addEventListener('input', () => { tagsTouched = true; });
$('adNew').onclick = () => genAd(!tagsTouched);
$('adCopy').onclick = () => copy($('adOut').value);
$('adOut').addEventListener('input', () => { $('adWa').href = 'https://wa.me/?text=' + encodeURIComponent($('adOut').value); });
$('adSched').onclick = () => { addQ($('adL').value, $('adOut').value, nextSlot()); showTab('fb'); };

/* ---------------- Jadual FB ---------------- */
function slotOn(dateStr) { const d = parseD(dateStr); d.setHours(17, 30 + Math.floor(Math.random() * 60), 0, 0); return d; }
function nextSlot(from) {
  const taken = new Set(QUEUE.filter(q => !q.done).map(q => q.at.slice(0, 10)));
  let d = parseD(from || today()); const now = new Date();
  if (!from && (now.getHours() > 18 || (now.getHours() === 18 && now.getMinutes() >= 25))) d.setDate(d.getDate() + 1);
  while (taken.has(isoD(d))) d.setDate(d.getDate() + 1);
  const s = slotOn(isoD(d)); if (s < now) s.setTime(now.getTime() + 2 * 60000); return s;
}
const fmtAt = d => `${dateMY(isoD(d))}, ${String(d.getHours() % 12 || 12)}:${String(d.getMinutes()).padStart(2, '0')} ${d.getHours() < 12 ? 'pagi' : 'petang'}`;
const toLocalISO = d => isoD(d) + 'T' + String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
function addQ(lid, text, at) { QUEUE.push({ id: Date.now() + '' + Math.random().toString(36).slice(2, 6), lid, text, at: toLocalISO(at), done: false, notified: false }); QUEUE.sort((a, b) => a.at.localeCompare(b.at)); saveQ(); renderQ(); toast('Dijadualkan: ' + fmtAt(at)); }
function renderQ() {
  $('fbList').innerHTML = QUEUE.length ? QUEUE.map(q => { const l = S.listings.find(x => x.id === q.lid); const d = new Date(q.at); return `<div class="q ${q.done ? 'done' : ''}"><div><b>${esc(fmtAt(d))}</b> · ${esc(l ? l.title : 'Iklan manual')} ${q.done ? '· <span class="muted">Sudah dipost</span>' : d < new Date() ? '· <b style="color:var(--bk)">Belum dipost</b>' : ''}<pre>${esc(q.text)}</pre></div>
    <div style="display:grid;gap:6px;align-content:start"><button class="pri" data-qpost="${q.id}">Post sekarang</button><button data-qre="${q.id}">Tukar masa</button><button data-qdone="${q.id}">${q.done ? 'Buat semula' : 'Tanda siap'}</button><button data-qdel="${q.id}">Buang</button></div></div>`; }).join('') : '<div class="empty">Tiada posting dijadualkan. Jana iklan dahulu, kemudian klik “Jadualkan ke FB”.</div>';
}
function postNow(q) {
  const l = S.listings.find(x => x.id === q.lid);
  $('dueBody').innerHTML = `<ol><li>Klik <b>Salin ayat</b>.</li><li>Klik <b>Buka Marketplace</b> → pilih “Home for Sale or Rent”.</li><li>Muat naik gambar &amp; tampal ayat dalam Description.</li></ol>
    <div class="row"><button class="pri" id="dCopy">Salin ayat</button><a class="btn sun" href="https://www.facebook.com/marketplace/create/rental" target="_blank" rel="noopener">Buka Marketplace</a>${l && l.photos && l.photos.length ? `<button id="dPh">Muat turun ${l.photos.length} gambar</button>` : ''}<button id="dDone">Tanda siap</button></div>
    <textarea class="out" style="min-height:240px;margin-top:12px" readonly>${esc(q.text)}</textarea>`;
  $('dCopy').onclick = () => copy(q.text);
  if ($('dPh')) $('dPh').onclick = () => l.photos.forEach((p, i) => { const a = document.createElement('a'); a.href = p; a.download = `${l.id}-${i + 1}.jpg`; a.click(); });
  $('dDone').onclick = () => { q.done = true; saveQ(); renderQ(); $('dueDlg').close(); };
  if (!$('dueDlg').open) $('dueDlg').showModal();
}
$('dueClose').onclick = () => $('dueDlg').close();
$('fbList').addEventListener('click', e => {
  const d = e.target.dataset, f = k => QUEUE.find(q => q.id === d[k]);
  if (d.qpost) postNow(f('qpost'));
  if (d.qdone) { const q = f('qdone'); q.done = !q.done; saveQ(); renderQ(); }
  if (d.qdel) { QUEUE = QUEUE.filter(q => q.id !== d.qdel); saveQ(); renderQ(); }
  if (d.qre) { const q = f('qre'); const v = prompt('Tarikh & masa baharu (YYYY-MM-DD HH:MM)', q.at.replace('T', ' ')); if (v && /^\d{4}-\d\d-\d\d \d\d:\d\d$/.test(v.trim())) { q.at = v.trim().replace(' ', 'T'); q.notified = false; saveQ(); renderQ(); } }
});
$('fbStart').value = today();
$('fbAll').onclick = () => {
  const av = S.listings.filter(l => l.status === 'Available'); if (!av.length) { toast('Tiada rumah Available'); return; }
  let d = parseD($('fbStart').value || today()); const skip = new Set(QUEUE.filter(q => !q.done).map(q => q.lid));
  av.filter(l => !skip.has(l.id)).forEach(l => { $('adL').value = l.id; fillAd(l.id); const at = nextSlot(isoD(d)); addQ(l.id, $('adOut').value, at); d = new Date(at); d.setDate(d.getDate() + 1); });
};
$('fbIcs').onclick = () => {
  const p = QUEUE.filter(q => !q.done); if (!p.length) { toast('Tiada posting tertunda'); return; }
  const z = s => s.replace(/[-:]/g, '') + '00', E = s => s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/[,;]/g, m => '\\' + m);
  const fold = s => s.match(/.{1,70}/g).join('\r\n ');
  const ev = p.map(q => { const l = S.listings.find(x => x.id === q.lid); const end = new Date(new Date(q.at).getTime() + 15 * 60000); return ['BEGIN:VEVENT', `UID:${q.id}@rumahsewa`, `DTSTAMP:${z(toLocalISO(new Date()))}`, `DTSTART;TZID=Asia/Kuala_Lumpur:${z(q.at)}`, `DTEND;TZID=Asia/Kuala_Lumpur:${z(toLocalISO(end))}`, fold(`SUMMARY:${E('Post FB Marketplace: ' + (l ? l.title : 'Rumah sewa'))}`), fold(`DESCRIPTION:${E(q.text)}`), 'URL:https://www.facebook.com/marketplace/create/rental', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Masa posting FB Marketplace', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT'].join('\r\n'); });
  download('jadual-posting-fb.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//RumahSewa//Jadual//MS', 'BEGIN:VTIMEZONE', 'TZID:Asia/Kuala_Lumpur', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0800', 'TZOFFSETTO:+0800', 'END:STANDARD', 'END:VTIMEZONE', ...ev, 'END:VCALENDAR'].join('\r\n'), 'text/calendar');
};
$('fbNotif').onclick = async () => { if (!('Notification' in window)) { toast('Pelayar ini tidak sokong notifikasi'); return; } const r = await Notification.requestPermission(); toast(r === 'granted' ? 'Notifikasi aktif' : 'Notifikasi tidak dibenarkan'); };
setInterval(() => {
  const now = new Date();
  QUEUE.filter(q => !q.done && !q.notified && new Date(q.at) <= now).forEach(q => {
    q.notified = true; saveQ();
    try { if (Notification.permission === 'granted') new Notification('Masa posting FB Marketplace', { body: q.text.split('\n')[0] }); } catch (e) {}
    postNow(q); renderQ();
  });
}, 20000);

/* ---------------- Perjanjian ---------------- */
$('agCss').textContent = Agreement.CSS;
const AG = ['ownerName', 'ownerIC', 'address', 'tenantName', 'tenantIC', 'tenantPhone', 'tenantJob', 'tenantAddr', 'tenantWork', 'start', 'months', 'rent', 'payDay', 'payMethod', 'bankName', 'bankAcc', 'bankHolder', 'secMonths', 'advMonths', 'utility', 'iw', 'repair', 'feeBy'];
const IC = {};
const agData = () => { const a = {}; AG.forEach(f => a[f] = $('g_' + f).value.trim()); return Object.assign(a, IC); };
function renderAg() {
  const a = agData(); $('agPrint').innerHTML = Agreement.render(a);
  const c = Agreement.calc(a), end = endDate(a.start, a.months);
  $('agEnd').textContent = end ? `Tempoh: ${tempohText(a.months)} · ${dateMY(a.start)} – ${dateMY(end)}` : 'Pilih tarikh mula untuk kira tarikh tamat.';
  $('agDep').innerHTML = `<div><span>Sewa pertama (advance)</span><b>${rm(c.advance)}</b></div><div><span>Deposit ${esc(a.secMonths)} bulan</span><b>${rm(c.security)}</b></div><div><span>Deposit utiliti</span><b>${rm(c.utility)}</b></div>${c.iw ? `<div><span>Indah Water</span><b>${rm(c.iw)}</b></div>` : ''}<div><span>Jumlah perlu dibayar</span><span>${rm(c.total)}</span></div>`;
  fitPv(); IDB.set('agDraft', a.ownerName || a.tenantName ? Object.fromEntries(AG.map(f => [f, a[f]])) : null);
}
const fitPv = () => { const w = $('pv').clientWidth - 28, s = Math.min(1, w / 794); $('agPrint').style.transform = `scale(${s})`; $('agPrint').style.width = '794px'; $('agPrint').style.height = ($('agPrint').scrollHeight * s) + 'px'; };
const fitObs = new ResizeObserver(() => { if ($('p-agree').classList.contains('on')) fitPv(); }); fitObs.observe($('pv'));
AG.forEach(f => $('g_' + f).addEventListener('input', renderAg));
function fillAg(id) {
  const l = S.listings.find(x => x.id === id); if (!l) return; const p = PRIV[id] || {};
  $('g_rent').value = l.rent; $('g_address').value = p.address || `${l.area}, ${l.city}, ${l.state}`.toUpperCase();
  ['ownerName', 'ownerIC', 'bankName', 'bankAcc', 'bankHolder'].forEach(f => $('g_' + f).value = p[f] || '');
  if (p.payDay) $('g_payDay').value = p.payDay;
  if (!$('g_start').value && l.availableFrom) $('g_start').value = l.availableFrom;
  const dp = deposit(l.rent, S.deposit); $('g_secMonths').value = dp.cfg.securityMonths; $('g_advMonths').value = dp.cfg.advanceMonths; $('g_utility').value = dp.utility; $('g_iw').value = dp.iw;
  renderAg();
}
$('agL').addEventListener('change', e => fillAg(e.target.value));
$('agParse').onclick = () => {
  const t = $('agPaste').value, get = k => { const m = t.match(new RegExp('^\\s*\\*?' + k + '\\*?\\s*:\\s*(.+)$', 'im')); return m ? m[1].trim() : ''; };
  const map = { tenantName: 'Nama', tenantIC: 'No\\.? IC', tenantPhone: 'No\\.? Tel', tenantAddr: 'Alamat Tetap', tenantJob: 'Pekerjaan', tenantWork: 'Alamat Kerja', start: 'Tarikh Masuk', months: 'Tempoh \\(bulan\\)' };
  let n = 0; Object.entries(map).forEach(([f, k]) => { const v = get(k); if (v) { $('g_' + f).value = v; n++; } });
  const id = get('ID'); if (id && S.listings.some(l => l.id === id)) { $('agL').value = id; fillAg(id); }
  renderAg(); toast(n ? `${n} maklumat diisi` : 'Format mesej tidak dikenali');
};
document.querySelectorAll('[data-ic]').forEach(inp => inp.addEventListener('change', async () => {
  const f = inp.files[0]; if (!f) return; IC[inp.dataset.ic] = await shrink(f);
  inp.parentElement.querySelector('img')?.remove(); inp.insertAdjacentHTML('afterend', `<img src="${IC[inp.dataset.ic]}" alt="">`); renderAg();
}));
$('agPrintBtn').onclick = () => { let r = $('printRoot'); if (!r) { r = document.createElement('div'); r.id = 'printRoot'; document.body.append(r); } r.innerHTML = Agreement.render(agData()); window.print(); };
$('agSave').onclick = () => { const id = $('agL').value; if (!id) { toast('Pilih rumah dahulu'); return; } PRIV[id] = Object.assign(PRIV[id] || {}, { ownerName: $('g_ownerName').value, ownerIC: $('g_ownerIC').value, address: $('g_address').value, bankName: $('g_bankName').value, bankAcc: $('g_bankAcc').value, bankHolder: $('g_bankHolder').value, payDay: $('g_payDay').value }); saveP(); toast('Maklumat owner disimpan'); };
$('agBook').onclick = () => { const l = S.listings.find(x => x.id === $('agL').value); if (!l) { toast('Pilih rumah dahulu'); return; } l.status = 'Booked'; saveS(); renderList(); $('agL').value = l.id; toast(l.title + ' → Booked'); };
$('agClear').onclick = () => { if (!confirm('Kosongkan borang perjanjian?')) return; ['tenantName', 'tenantIC', 'tenantPhone', 'tenantJob', 'tenantAddr', 'tenantWork', 'start'].forEach(f => $('g_' + f).value = ''); Object.keys(IC).forEach(k => delete IC[k]); document.querySelectorAll('.ics-in img').forEach(i => i.remove()); document.querySelectorAll('[data-ic]').forEach(i => i.value = ''); renderAg(); };

/* ---------------- Tetapan ---------------- */
const SA = ['name', 'agency', 'phone', 'whatsapp', 'greeting', 'areaServed'], SD = ['securityMonths', 'advanceMonths', 'utilityRate', 'indahWater'];
function fillSet() {
  SA.forEach(f => $('s_' + f).value = S.agent[f] || ''); $('s_suitable').value = (S.agent.suitable || []).join('\n');
  const d = Object.assign({ securityMonths: 2, advanceMonths: 1, utilityRate: 0.5, indahWater: 0 }, S.deposit); SD.forEach(f => $('s_' + f).value = d[f]);
  ['sec', 'adv', 'util', 'iw'].forEach((k, i) => $('ad_' + k).value = d[SD[i]]);
}
$('sSave').onclick = () => { SA.forEach(f => S.agent[f] = $('s_' + f).value.trim()); S.agent.whatsapp = waNum(S.agent.whatsapp); S.agent.suitable = $('s_suitable').value.split('\n').map(s => s.trim()).filter(Boolean); S.deposit = {}; SD.forEach(f => S.deposit[f] = +$('s_' + f).value || 0); saveS(); fillSet(); genAd(false); toast('Tetapan disimpan'); };
const dataJs = () => `/* Dijana oleh Panel Ejen pada ${new Date().toLocaleString('ms-MY')}. Gantikan js/data.js dengan fail ini. */\nwindow.SITE_DATA = ${JSON.stringify({ agent: S.agent, deposit: S.deposit, listings: S.listings }, null, 1)};\n`;
$('exp').onclick = () => download('data.js', dataJs(), 'text/javascript');
$('expCopy').onclick = () => copy(dataJs());
$('bak').onclick = () => download(`backup-rumahsewa-${today()}.json`, JSON.stringify({ site: S, private: PRIV, queue: QUEUE }), 'application/json');
$('imp').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return; const t = await f.text();
  try { let o; if (/SITE_DATA\s*=/.test(t)) o = { site: JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)) }; else o = JSON.parse(t);
    if (!o.site || !o.site.listings) throw 0; S = o.site; if (o.private) PRIV = o.private; if (o.queue) QUEUE = o.queue; await saveS(); saveP(); saveQ(); renderList(); fillSet(); toast('Data dipulihkan');
  } catch (x) { toast('Fail tidak sah'); }
  e.target.value = '';
});
$('setPin').onclick = async () => { const p = $('newPin').value; if (p.length < 4) { toast('PIN mesti 4 digit ke atas'); return; } localStorage.setItem('rs-pin', await hash(p)); $('newPin').value = ''; toast('PIN ditukar'); };
$('reset').onclick = async () => { if (!confirm('Buang semua perubahan yang belum diterbitkan dan ambil data terkini dari laman?')) return; await pullLive(true); };
$('logout').onclick = () => { sessionStorage.removeItem('rs-in'); localStorage.removeItem('rs-admin'); location.reload(); };

/* ---------------- Terbit terus ke GitHub ---------------- */
const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
const ghCfg = () => { const d = location.hostname.endsWith('.github.io') ? { owner: location.hostname.split('.')[0], repo: location.pathname.split('/')[1] || '' } : {}; return Object.assign({ owner: d.owner || '', repo: d.repo || 'rumahsewa', branch: 'main', token: '' }, LS('rs-gh') || {}); };
const pubJson = () => JSON.stringify({ agent: S.agent, deposit: S.deposit, listings: S.listings }, null, 1);
const fnv = str => { let h = 0x811c9dc5; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16) + ':' + str.length; };
const b64 = str => { const u = new TextEncoder().encode(str); let bin = ''; for (let i = 0; i < u.length; i += 0x8000) bin += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return btoa(bin); };
const sha8 = async str => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str)))].slice(0, 5).map(x => x.toString(16).padStart(2, '0')).join('');
async function gh(path, opt = {}) {
  const c = ghCfg(); if (!c.token || !c.owner || !c.repo) throw new Error('GitHub belum disambung. Buka Tetapan & terbit → Sambung GitHub.');
  let r; try { r = await fetch(`https://api.github.com/repos/${encodeURIComponent(c.owner)}/${encodeURIComponent(c.repo)}${path ? '/' + path : ''}` + ((opt.method || 'GET') === 'GET' ? (path.includes('?') ? '&' : '?') + 't=' + Date.now() : ''), Object.assign({}, opt, { headers: Object.assign({ Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github+json' }, opt.headers || {}) })); } catch (e) { throw new Error('Tidak dapat hubungi GitHub (' + e.message + '). Semak internet, matikan ad-blocker / extension privasi untuk laman ini, kemudian cuba lagi.'); }
  if (r.status === 401) throw new Error('Token GitHub tidak sah atau telah tamat tempoh. Buat token baharu.');
  return r;
}
const remoteSha = async () => { const c = ghCfg(); const r = await gh(`contents/js/data.js?ref=${encodeURIComponent(c.branch)}`); if (r.status === 404) return null; if (!r.ok) throw new Error('Gagal baca data dari GitHub (' + r.status + ').'); return (await r.json()).sha; };
const parseData = t => JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1));
function updPub() {
  const c = ghCfg(), st = LS('rs-pub') || {}, dirty = !st.hash || st.hash !== fnv(pubJson());
  const [cls, txt] = !c.token ? ['off', 'GitHub belum disambung pada peranti ini – sambung di Tetapan & terbit untuk terbit dengan satu butang.'] : dirty ? ['warn', 'Ada perubahan belum diterbitkan.'] : ['ok', 'Semua perubahan sudah diterbitkan.'];
  ['pubStatus', 'pubStatus2'].forEach(id => { const e = $(id); if (e) { e.className = 'pubst small ' + cls; e.textContent = txt; } });
  return dirty;
}
window.updPub = updPub;
let busy = false;
async function publish() {
  if (busy) return; const c = ghCfg();
  if (!c.token) { showTab('set'); $('ghBox').open = true; toast('Sambung GitHub dahulu (sekali sahaja)'); return; }
  busy = true; const msg = t => { $('pubMsg').textContent = t; toast(t); };
  ['pubNow', 'pubNow2'].forEach(id => $(id).disabled = true);
  try {
    msg('Menyemak laman…');
    const st = LS('rs-pub') || {}, sha = await remoteSha();
    if (sha && st.sha !== sha && !confirm(st.sha ? 'Laman telah dikemas kini dari peranti lain sejak anda terbit kali terakhir. Terbitkan juga dan GANTIKAN perubahan itu?\n\nPilih Cancel, kemudian "Ambil data terkini dari laman" untuk dapatkan perubahan itu dahulu.' : 'Ini kali pertama terbit dari peranti ini. Data di peranti ini akan MENGGANTIKAN data di laman.\n\nJika anda belum "Ambil data terkini dari laman", pilih Cancel dahulu.')) { msg('Dibatalkan.'); return; }
    const up = LS('rs-imgs') || {}, out = JSON.parse(JSON.stringify({ agent: S.agent, deposit: S.deposit, listings: S.listings }));
    let n = 0;
    for (const l of out.listings) for (let i = 0; i < (l.photos || []).length; i++) {
      const p = l.photos[i]; if (!/^data:image\//.test(p)) continue;
      const data = p.slice(p.indexOf(',') + 1), key = await sha8(data);
      if (!up[key]) {
        msg(`Memuat naik gambar ${++n}…`);
        const path = `images/${l.id}-${key}.${/^data:image\/png/.test(p) ? 'png' : 'jpg'}`;
        const r = await gh(`contents/${path}`, { method: 'PUT', body: JSON.stringify({ message: `Tambah gambar ${l.title}`, content: data, branch: c.branch }) });
        if (!r.ok && r.status !== 422) throw new Error('Gagal muat naik gambar (' + r.status + ').');
        up[key] = path; LS('rs-imgs', up);
      }
      l.photos[i] = up[key];
    }
    msg('Menerbitkan senarai…');
    const js = `/* Dijana oleh Panel Ejen pada ${new Date().toLocaleString('ms-MY')}. */\nwindow.SITE_DATA = ${JSON.stringify(out, null, 1)};\n`;
    const body = { message: 'Kemas kini senarai rumah (Panel Ejen)', content: b64(js), branch: c.branch }; if (sha) body.sha = sha;
    const r = await gh('contents/js/data.js', { method: 'PUT', body: JSON.stringify(body) });
    if (r.status === 409 || r.status === 422) throw new Error('Laman baru sahaja dikemas kini dari tempat lain. Cuba tekan Terbitkan sekali lagi.');
    if (r.status === 403 || r.status === 404) throw new Error('Token tiada kebenaran menulis. Pastikan Contents = Read and write untuk repo ini.');
    if (!r.ok) throw new Error('Gagal terbit (' + r.status + ').');
    LS('rs-pub', { sha: (await r.json()).content.sha, hash: fnv(pubJson()), at: Date.now() });
    renderList(); msg('Diterbitkan! Laman web akan dikemas kini dalam 1–2 minit.');
  } catch (e) { msg(e.message || 'Gagal terbit. Semak sambungan internet.'); }
  finally { busy = false; ['pubNow', 'pubNow2'].forEach(id => $(id).disabled = false); updPub(); }
}
async function pullLive(loud) {
  try {
    let text, sha = null;
    if (ghCfg().token) { const c = ghCfg(); const r = await gh(`contents/js/data.js?ref=${encodeURIComponent(c.branch)}`, { headers: { Accept: 'application/vnd.github.raw+json' } }); if (!r.ok) throw new Error('Gagal ambil data dari GitHub (' + r.status + ').'); text = await r.text(); sha = await remoteSha(); }
    else { const r = await fetch('js/data.js?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('Gagal ambil data dari laman.'); text = await r.text(); }
    const o = parseData(text); if (!o.listings) throw new Error('Data laman tidak sah.');
    S = { agent: o.agent || {}, deposit: o.deposit || {}, listings: o.listings };
    await IDB.set('site', S); LS('rs-pub', { sha, hash: fnv(pubJson()), at: Date.now() });
    renderList(); fillSet(); updPub(); if (loud) toast('Data terkini dimuatkan dari laman');
    return true;
  } catch (e) { if (loud) toast(e.message); return false; }
}
['pubNow', 'pubNow2'].forEach(id => $(id).onclick = publish);
$('pubPull').onclick = async () => { if (updPub() && LS('rs-pub') && !confirm('Ada perubahan di peranti ini yang belum diterbitkan. Buang perubahan itu dan ambil data terkini?')) return; await pullLive(true); };
function fillGh() { const c = ghCfg(); ['owner', 'repo', 'branch'].forEach(f => $('gh_' + f).value = c[f]); $('gh_token').value = c.token ? '••••••••' + c.token.slice(-4) : ''; }
$('ghSave').onclick = async () => {
  const old = ghCfg(), tok = $('gh_token').value.trim();
  const c = { owner: $('gh_owner').value.trim(), repo: $('gh_repo').value.trim(), branch: $('gh_branch').value.trim() || 'main', token: tok.startsWith('••') ? old.token : tok };
  if (!c.owner || !c.repo || !c.token) { $('ghMsg').textContent = 'Isi pemilik repo, nama repo dan token.'; return; }
  LS('rs-gh', c); $('ghMsg').textContent = 'Menguji…';
  try { const r = await gh(''); if (!r.ok) throw new Error(r.status === 404 ? 'Repo tidak dijumpai, atau token tidak diberi akses kepada repo ini.' : 'Ralat ' + r.status); const j = await r.json();
    if (!(j.permissions && j.permissions.push)) throw new Error('Token boleh baca tetapi tidak boleh tulis. Tetapkan Contents = Read and write.');
    $('ghMsg').textContent = '✓ Bersambung ke ' + j.full_name + '. Anda boleh tekan Terbitkan sekarang.'; fillGh(); updPub();
  } catch (e) { $('ghMsg').textContent = '✗ ' + e.message; }
};
$('ghDel').onclick = () => { const c = ghCfg(); c.token = ''; LS('rs-gh', c); fillGh(); updPub(); $('ghMsg').textContent = 'Token dipadam dari peranti ini.'; };
async function autoSync() {
  if (!ghCfg().token) return;
  try { const st = LS('rs-pub') || {}, sha = await remoteSha(); if (!sha || sha === st.sha) return;
    if (st.hash && !updPub()) { if (await pullLive(false)) toast('Data terkini dari laman dimuatkan'); }
    else ['pubStatus', 'pubStatus2'].forEach(id => { const e = $(id); e.className = 'pubst small warn'; e.textContent = 'Laman ada versi lebih baharu dari peranti lain. Tekan "Ambil data terkini dari laman" sebelum mengedit.'; });
  } catch (e) {}
}

/* ---------------- Senarai bandar ---------------- */
$('dlCity').innerHTML = [...new Set(Object.values(RS.PLACES).flat())].sort((a, b) => a.localeCompare(b)).map(c => `<option value="${esc(c)}">`).join('');
$('e_city').addEventListener('change', () => { const c = $('e_city').value.trim().toLowerCase(), hit = Object.keys(RS.PLACES).filter(st => RS.PLACES[st].some(x => x.toLowerCase() === c)); if (hit.length === 1) $('e_state').value = hit[0]; });

/* ---------------- Mula ---------------- */
(async () => {
  S = (await IDB.get('site')) || JSON.parse(JSON.stringify(window.SITE_DATA));
  S.agent ||= {}; S.listings ||= [];
  PRIV = (await IDB.get('private')) || {}; QUEUE = (await IDB.get('queue')) || [];
  const dr = await IDB.get('agDraft'); if (dr) AG.forEach(f => { if (dr[f] != null && dr[f] !== '') $('g_' + f).value = dr[f]; });
  renderList(); fillSet(); fillGh(); updPub(); autoSync();
  const first = S.listings.find(l => l.status === 'Available') || S.listings[0]; if (first) { $('adL').value = first.id; fillAd(first.id); }
  const t = location.hash.slice(1); if (['rumah', 'iklan', 'fb', 'agree', 'set'].includes(t)) showTab(t);
})();
}
