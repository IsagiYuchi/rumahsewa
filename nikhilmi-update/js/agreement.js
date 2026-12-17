/* Templat Perjanjian Penyewaan Rumah Untuk Kediaman (mengikut templat sedia ada) */
window.Agreement = (() => {
  const { esc, rm2, dateMY, endDate, tempohText, MSHORT, parseD } = RS;
  const U = s => esc(String(s || '').toUpperCase());
  const blank = (v, w = 180) => v ? U(v) : `<span class="blank" style="min-width:${w}px"></span>`;

  function calc(a) {
    const r = +a.rent || 0;
    const security = r * (+a.secMonths || 0);
    const advance = r * (+a.advMonths || 0);
    const utility = a.utility !== '' && a.utility != null ? +a.utility : Math.round(r * 0.5);
    const iw = +a.iw || 0;
    return { security, advance, utility, iw, total: security + advance + utility + iw };
  }

  const TENANT = [
    'Membayar sewa pada tarikh seperti mana ditetapkan di JADUAL PERTAMA.',
    'Bertanggungjawab membayar bil – bil air, (Indah Water) dan elektrik (TNB) yang dikenakan pada rumah tersebut.',
    'Penyewa tidak dibenarkan memasang kunci tambahan tanpa kebenaran bertulis daripada Tuan Rumah. Tuan Rumah akan diberikan pendua kesemua kunci yang dipasang penyewa, sebelum ia dipasang.',
    'Penyewa bersetuju untuk menyewa rumah tersebut dalam keadaan baik serta bersih dan menyerahkan kembali dalam keadaan sama atau lebih baik kepada Tuan Rumah dan Penyewa menanggung bayaran pembersihan.',
    'Membaiki sebarang kerosakan besar yang menimpa ke atas Rumah tersebut yang mana ianya bukan disebabkan oleh kelalaian dan juga membaiki apa-apa kerosakan biasa yang disebabkan oleh "Fair Wear dan Tear" dan Tuan Rumah bertanggungjawab bagi mengawas dan mengurus segala kerja-kerja pembaikan ke atas rumah tersebut di sepanjang tempoh penyewaan ini.',
    'Penyewa hanya dibenarkan menggunakan ruang dapur sahaja untuk memasak.',
    'Tidak menyewakan atau menyerahkan samada secara keseluruhan dan/atau sebahagian dari ruang rumah tersebut kepada orang lain tanpa terlebih dahulu mendapat kebenaran dari Tuan Rumah dan sekiranya penyewa mengingkari kehendak dan maksud perenggan ini maka Tuan Rumah berhak mengutip kesemua bayaran sewa yang dibayar oleh orang lain dan/atau seterusnya Tuan Rumah berhak mengambil apa-apa tindakan seperti mana yang ditetapkan dalam surat perjanjian ini jika penyewa tidak membayar rumah sewa seperti mana yang ditetapkan.',
    'Tidak akan menyimpan dan/atau membela sebarang haiwan di dalam kawasan Rumah dan/atau dimana sahaja dalam Rumah tersebut.',
    'Tidak membawa dan/atau menyimpan di dalam Rumah apa jua jenis senjata, bahan letupan, bahan beracun dan/atau bahan merbahaya yang mudah meletup dan/atau yang mudah terbakar kecuali setelah memenuhi tuntutan undang-undang dan mendapat kebenaran dari pihak berkuasa berkenaan dan persetujuan Tuan Rumah.',
    'Tidak membenarkan atau memberi kebenaran bagi apa jua perkara yang melanggar undang-undang, undang-undang kecil atau peraturan kerajaan atau mana-mana pihak berkuasa yang lain yang melibatkan Rumah berkenaan.',
    'Tidak melakukan dan/atau membenarkan sesiapa sahaja melakukan apa saja perbuatan sumbang atau salah laku atau sebarang perbuatan yang menyalahi undang-undang di Rumah tersebut yang mana ianya boleh menganggu suasana atau ketenteraman atau rasa tidak senang penduduk di kawasan tersebut.',
    'Membenarkan Tuan Rumah atau wakil yang telah diberikan kuasa olehnya atau pekerja-pekerja yang di upah pada bila-bila masa sahaja yang munasabah memasuki Rumah tersebut untuk membuat pemeriksaan atau pembaikkan kepada rumah tersebut yang mana Tuan Rumah menganggap adalah mustahak.',
    'Bertanggungjawab membaiki sebarang kerosakan yang berjumlah RM {REPAIR} dan ke bawah yang disebabkan oleh penyewa atau pekerja-pekerja yang diupah penyewa atau pelawat dengan kebenaran Penyewa kepada kawasan bangunan, longkang ataupun lain-lain bahagian yang berkenaan atau membayar balik kepada Tuan Rumah semua perbelanjaan yang dibelanjakan bagi membaiki kerosakan itu yang disebabkan oleh penyewa. Kerosakan-kerosakan biasa yang berjumlah RM {REPAIR} dan ke bawah adalah seperti :<ol type="a"><li>kerosakan pam mangkuk tandas.</li><li>kerosakan starter lampu.</li><li>kerosakan mentol lampu.</li><li>kerosakan kipas.</li><li>kerosakan tombol pintu.</li><li>kerosakan pili air.</li><li>kerosakan sinki.</li></ol>'
  ];
  const OWNER = [
    'Membayar Cukai Pintu, Cukai Tanah, bayaran selengaraan yang dikenakan ke atas rumah tersebut.',
    'Memastikan langkah-langkah keselamatan rumah telah dibuat sebelum Penyewa mendiami Rumah seperti pemasangan jeriji besi, tombol pintu dan tingkap berada dalam keadaan baik, sistem pendawaian rumah dan bekalan air boleh digunakan dengan baik dan selamat.',
    'Bertanggungjawab membayar bil penyelenggaran setiap bulan tanpa gagal.',
    'Membaiki sebarang kerosakan besar yang menimpa ke atas Rumah tersebut yang mana ia bukan disebabkan oleh kelalaian dan juga memperbaiki apa-apa kerosakan biasa yang disebabkan oleh "Fair Wear dan Tear" dan Tuan Rumah bertanggungjawab bagi mengawas dan mengurus segala kerja-kerja pembaikan ke atas rumah tersebut di sepanjang tempoh penyewaan ini.',
    'Tuan Rumah akan mengembalikan wang cagaran kepada penyewa pada hari penghujung penyewaan ini tertakluk kepada syarat-syarat di mana wang cagaran boleh digunakan oleh Tuan Rumah bagi menjelaskan sewa rumah yang tertunggak dan/atau untuk perbelanjaan memperbaiki apa jua kerosakan atau kemusnahan daripada perbuatan sengaja atau cuai atau lalai pihak penyewa, kakitangan dan/atau wakilnya dan untuk sebarang bayaran yang dikenakan ke atas penyewa mengikut syarat-syarat yang terkandung dalam perjanjian ini dan/atau perbelanjaan yang di tanggung oleh tuan rumah untuk tujuan mengekalkan keadaan rumah seperti keadaan semasa perjanjian ini ditandatangani.'
  ];
  const BOTH = [
    'Tuan Rumah berhak untuk menamatkan tempoh penyewaan ini sekiranya berlaku perlanggaran atau bila mana Tuan Rumah berkehendakkan semula Rumah tersebut bagi apa-apa tujuan dengan mengemukakan tidak kurang dari satu bulan notis bertulis kepada penyewa.',
    'Penyewa berhak menamatkan penyewaan dengan memberi notis bertulis tidak kurang dari satu bulan kepada Tuan Rumah atau wang cagaran tidak akan dikembalikan.',
    'Penamatan oleh Penyewa tidak akan melepaskan penyewa dari membayar kepada Tuan Rumah apa-apa bayaran yang tertunggak seperti yang dinyatakan dalam perjanjian ini.',
    'Sebarang pertikaian diantara Tuan Rumah dan Penyewa mengenai Penyewaan Rumah tersebut hendaklah diselesaikan secara aman dan baik. Jika penyelesaian tidak dapat dicapai hendaklah diselesaikan melalui timbangtara.',
    'Penyewa hendaklah memberikan notis bertulis sekurang-kurangnya satu (1) bulan kepada Tuan Rumah sebelum tarikh keluar dari premis. Sekiranya Penyewa gagal memberikan notis tersebut, Deposit Sekuriti tidak akan dipulangkan sepenuhnya oleh Tuan Rumah sebagai pampasan atas kegagalan mematuhi syarat perjanjian ini.',
    'Sekiranya penyewa ingin menamatkan perjanjian sewa ini sebelum tempohnya berakhir, Penyewa akan kehilangan deposit sekiranya tidak memberi notis bertulis tidak kurang dari satu (1) bulan kepada Tuan Rumah dan Deposit sekuriti tidak akan dipulang walau apa - apapun yang terjadi termasuklah:<ol type="a"><li>Dipindahkan tempat berkhidmat atau tempat bekerja.</li><li>Ditamatkan perkhidmatan / pengajian atau dibuang kerja / kolej / universiti.</li><li>Berlaku kematian ahli keluarga.</li><li>Kesakitan ahli keluarga dan perlu pulang ke pangkuan keluarga.</li></ol>',
    'Sebarang kecurian ke atas barang-barang milik peribadi Penyewa adalah atas tanggungan Penyewa sendiri. Tuan Rumah tidak akan bertanggung jawab sama sekali ke atas kehilangan / kecurian yang berlaku.',
    'Tuan Rumah berhak untuk tidak memperbaharui tempoh penyewaan.',
    'Segala Kelengkapan/perkakasan elektrik &amp; perabot yang disediakan oleh Tuan Rumah hendaklah di jaga &amp; digunakan sebaiknya. Jika terdapat kerosakan disebabkan oleh penyewa adalah menjadi tanggungjawab penyewa untuk menggantikan semula &amp; memaklumkan tuan rumah. Jika berlaku kerosakan disebabkan oleh pihak tuan rumah, adalah menjadi tanggungjawab tuan rumah.'
  ];

  function render(a) {
    const c = calc(a), end = endDate(a.start, a.months), st = parseD(a.start);
    const firstMonth = st ? `${MSHORT[st.getMonth()]} ${st.getFullYear()}` : '';
    const repair = (+a.repair || 200).toFixed(2);
    const pg = (n, body) => `<section class="a4">${body}<div class="pf"><div>TERHAD</div><div>${n}</div></div></section>`;
    const ol = (arr, st = 1) => `<ol class="cl" start="${st}">${arr.map(t => `<li>${t.replace(/\{REPAIR\}/g, repair)}</li>`).join('')}</ol>`;
    const icImg = (src, cap) => `<figure>${src ? `<img src="${src}" alt="${esc(cap)}">` : '<div class="icph">Tiada gambar</div>'}<figcaption>${esc(cap)}</figcaption></figure>`;
    const pages = [];
    pages.push(pg(1, `
      <div class="cover"><h1>PERJANJIAN PENYEWAAN RUMAH<br>UNTUK KEDIAMAN</h1><p class="addr">${blank(a.address, 320)}</p>
      <p class="c">DIANTARA</p><p class="party">${blank(a.ownerName)}<br>${blank(a.ownerIC, 140)}</p>
      <p class="c">DAN</p><p class="party">${blank(a.tenantName)}<br>${blank(a.tenantIC, 140)}</p></div>
      <h2 class="u">BORANG MAKLUMAT PENYEWA</h2>
      <table class="form">${[['Nama', a.tenantName], ['No. Kad Pengenalan', a.tenantIC], ['No. Tel. Bimbit', a.tenantPhone], ['Alamat Tetap/Asal', a.tenantAddr], ['Pekerjaan', a.tenantJob], ['Alamat Tempat Kerja', a.tenantWork], ['Tempoh Sewaan', tempohText(a.months)], ['Tarikh', st && end ? `${dateMY(a.start)} – ${dateMY(end)}` : '']].map(([k, v]) => `<tr><td>${k}</td><td>:</td><td>${blank(v, 240)}</td></tr>`).join('')}</table>
      <p class="note">PERHATIAN: SEGALA MAKLUMAT YANG DIBERIKAN ADALAH SEBAGAI RUJUKAN BAGI PIHAK TUAN RUMAH DAN IA DIKLASIFIKASIKAN SEBAGAI SULIT SERTA TIDAK AKAN DIGUNAKAN UNTUK TUJUAN SELAIN DARIPADA PROSES PERJANJIAN PENYEWAAN RUMAH UNTUK KEDIAMAN INI.</p>`));
    pages.push(pg(2, `<p><b>MAKA PENYEWA DISINI BERSETUJU DENGAN TUAN RUMAH SEPERTI BERIKUT:</b></p>${ol(TENANT.slice(0, 12))}`));
    pages.push(pg(3, `${ol(TENANT.slice(12), 13)}<h2 class="u c">TANGGUNGJAWAB TUAN RUMAH:</h2>${ol(OWNER)}`));
    pages.push(pg(4, `<h2 class="u c">PERSETUJUAN TUAN RUMAH DAN PENYEWA:</h2>${ol(BOTH)}<p>PADA MASA MENYAKSIKAN HAL-HAL DI ATAS pihak-pihak dalam perjanjian ini telah menurunkan tandatangan mereka pada haribulan dan tahun yang tersebut di atas.</p>
      <div class="sign"><div><b>TUAN RUMAH</b><div class="line"></div>Nama: ${U(a.ownerName)}<br>NRIC : ${U(a.ownerIC)}</div><div><b>PENYEWA</b><div class="line"></div>Nama: ${U(a.tenantName)}<br>NRIC : ${U(a.tenantIC)}</div></div>
      ${a.witness ? `<div class="sign"><div><b>SAKSI</b><div class="line"></div>Nama: ${U(a.witness)}<br>NRIC : ${U(a.witnessIC)}</div><div></div></div>` : ''}`));
    pages.push(pg(5, `<h2 class="u c">JADUAL PERTAMA</h2>
      <table class="form">
        <tr><td>1. TEMPOH MENYEWA</td><td>:</td><td>${tempohText(a.months)}</td></tr>
        <tr><td>2. TARIKH BERKUATKUASA</td><td>:</td><td>${blank(dateMY(a.start))}</td></tr>
        <tr><td>3. SEWA BULANAN</td><td>:</td><td>RM ${esc(a.rent || '')}</td></tr>
        <tr><td>4. JENIS &amp; TARIKH PEMBAYARAN</td><td>:</td><td>${U(a.payMethod || 'TUNAI KE AKAUN')}<br>${blank(a.bankName)}<br>${blank(a.bankHolder || a.ownerName)}<br>${blank(a.bankAcc)}<br>PADA ${esc(a.payDay || '')} HB SETIAP BULAN ATAU SEBELUM TARIKH YANG DINYATAKAN</td></tr>
        <tr><td>5.</td><td>:</td><td>BAYARAN SURAT PERJANJIAN SEWA, BERSTEM (TENANCY AGREEMENT FEES WITH STAMPING) DITANGGUNG OLEH ${U(a.feeBy || 'PENYEWA')}.</td></tr>
      </table>
      <h2 class="u" style="margin-top:28px">Deposit</h2>
      <table class="money">
        <tr><td>1.</td><td>Sewa bulanan (Sewa untuk ${firstMonth})</td><td>${rm2(c.advance)}</td></tr>
        <tr><td>2.</td><td>Deposit (${esc(a.secMonths)} BULAN)</td><td>${rm2(c.security)}</td></tr>
        <tr><td>3.</td><td>Deposit Utility</td><td>${rm2(c.utility)}</td></tr>
        ${c.iw ? `<tr><td>4.</td><td>Deposit Indah Water</td><td>${rm2(c.iw)}</td></tr>` : ''}
        <tr class="tot"><td></td><td>TOTAL</td><td>${rm2(c.total)}</td></tr>
      </table>`));
    pages.push(pg(6, `<h2 class="u c">SALINAN KAD PENGENALAN</h2><div class="ics">
      ${icImg(a.icOwnerF, 'Tuan Rumah – depan')}${icImg(a.icOwnerB, 'Tuan Rumah – belakang')}${icImg(a.icTenantF, 'Penyewa – depan')}${icImg(a.icTenantB, 'Penyewa – belakang')}</div>`));
    return pages.join('');
  }

  const CSS = `
  .a4{width:210mm;min-height:297mm;padding:18mm 20mm 22mm;margin:0 auto 16px;background:#fff;color:#000;font:11.5pt/1.42 "Times New Roman",Times,serif;position:relative;box-shadow:0 2px 14px rgba(0,0,0,.18);display:flex;flex-direction:column}
  .a4 h1,.a4 h2{font-family:"Times New Roman",Times,serif}
  .a4 h1{font-size:18pt;text-align:center;font-weight:700;letter-spacing:0;margin:0 0 10px;line-height:1.3;color:#000}
  .a4 h2{font-size:12.5pt;margin:12px 0 6px;color:#000}
  .a4 .u{text-decoration:underline}.a4 .c{text-align:center}
  .a4 .cover{text-align:center;margin-bottom:26px}.a4 .cover .addr{font-weight:700}.a4 .party{font-weight:700;margin:6px 0 12px}
  .a4 table{border-collapse:collapse;width:100%}.a4 td{padding:4px 6px;vertical-align:top;border:0;color:#000}
  .a4 table.form td:first-child{width:38%;white-space:nowrap}.a4 table.form td:nth-child(2){width:14px}
  .a4 table.money td:first-child{width:24px}.a4 table.money td:last-child{text-align:right;white-space:nowrap}
  .a4 table.money tr.tot td{font-weight:700;border-top:1.5px solid #000}
  .a4 .note{font-size:10.5pt;margin-top:22px;text-align:justify}
  .a4 ol.cl{padding-left:2.2em;text-align:justify}.a4 ol.cl>li{margin-bottom:4px;padding-left:4px}.a4 ol ol{margin:4px 0}
  .a4 .sign{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:14px}.a4 .sign .line{border-bottom:1px dotted #000;height:46px;margin-bottom:6px}
  .a4 .blank{display:inline-block;border-bottom:1px dotted #000;height:1.1em;vertical-align:bottom}
  .a4 .pf{position:absolute;left:0;right:0;bottom:8mm;text-align:center;font-size:10pt;line-height:1.3}
  .a4 .ics{display:grid;grid-template-columns:1fr 1fr;gap:14px}.a4 figure{margin:0}.a4 figure img{width:100%;aspect-ratio:85.6/54;object-fit:contain;border:1px solid #999}
  .a4 .icph{aspect-ratio:85.6/54;border:1px dashed #999;display:grid;place-items:center;color:#777;font-size:10pt}.a4 figcaption{font-size:10pt;text-align:center}
  #printRoot{display:none}@media print{@page{size:A4;margin:0}body>*:not(#printRoot){display:none!important}body{background:#fff}#printRoot{display:block}.a4{box-shadow:none;margin:0;break-after:page;min-height:296mm}.a4:last-child{break-after:auto}}`;

  return { render, calc, CSS };
})();
