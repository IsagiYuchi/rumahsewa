/* Bahasa laman awam: BM (ms) & English (en) */
{
const P = (n, one, many) => n == 1 ? one : many;
const DICT = {
  ms: {
    draft: 'Anda sedang melihat <b>draf admin</b> (hanya di pelayar ini). Tekan <b>Terbitkan sekarang</b> di Panel Ejen untuk kemas kini laman.',
    'nav.list': 'Senarai', 'nav.map': 'Peta', 'nav.contact': 'Hubungi', call: 'Call',
    'hero.eyebrow': 'Nik Hilmi Properties · Rumah sewa di Selangor',
    'hero.h1': 'Rumah sewa dekat dengan rutin anda',
    'hero.p': 'Lihat gambar, lokasi, deposit masuk dan jarak ke LRT, sekolah, mall dan lebuhraya. Rumah yang anda tanya dah disewa? Semak pilihan berdekatan di sini.',
    'hero.list': 'Lihat senarai', 'hero.wa': 'WhatsApp ejen', 'logo.alt': 'Logo Nik Hilmi Properties',
    'st.avail': 'unit available', 'st.areas': 'kawasan', 'st.min': 'sewa serendah',
    'f.q': 'Cari kawasan, taman, bandar…', 'f.qa': 'Cari', 'f.area': 'Kawasan', 'f.allArea': 'Semua kawasan', 'f.allState': s => 'Semua ' + s,
    'f.status': 'Status', 'f.allStatus': 'Semua status', 'f.max': 'Sewa maks.', 'f.maxa': 'Sewa maksimum', 'f.beds': 'Bilik',
    'f.sort': 'Susun', 's.status': 'Susun: Available dulu', 's.low': 'Sewa terendah', 's.high': 'Sewa tertinggi', 's.psf': 'RM/sqft terendah', 's.near': 'Paling dekat dengan…',
    'count.title': 'Rumah untuk disewa', count: (n, a) => `${n} rumah · ${a} available`,
    'f.near': 'Dekat LRT/MRT/KTM (≤ 2 km)', view: 'Paparan', 'v.list': 'Senarai', 'v.map': 'Peta', 'map.tip': 'Klik pin untuk lihat rumah.',
    'map.fail': 'Peta tidak dapat dimuatkan di sini. Ia akan dipaparkan apabila laman ini dibuka di pelayar biasa.',
    'c.h2': 'Berminat? Hubungi ejen terus', 'c.p': 'Viewing boleh diaturkan. Siapa cepat, dia dapat!', 'c.call': 'Call sekarang', 'foot.panel': 'Panel ejen',
    compare: 'Bandingkan', clear: 'Kosongkan', tray: n => `${n} dipilih (maks. 4)`, share: 'Kongsi', close: 'Tutup',
    'cmp.h2': 'Bandingkan rumah', 'app.h2': 'Saya nak sewa rumah ini',
    'a.name': 'Nama penuh (seperti IC)', 'a.ic': 'No. Kad Pengenalan', 'a.phone': 'No. telefon bimbit', 'a.job': 'Pekerjaan', 'a.addr': 'Alamat tetap / asal', 'a.work': 'Alamat tempat kerja',
    'a.pax': 'Bilangan penghuni', 'a.start': 'Tarikh nak masuk', 'a.term': 'Tempoh sewa', 'a.y1': '1 tahun', 'a.y2': '2 tahun', 'a.m6': '6 bulan',
    'a.note': 'Maklumat ini dihantar terus ke WhatsApp ejen untuk penyediaan perjanjian sewa. Selepas mesej dihantar, sila lampirkan gambar IC (depan &amp; belakang) di dalam chat WhatsApp yang sama.',
    'a.send': 'Hantar melalui WhatsApp',
    sample: 'Contoh', month: '/bulan', spec: (b, ba) => `${b} bilik · ${ba} bilik air`, from: (k, a) => `${k} km dari ${a}`,
    details: 'Lihat butiran', waAbout: t => 'WhatsApp tentang ' + t, cmpOne: 'Banding',
    'wa.card': (t, r) => `Salam, saya berminat dengan ${t} (${r}/bulan). Masih available?`,
    'wa.hello': n => `Salam ${n}, saya sedang mencari rumah sewa.`,
    'wa.view': (n, t, r) => `Salam ${n}, saya nak buat viewing untuk ${t} (${r}/bulan). Bila boleh?`,
    'wa.area': a => `Salam, saya sedang cari rumah sewa di ${a}.`, 'wa.anyArea': 'kawasan …',
    'e.area': a => `Belum ada rumah disenaraikan di <b>${a}</b> buat masa ini.`, 'e.none': 'Tiada rumah yang sepadan.',
    'e.try': 'Cuba kawasan lain atau', 'e.maybe': '– mungkin ada unit yang belum disenaraikan.', nearChip: a => `Berdekatan ${a}`,
    photo: 'Gambar', gallery: 'Galeri gambar', prev: 'Sebelum', next: 'Seterusnya', 'g.hint': 'Tekan gambar untuk besarkan',
    'r.box': '<b>Rumah ini telah disewa.</b> Jangan risau – ada pilihan lain berdekatan.', 'r.btn': 'Lihat rumah berdekatan',
    'k.type': 'Jenis', 'k.loc': 'Lokasi', 'k.size': 'Keluasan', 'k.rooms': 'Bilik', 'k.roomsV': (b, ba) => `${b} bilik tidur · ${ba} bilik air`,
    'k.furn': 'Perabot', 'k.from': 'Boleh masuk', now: 'Segera', feat: 'Ciri-ciri', nearby: 'Kemudahan berdekatan',
    'nb.none': 'Maklumat kemudahan berdekatan akan dikemas kini.', gmaps: 'Buka lokasi di Google Maps',
    'd.h': 'Deposit masuk', 'd.sec': n => `${n} bulan deposit keselamatan`, 'd.adv': n => `${n} bulan advance rental`, 'd.util': 'Deposit utiliti', 'd.iw': 'Deposit Indah Water', 'd.total': 'Jumlah',
    suit: 'Sesuai untuk', 'wa.viewBtn': 'WhatsApp untuk viewing', applyBtn: 'Saya nak sewa – isi maklumat', copied: 'Pautan disalin',
    fullPhoto: 'Gambar penuh', 'z.hint': 'Cubit / ketik 2 kali untuk zoom', opening: 'Membuka WhatsApp…', max4: 'Maksimum 4 rumah',
    app: ['*PERMOHONAN SEWA RUMAH*', 'Rumah', 'ID', 'Sewa', 'Nama', 'No. IC', 'No. Tel', 'Alamat Tetap', 'Pekerjaan', 'Alamat Kerja', 'Penghuni', 'Tarikh Masuk', 'Tempoh (bulan)', '(Gambar IC depan & belakang akan saya lampirkan)'],
    rows: ['Sewa / bulan', 'Deposit masuk', 'Keluasan', 'RM / sqft', 'Bilik tidur', 'Bilik air', 'Perabot', 'Status', 'Boleh masuk', 'LRT/MRT/KTM terdekat', 'Sekolah terdekat', 'Mall terdekat', 'Lebuhraya terdekat'],
    'cmp.note': 'Hijau = nilai terbaik untuk baris itu. Jarak adalah anggaran.',
    cat: { lrt: 'LRT', mrt: 'MRT', ktm: 'KTM', monorail: 'Monorel', school: 'Sekolah', mall: 'Mall / Kedai', highway: 'Lebuhraya', hospital: 'Hospital / Klinik', mosque: 'Masjid / Surau' }
  },
  en: {
    draft: 'You are viewing the <b>admin draft</b> (this browser only). Tap <b>Terbitkan sekarang</b> in the Agent Panel to update the site.',
    'nav.list': 'Listings', 'nav.map': 'Map', 'nav.contact': 'Contact', call: 'Call',
    'hero.eyebrow': 'Nik Hilmi Properties · Homes for rent in Selangor',
    'hero.h1': 'Rental homes close to your daily routine',
    'hero.p': 'See photos, location, move-in deposit and distance to LRT, schools, malls and highways. The house you asked about is already rented? Check nearby options here.',
    'hero.list': 'View listings', 'hero.wa': 'WhatsApp agent', 'logo.alt': 'Nik Hilmi Properties logo',
    'st.avail': 'units available', 'st.areas': 'areas', 'st.min': 'rent from',
    'f.q': 'Search area, neighbourhood, town…', 'f.qa': 'Search', 'f.area': 'Area', 'f.allArea': 'All areas', 'f.allState': s => 'All of ' + s,
    'f.status': 'Status', 'f.allStatus': 'All statuses', 'f.max': 'Max rent', 'f.maxa': 'Maximum rent', 'f.beds': 'Bedrooms',
    'f.sort': 'Sort', 's.status': 'Sort: Available first', 's.low': 'Lowest rent', 's.high': 'Highest rent', 's.psf': 'Lowest RM/sqft', 's.near': 'Nearest to…',
    'count.title': 'Homes for rent', count: (n, a) => `${n} ${P(n, 'home', 'homes')} · ${a} available`,
    'f.near': 'Near LRT/MRT/KTM (≤ 2 km)', view: 'View', 'v.list': 'List', 'v.map': 'Map', 'map.tip': 'Tap a pin to see the house.',
    'map.fail': 'The map cannot be loaded here. It will show when this page is opened in a normal browser.',
    'c.h2': 'Interested? Contact the agent directly', 'c.p': 'Viewings can be arranged. First come, first served!', 'c.call': 'Call now', 'foot.panel': 'Agent panel',
    compare: 'Compare', clear: 'Clear', tray: n => `${n} selected (max. 4)`, share: 'Share', close: 'Close',
    'cmp.h2': 'Compare homes', 'app.h2': 'I want to rent this home',
    'a.name': 'Full name (as per IC)', 'a.ic': 'IC number', 'a.phone': 'Mobile number', 'a.job': 'Occupation', 'a.addr': 'Permanent / home address', 'a.work': 'Workplace address',
    'a.pax': 'Number of occupants', 'a.start': 'Move-in date', 'a.term': 'Tenancy period', 'a.y1': '1 year', 'a.y2': '2 years', 'a.m6': '6 months',
    'a.note': 'These details are sent straight to the agent\'s WhatsApp to prepare the tenancy agreement. After sending, please attach photos of your IC (front &amp; back) in the same WhatsApp chat.',
    'a.send': 'Send via WhatsApp',
    sample: 'Sample', month: '/month', spec: (b, ba) => `${b} bed · ${ba} bath`, from: (k, a) => `${k} km from ${a}`,
    details: 'View details', waAbout: t => 'WhatsApp about ' + t, cmpOne: 'Compare',
    'wa.card': (t, r) => `Hi, I'm interested in ${t} (${r}/month). Is it still available?`,
    'wa.hello': n => `Hi ${n}, I'm looking for a house to rent.`,
    'wa.view': (n, t, r) => `Hi ${n}, I'd like to arrange a viewing for ${t} (${r}/month). When is a good time?`,
    'wa.area': a => `Hi, I'm looking for a house to rent in ${a}.`, 'wa.anyArea': 'the … area',
    'e.area': a => `No homes listed in <b>${a}</b> at the moment.`, 'e.none': 'No matching homes.',
    'e.try': 'Try another area or', 'e.maybe': '– there may be units not listed yet.', nearChip: a => `Near ${a}`,
    photo: 'Photo', gallery: 'Photo gallery', prev: 'Prev', next: 'Next', 'g.hint': 'Tap a photo to enlarge',
    'r.box': '<b>This home has been rented.</b> Don\'t worry – there are other options nearby.', 'r.btn': 'See nearby homes',
    'k.type': 'Type', 'k.loc': 'Location', 'k.size': 'Size', 'k.rooms': 'Rooms', 'k.roomsV': (b, ba) => `${b} ${P(b, 'bedroom', 'bedrooms')} · ${ba} ${P(ba, 'bathroom', 'bathrooms')}`,
    'k.furn': 'Furnishing', 'k.from': 'Available from', now: 'Immediately', feat: 'Features', nearby: 'Nearby amenities',
    'nb.none': 'Nearby amenities will be updated soon.', gmaps: 'Open location in Google Maps',
    'd.h': 'Move-in deposit', 'd.sec': n => `${n} ${P(n, 'month', 'months')} security deposit`, 'd.adv': n => `${n} ${P(n, 'month', 'months')} advance rental`, 'd.util': 'Utility deposit', 'd.iw': 'Indah Water deposit', 'd.total': 'Total',
    suit: 'Suitable for', 'wa.viewBtn': 'WhatsApp for viewing', applyBtn: 'I want to rent – fill in details', copied: 'Link copied',
    fullPhoto: 'Full photo', 'z.hint': 'Pinch / double-tap to zoom', opening: 'Opening WhatsApp…', max4: 'Maximum 4 homes',
    app: ['*HOUSE RENTAL APPLICATION*', 'House', 'ID', 'Rent', 'Name', 'IC No.', 'Phone', 'Permanent Address', 'Occupation', 'Work Address', 'Occupants', 'Move-in Date', 'Period (months)', '(I will attach photos of my IC, front & back)'],
    rows: ['Rent / month', 'Move-in deposit', 'Size', 'RM / sqft', 'Bedrooms', 'Bathrooms', 'Furnishing', 'Status', 'Available from', 'Nearest LRT/MRT/KTM', 'Nearest school', 'Nearest mall', 'Nearest highway'],
    'cmp.note': 'Green = best value in that row. Distances are approximate.',
    cat: { lrt: 'LRT', mrt: 'MRT', ktm: 'KTM', monorail: 'Monorail', school: 'School', mall: 'Mall / Shops', highway: 'Highway', hospital: 'Hospital / Clinic', mosque: 'Mosque / Surau' }
  }
};
const pick = () => { try { const q = new URLSearchParams(location.search).get('lang'); if (q === 'en' || q === 'ms') return q; return localStorage.getItem('rs-lang') || 'ms'; } catch (e) { return 'ms'; } };
const I18N = window.I18N = {
  lang: pick(),
  t(k, ...a) { const v = (DICT[I18N.lang] || DICT.ms)[k] ?? DICT.ms[k]; return typeof v === 'function' ? v(...a) : (v ?? k); },
  date(s) { if (!s) return ''; if (I18N.lang === 'ms') return RS.dateMY(s); const d = RS.parseD(s); return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : ''; },
  cat(c) { return (I18N.t('cat') || {})[c] || (RS.CATS[c] || {}).label || c; },
  apply(root = document) {
    document.documentElement.lang = I18N.lang;
    root.querySelectorAll('[data-i]').forEach(e => e.innerHTML = I18N.t(e.dataset.i));
    root.querySelectorAll('[data-i-ph]').forEach(e => e.placeholder = I18N.t(e.dataset.iPh));
    root.querySelectorAll('[data-i-aria]').forEach(e => e.setAttribute('aria-label', I18N.t(e.dataset.iAria)));
    root.querySelectorAll('[data-i-alt]').forEach(e => e.alt = I18N.t(e.dataset.iAlt));
    root.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === I18N.lang));
  },
  set(l) {
    I18N.lang = l === 'en' ? 'en' : 'ms'; try { localStorage.setItem('rs-lang', I18N.lang); } catch (e) {}
    const u = new URL(location.href); if (I18N.lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); history.replaceState(null, '', u);
    I18N.apply(); dispatchEvent(new Event('langchange'));
  }
};
}
