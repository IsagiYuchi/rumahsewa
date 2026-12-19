{
const { esc, rm, deposit, dateMY, CATS, icon, nearestOf, km, telHref, waLink, cover, houseArt, loadSite } = RS;
const $ = id => document.getElementById(id);
const areaName = v => { const [st, c] = String(v).split('|'); return st === '*' ? (c === RS.KL ? 'Kuala Lumpur' : c) : c + (st === RS.KL ? ', Kuala Lumpur' : ', ' + st); };
const ORDER = { Available: 0, Booked: 1, Rented: 2 };
let SITE, L = [], cmp = new Set(), ref = null, map, markers = {};

const toast = t => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); };

function filtered() {
  const q = $('q').value.trim().toLowerCase(), area = $('fArea').value, st = $('fStatus').value, max = +$('fMax').value || 0, beds = +$('fBeds').value || 0, nearRail = $('fNear').checked;
  let r = L.filter(l => (!q || [l.title, l.area, l.city, l.state, l.type].join(' ').toLowerCase().includes(q)) && RS.areaMatch(l, area) && (!st || l.status === st) && (!max || l.rent <= max) && (!beds || l.beds >= beds) && (!nearRail || ((nearestOf(l, 'Rel') || {}).km ?? 99) <= 2));
  const s = $('fSort').value;
  const dist = l => ref ? km(ref.lat, ref.lng, l.lat, l.lng) : 0;
  r.sort((a, b) => s === 'low' ? a.rent - b.rent : s === 'high' ? b.rent - a.rent : s === 'psf' ? a.rent / (a.sqft || 1e9) - b.rent / (b.sqft || 1e9) : s === 'near' && ref ? dist(a) - dist(b) : (ORDER[a.status] - ORDER[b.status]) || a.rent - b.rent);
  return r;
}

const WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 000-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 001.8-1.3 2.3 2.3 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
function card(l) {
  const near = ['Rel', 'Mall', 'Sekolah'].map(g => nearestOf(l, g)).filter(Boolean).slice(0, 2);
  const d = ref && ref.id !== l.id ? ` · ${km(ref.lat, ref.lng, l.lat, l.lng).toFixed(1)} km dari ${esc(ref.area)}` : '';
  return `<article class="card ${esc(l.status)}" data-id="${esc(l.id)}">
    <div class="ph" data-open="${esc(l.id)}">${cover(l)}<span class="badge ${esc(l.status)}">${esc(l.status)}</span>${l.sample ? '<span class="sample">Contoh</span>' : ''}
      <div class="ov"><div class="price">${rm(l.rent)}<small>/bulan</small></div><div class="sp">${esc(l.beds)} bilik · ${esc(l.baths)} bilik air<br>${esc(l.sqft)} sqft</div></div></div>
    <div class="bd">
      <h3>${esc(l.title)}</h3>
      <div class="muted small">${esc(l.area)}, ${esc(l.city)} · ${esc(l.furnish)}${d}</div>
      ${near.length ? `<div class="near" style="margin-top:4px">${near.map(n => `<span>${icon(n.cat)}${esc(n.name)} · ${esc(n.km)} km</span>`).join('')}</div>` : ''}
      <div class="acts"><button class="pri" data-open="${esc(l.id)}">Lihat butiran</button><a class="btn wa" aria-label="WhatsApp tentang ${esc(l.title)}" href="${esc(waLink(SITE.agent.whatsapp, `Salam, saya berminat dengan ${l.title} (${rm(l.rent)}/bulan). Masih available?`))}" target="_blank" rel="noopener">${WA_SVG}</a>
      <label class="cmp"><input type="checkbox" data-cmp="${esc(l.id)}" ${cmp.has(l.id) ? 'checked' : ''}> Banding</label></div>
    </div></article>`;
}

function render() {
  const area = $('fArea').value;
  const r = filtered();
  $('list').innerHTML = r.length ? r.map(card).join('') : `<div class="empty">${area ? `Belum ada rumah disenaraikan di <b>${esc(areaName(area))}</b> buat masa ini.` : 'Tiada rumah yang sepadan.'} Cuba kawasan lain atau <a href="${esc(waLink(SITE.agent.whatsapp, `Salam, saya sedang cari rumah sewa di ${area ? areaName(area) : 'kawasan …'}.`))}" target="_blank" rel="noopener">WhatsApp ejen</a> – mungkin ada unit yang belum disenaraikan.</div>`;
  const avail = r.filter(l => l.status === 'Available').length;
  $('count').textContent = `${r.length} rumah · ${avail} available`;
  const areas = [...new Set(L.filter(l => String(l.city || '').trim()).map(RS.areaKey))].sort((a, b) => a.split('|')[1].localeCompare(b.split('|')[1]));
  const dup = c => areas.filter(k => k.split('|')[1] === c).length > 1;
  $('chips').innerHTML = (ref ? `<button class="chip" aria-pressed="true" id="clrRef">Berdekatan ${esc(ref.area)} ✕</button>` : '') + areas.map(a => { const [st, c] = a.split('|'); return `<button class="chip" data-area="${esc(a)}" aria-pressed="${$('fArea').value === a}">${esc(c)}${dup(c) ? ' ' + (st === RS.KL ? 'KL' : st) : ''} (${L.filter(l => RS.areaKey(l) === a).length})</button>`; }).join('');
  lastR = r; if (view === 'map') updMap(r);
  tray();
}

/* ---------- Peta ---------- */
let view = 'list', lastR = [];
function setView(v) {
  view = v; $('vList').setAttribute('aria-pressed', v === 'list'); $('vMap').setAttribute('aria-pressed', v === 'map');
  $('listView').classList.toggle('hide', v !== 'list'); $('mapView').classList.toggle('hide', v !== 'map');
  if (v === 'map') { if (!map) initMap(); if (map) { map.invalidateSize(); updMap(lastR); } }
}
function initMap() {
  if (!window.L || !window.L.map) { $('map').innerHTML = `<div class="mapnote">Peta tidak dapat dimuatkan di sini. Ia akan dipaparkan apabila laman ini dibuka di pelayar biasa.</div>`; $('map').style.height = 'auto'; return; }
  map = window.L.map('map', { scrollWheelZoom: false }).setView([3.07, 101.6], 10);
  window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(map);
}
function updMap(r) {
  if (!map) return;
  Object.values(markers).forEach(m => m.remove()); markers = {};
  const pts = [];
  r.filter(l => l.lat && l.lng).forEach(l => {
    const m = window.L.marker([l.lat, l.lng], { icon: window.L.divIcon({ className: '', html: `<div class="pin ${esc(l.status)}"></div>`, iconSize: [30, 30], iconAnchor: [15, 30] }) }).addTo(map);
    m.bindPopup(`<b>${esc(l.title)}</b><br>${esc(rm(l.rent))}/bulan · ${esc(l.status)}<br><a href="#${esc(l.id)}">Lihat butiran</a>`);
    markers[l.id] = m; pts.push([l.lat, l.lng]);
  });
  if (pts.length) map.fitBounds(pts, { padding: [40, 40], maxZoom: 14 });
}
let mini;
function showPois(l) {
  if (mini) { mini.remove(); mini = null; }
  const el = $('mini'); if (!el) return;
  if (!window.L || !window.L.map || !l.lat) { el.remove(); return; }
  mini = window.L.map(el, { scrollWheelZoom: false, attributionControl: false }).setView([l.lat, l.lng], 14);
  window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(mini);
  window.L.marker([l.lat, l.lng], { icon: window.L.divIcon({ className: '', html: `<div class="pin ${esc(l.status)}"></div>`, iconSize: [30, 30], iconAnchor: [15, 30] }) }).addTo(mini);
  const pts = [[l.lat, l.lng]];
  (l.nearby || []).filter(n => n.lat && n.lng).forEach(n => { pts.push([n.lat, n.lng]); window.L.marker([n.lat, n.lng], { icon: window.L.divIcon({ className: '', html: `<div class="poi">${icon(n.cat)}</div>`, iconSize: [24, 24] }) }).bindTooltip(`${n.name} · ${n.km} km`).addTo(mini); });
  if (pts.length > 1) mini.fitBounds(pts, { padding: [24, 24], maxZoom: 15 });
  setTimeout(() => mini && mini.invalidateSize(), 60);
}

/* ---------- Butiran ---------- */
function open(id) {
  const l = L.find(x => x.id === id); if (!l) return;
  const dp = deposit(l.rent, SITE.deposit);
  const photos = (l.photos && l.photos.length) ? l.photos.map((p, i) => `<img src="${esc(p)}" alt="Gambar ${i + 1} ${esc(l.title)}">`) : [houseArt(l)];
  const groups = {}; (l.nearby || []).forEach(n => { (groups[(CATS[n.cat] || {}).label || n.cat] ||= []).push(n); });
  const nearby = Object.keys(groups).length ? `<ul class="clean">${(l.nearby || []).slice().sort((a, b) => a.km - b.km).map(n => `<li>${icon(n.cat)}<span><b>${esc(n.name)}</b> <span class="muted">· ${esc((CATS[n.cat] || {}).label || '')} · ${esc(n.km)} km</span></span></li>`).join('')}</ul>` : '<p class="muted">Maklumat kemudahan berdekatan akan dikemas kini.</p>';
  $('dTitle').textContent = l.title;
  $('dBody').innerHTML = `
    <div class="gal" id="gal" tabindex="0" aria-label="Galeri gambar">${photos.map(p => `<div>${p}</div>`).join('')}</div>
    <div class="galnav"><button id="gPrev" aria-label="Sebelum">‹ Sebelum</button><span class="muted small" id="gPos">1 / ${photos.length}</span>${l.photos && l.photos.length ? '<span class="muted small galhint">Tekan gambar untuk besarkan</span>' : ''}<button id="gNext" aria-label="Seterusnya">Seterusnya ›</button></div>
    ${l.status === 'Rented' ? `<div class="box" style="margin-bottom:16px"><b>Rumah ini telah disewa.</b> Jangan risau – ada pilihan lain berdekatan. <button class="sun" id="seeNear" style="margin-top:8px">Lihat rumah berdekatan</button></div>` : ''}
    <div class="det">
      <div>
        <div class="row" style="justify-content:space-between"><div class="price">${rm(l.rent)}<small>/bulan</small></div><span class="badge ${esc(l.status)}" style="position:static">${esc(l.status)}</span></div>
        <p>${esc(l.description || '')}</p>
        <dl class="kv"><dt>Jenis</dt><dd>${esc(l.type)}</dd><dt>Lokasi</dt><dd>${esc(l.area)}, ${esc(l.city)}, ${esc(l.state)}</dd><dt>Keluasan</dt><dd>${esc(l.sqft)} sqft</dd><dt>Bilik</dt><dd>${esc(l.beds)} bilik tidur · ${esc(l.baths)} bilik air</dd><dt>Perabot</dt><dd>${esc(l.furnish)}</dd><dt>Boleh masuk</dt><dd>${esc(dateMY(l.availableFrom) || 'Segera')}</dd></dl>
        ${(l.features || []).length ? `<h3 style="margin-top:18px">Ciri-ciri</h3><div class="near">${l.features.map(f => `<span>${esc(f)}</span>`).join('')}</div>` : ''}
        <h3 style="margin-top:18px">Kemudahan berdekatan</h3>${nearby}<div class="minimap" id="mini"></div>
        ${l.lat ? `<p class="small"><a href="https://www.google.com/maps/search/?api=1&query=${l.lat},${l.lng}" target="_blank" rel="noopener">Buka lokasi di Google Maps</a> · <a href="https://www.waze.com/ul?ll=${l.lat},${l.lng}&navigate=yes" target="_blank" rel="noopener">Waze</a></p>` : ''}
      </div>
      <div style="display:grid;gap:14px;align-content:start">
        <div class="box dep"><h3>Deposit masuk</h3>
          <div><span>${dp.cfg.securityMonths} bulan deposit keselamatan</span><b>${rm(dp.security)}</b></div>
          <div><span>${dp.cfg.advanceMonths} bulan advance rental</span><b>${rm(dp.advance)}</b></div>
          <div><span>Deposit utiliti</span><b>${rm(dp.utility)}</b></div>
          ${dp.iw ? `<div><span>Deposit Indah Water</span><b>${rm(dp.iw)}</b></div>` : ''}
          <div><span>Jumlah</span><span>${rm(dp.total)}</span></div></div>
        <div class="box"><h3>Sesuai untuk</h3><ul class="clean">${(SITE.agent.suitable || []).map(s => `<li>• ${esc(s)}</li>`).join('')}</ul></div>
        <a class="btn pri" href="${esc(telHref(SITE.agent.phone))}">Call ${esc(SITE.agent.name)} · ${esc(SITE.agent.phone)}</a>
        <a class="btn wa" target="_blank" rel="noopener" href="${esc(waLink(SITE.agent.whatsapp, `Salam ${SITE.agent.name}, saya nak buat viewing untuk ${l.title} (${rm(l.rent)}/bulan). Bila boleh?`))}">WhatsApp untuk viewing</a>
        ${l.status !== 'Rented' ? `<button class="sun" id="apply">Saya nak sewa – isi maklumat</button>` : ''}
      </div>
    </div>`;
  const g = $('gal'), n = photos.length; let i = 0;
  const go = k => { i = (k + n) % n; g.children[i].scrollIntoView({ block: 'nearest', inline: 'center' }); $('gPos').textContent = `${i + 1} / ${n}`; };
  $('gPrev').onclick = () => go(i - 1); $('gNext').onclick = () => go(i + 1);
  g.onkeydown = e => { if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); };
  if (l.photos && l.photos.length) { g.classList.add('zoomable'); g.onclick = e => { if (e.target.closest('img')) openLbx(l.photos, i); }; }
  g.onscroll = () => { i = Math.round(g.scrollLeft / g.clientWidth); $('gPos').textContent = `${i + 1} / ${n}`; };
  if ($('seeNear')) $('seeNear').onclick = () => { ref = l; $('fSort').value = 'near'; $('fStatus').value = 'Available'; $('fArea').value = ''; close(); setView('list'); render(); $('senarai').scrollIntoView(); };
  if ($('apply')) $('apply').onclick = () => openApply(l);
  $('dShare').onclick = async () => { const url = location.href.split('#')[0] + '#' + l.id; try { if (navigator.share) await navigator.share({ title: l.title, url }); else { await navigator.clipboard.writeText(url); toast('Pautan disalin'); } } catch (e) { toast(url); } };
  if (!$('dlg').open) $('dlg').showModal();
  showPois(l);
  if (location.hash !== '#' + l.id) history.replaceState(null, '', '#' + l.id);
}
/* ---------- Paparan gambar penuh (zoom) ---------- */
function openLbx(srcs, start) {
  let d = $('lbx');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'lbx'; d.setAttribute('aria-label', 'Gambar penuh');
    d.innerHTML = `<div class="lbx-stage" id="lbxStage"><img id="lbxImg" alt="" draggable="false"></div>
      <button class="lbx-x" id="lbxX" aria-label="Tutup">✕</button>
      <button class="lbx-nav lbx-p" id="lbxP" aria-label="Sebelum">‹</button><button class="lbx-nav lbx-n" id="lbxN" aria-label="Seterusnya">›</button>
      <div class="lbx-bar"><span id="lbxPos"></span><span class="lbx-hint">Cubit / ketik 2 kali untuk zoom</span></div>`;
    document.body.append(d);
  }
  const st = $('lbxStage'), im = $('lbxImg'); let i = start || 0, z = 1, x = 0, y = 0;
  const apply = (anim) => { im.style.transition = anim ? 'transform .2s' : 'none'; im.style.transform = `translate(${x}px,${y}px) scale(${z})`; st.classList.toggle('zoomed', z > 1); };
  const clamp = () => { const r = st.getBoundingClientRect(), w = im.offsetWidth * z, h = im.offsetHeight * z, mx = Math.max(0, (w - r.width) / 2), my = Math.max(0, (h - r.height) / 2); x = Math.min(mx, Math.max(-mx, x)); y = Math.min(my, Math.max(-my, y)); };
  const reset = () => { z = 1; x = 0; y = 0; apply(true); };
  const show = k => { i = (k + srcs.length) % srcs.length; im.src = srcs[i]; z = 1; x = 0; y = 0; apply(false); $('lbxPos').textContent = srcs.length > 1 ? `${i + 1} / ${srcs.length}` : ''; $('lbxP').hidden = $('lbxN').hidden = srcs.length < 2; };
  const zoomAt = (nz, cx, cy) => { const r = st.getBoundingClientRect(), ox = cx - r.left - r.width / 2, oy = cy - r.top - r.height / 2; nz = Math.min(5, Math.max(1, nz)); x = ox - (ox - x) * nz / z; y = oy - (oy - y) * nz / z; z = nz; if (z === 1) { x = 0; y = 0; } clamp(); };
  const pts = new Map(); let pinch = null, drag = null, lastTap = 0, moved = false;
  st.onpointerdown = e => { try { st.setPointerCapture(e.pointerId); } catch (_) {} pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = false;
    if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), z }; drag = null; }
    else drag = { sx: e.clientX, sy: e.clientY, x, y }; };
  st.onpointermove = e => { if (!pts.has(e.pointerId)) return; pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pinch && pts.size === 2) { const [a, b] = [...pts.values()]; zoomAt(pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d, (a.x + b.x) / 2, (a.y + b.y) / 2); apply(false); moved = true; return; }
    if (drag) { const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy; if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
      if (z > 1) { x = drag.x + dx; y = drag.y + dy; clamp(); apply(false); } else { im.style.transition = 'none'; im.style.transform = `translateX(${dx}px)`; } } };
  const up = e => { const wasPinch = !!pinch; pts.delete(e.pointerId); if (pts.size < 2) pinch = null;
    if (drag && !wasPinch && z === 1) { const dx = e.clientX - drag.sx; if (Math.abs(dx) > 60 && srcs.length > 1) show(i + (dx < 0 ? 1 : -1)); else apply(true); }
    if (!moved && !wasPinch && e.type === 'pointerup') { const t = Date.now(); if (t - lastTap < 300) { if (z > 1) reset(); else { zoomAt(2.5, e.clientX, e.clientY); apply(true); } lastTap = 0; } else lastTap = t; }
    if (!pts.size) drag = null; };
  st.onpointerup = up; st.onpointercancel = up;
  st.onwheel = e => { e.preventDefault(); zoomAt(z * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); apply(false); };
  $('lbxX').onclick = () => d.close(); $('lbxP').onclick = () => show(i - 1); $('lbxN').onclick = () => show(i + 1);
  d.onkeydown = e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); };
  show(i); if (!d.open) d.showModal();
}
const close = () => { if ($('dlg').open) $('dlg').close(); };
$('dlg').addEventListener('close', () => { if (L.some(l => '#' + l.id === location.hash)) history.replaceState(null, '', location.pathname + location.search); });

/* ---------- Permohonan sewa → WhatsApp ---------- */
let applyFor = null;
function openApply(l) {
  applyFor = l; $('aFor').textContent = `${l.title} · ${rm(l.rent)}/bulan`;
  if (!$('a_start').value && l.availableFrom) $('a_start').value = l.availableFrom;
  $('appDlg').showModal();
}
$('appForm').addEventListener('submit', e => {
  e.preventDefault(); const l = applyFor, v = id => $(id).value.trim();
  const msg = [`*PERMOHONAN SEWA RUMAH*`, `Rumah: ${l.title}`, `ID: ${l.id}`, `Sewa: ${rm(l.rent)}/bulan`, ``, `Nama: ${v('a_name')}`, `No. IC: ${v('a_ic')}`, `No. Tel: ${v('a_phone')}`, `Alamat Tetap: ${v('a_addr')}`, `Pekerjaan: ${v('a_job')}`, `Alamat Kerja: ${v('a_work')}`, `Penghuni: ${v('a_pax')}`, `Tarikh Masuk: ${v('a_start')}`, `Tempoh (bulan): ${v('a_term')}`, ``, `(Gambar IC depan & belakang akan saya lampirkan)`].join('\n');
  window.open(waLink(SITE.agent.whatsapp, msg), '_blank', 'noopener');
  $('appDlg').close(); $('appForm').reset(); toast('Membuka WhatsApp…');
});
$('aClose').onclick = () => $('appDlg').close();

/* ---------- Bandingkan ---------- */
function tray() { $('tray').classList.toggle('hide', !cmp.size); $('trayTxt').textContent = `${cmp.size} dipilih (maks. 4)`; }
function compare() {
  const ls = [...cmp].map(id => L.find(l => l.id === id)).filter(Boolean);
  const rows = [
    ['Sewa / bulan', l => l.rent, v => rm(v), 'min'],
    ['Deposit masuk', l => deposit(l.rent, SITE.deposit).total, v => rm(v), 'min'],
    ['Keluasan', l => +l.sqft || 0, v => v + ' sqft', 'max'],
    ['RM / sqft', l => l.sqft ? +(l.rent / l.sqft).toFixed(2) : null, v => v == null ? '-' : 'RM' + v.toFixed(2), 'min'],
    ['Bilik tidur', l => +l.beds, v => v, 'max'], ['Bilik air', l => +l.baths, v => v, 'max'],
    ['Perabot', l => l.furnish, v => esc(v)], ['Status', l => l.status, v => esc(v)], ['Boleh masuk', l => l.availableFrom, v => esc(dateMY(v) || '-')],
    ...['Rel', 'Sekolah', 'Mall', 'Lebuhraya'].map(g => [{ Rel: 'LRT/MRT/KTM terdekat', Sekolah: 'Sekolah terdekat', Mall: 'Mall terdekat', Lebuhraya: 'Lebuhraya terdekat' }[g], l => (nearestOf(l, g) || {}).km ?? null, (v, l) => v == null ? '-' : `${v} km<br><span class="muted small">${esc(nearestOf(l, g).name)}</span>`, 'min'])
  ];
  const maxRent = Math.max(...ls.map(l => l.rent));
  $('cBody').innerHTML = `<div class="scroll"><table><thead><tr><th></th>${ls.map(l => `<th style="min-width:150px"><a href="#${esc(l.id)}">${esc(l.title)}</a><div class="bar" style="width:${(l.rent / maxRent * 100).toFixed(0)}%"></div></th>`).join('')}</tr></thead><tbody>${rows.map(([n, f, fmt, best]) => {
    const vals = ls.map(f), nums = vals.filter(v => typeof v === 'number');
    const b = best && nums.length > 1 ? (best === 'min' ? Math.min(...nums) : Math.max(...nums)) : null;
    return `<tr><th>${n}</th>${vals.map((v, i) => `<td class="${b != null && v === b ? 'best' : ''}">${fmt(v, ls[i])}</td>`).join('')}</tr>`;
  }).join('')}</tbody></table></div><p class="small muted">Hijau = nilai terbaik untuk baris itu. Jarak adalah anggaran.</p>`;
  $('cmpDlg').showModal();
}
$('trayGo').onclick = compare; $('trayClr').onclick = () => { cmp.clear(); render(); };
$('cClose').onclick = () => $('cmpDlg').close(); $('dClose').onclick = close;

/* ---------- Acara ---------- */
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o) { open(o.dataset.open); return; }
  const a = e.target.closest('[data-area]'); if (a) { $('fArea').value = $('fArea').value === a.dataset.area ? '' : a.dataset.area; render(); return; }
  if (e.target.id === 'clrRef') { ref = null; $('fSort').value = 'status'; render(); }
});
document.addEventListener('change', e => {
  const c = e.target.dataset && e.target.dataset.cmp; if (!c) return;
  if (e.target.checked) { if (cmp.size >= 4) { e.target.checked = false; toast('Maksimum 4 rumah'); return; } cmp.add(c); } else cmp.delete(c);
  tray();
});
['q', 'fArea', 'fStatus', 'fMax', 'fBeds', 'fSort', 'fNear'].forEach(id => $(id).addEventListener('input', render));
const hashOpen = () => { const id = location.hash.slice(1); if (id === 'peta') { setView('map'); $('senarai').scrollIntoView(); return; } if (id === 'senarai') setView('list'); if (L.some(l => l.id === id)) open(id); };
$('vList').onclick = () => setView('list'); $('vMap').onclick = () => setView('map');
addEventListener('hashchange', hashOpen);
addEventListener('claude:export', e => e.detail.setRows('#list', L.map(l => ({ Rumah: l.title, Kawasan: `${l.area}, ${l.city}`, Sewa: rm(l.rent), Status: l.status, Bilik: l.beds, 'Bilik air': l.baths, Sqft: l.sqft, Perabot: l.furnish }))));

/* ---------- Mula ---------- */
loadSite().then(s => {
  SITE = s; L = s.listings || []; const A = s.agent || {};
  if (s._draft) $('draftbar').classList.remove('hide');
  const wa = waLink(A.whatsapp, `Salam ${A.name || ''}, saya sedang mencari rumah sewa.`);
  ['heroWa', 'ctaWa', 'fab'].forEach(id => $(id).href = wa);
  ['topCall', 'ctaCall', 'bigPhone'].forEach(id => $(id).href = telHref(A.phone));
  $('topCall').textContent = 'Call ' + (A.phone || ''); $('bigPhone').textContent = A.phone || '';
  $('agentName').textContent = A.name ? `${A.name} · Call / WhatsApp` : '';
  $('foot').textContent = `© ${new Date().getFullYear()} ${A.agency || ''} · ${A.areaServed || ''}`;
  const cnt = k => L.filter(l => RS.areaKey(l).toLowerCase() === k.toLowerCase()).length;
  const groups = Object.assign({}, ...Object.keys(RS.PLACES).map(st => ({ [st]: [...RS.PLACES[st]] })));
  L.forEach(l => { const st = RS.stateKey(l.state), c = String(l.city || '').trim(); if (!c) return; (groups[st] ||= []); if (!groups[st].some(x => x.toLowerCase() === c.toLowerCase())) groups[st].push(c); });
  $('fArea').insertAdjacentHTML('beforeend', Object.entries(groups).map(([st, cs]) => { const n = L.filter(l => RS.stateKey(l.state) === st).length;
    return `<optgroup label="${esc(st)}"><option value="*|${esc(st)}">Semua ${esc(st === RS.KL ? 'Kuala Lumpur' : st)}${n ? ` (${n})` : ''}</option>${cs.sort((a, b) => a.localeCompare(b)).map(c => { const k = st + '|' + c, m = cnt(k); return `<option value="${esc(k)}">${esc(c)}${m ? ` (${m})` : ''}</option>`; }).join('')}</optgroup>`; }).join(''));
  const areas = [...new Set(L.filter(l => String(l.city || '').trim()).map(RS.areaKey))];
  const av = L.filter(l => l.status === 'Available'), min = av.length ? Math.min(...av.map(l => l.rent)) : 0;
  $('stats').innerHTML = `<div><b>${av.length}</b><span>unit available</span></div><div><b>${areas.length}</b><span>kawasan</span></div>${min ? `<div><b>${rm(min)}</b><span>sewa serendah</span></div>` : ''}`;
  initMap(); render(); hashOpen();
});
}
