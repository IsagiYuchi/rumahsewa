# Laman Web Rumah Sewa – Panduan Ringkas

## Isi kandungan folder
| Fail | Fungsi |
|---|---|
| `index.html` | Laman awam: senarai rumah, carian ikut kawasan, peta, banding rumah, butang Call/WhatsApp, borang "Saya nak sewa" |
| `admin.html` | Panel ejen (PIN): urus rumah, jana iklan, jadual FB, perjanjian, tetapan |
| `js/data.js` | **Data awam** (senarai rumah + info ejen). Fail ini yang anda ganti setiap kali kemas kini |
| `js/agreement.js` | Templat perjanjian (ikut templat PDF asal) |

## Cara terbitkan (percuma – Netlify)
1. Daftar / log masuk di netlify.com → **Add new site → Deploy manually**.
2. Seret folder `rumahsewa` ke kotak upload. Siap – anda dapat link laman web.
3. Setiap kali tambah/ubah rumah: Panel ejen → **Tetapan & terbit → Muat turun data.js** → ganti `js/data.js` → seret semula folder ke Netlify (tab *Deploys*).

## Aliran kerja harian
1. **Tambah rumah** (Senarai rumah → + Tambah rumah): isi maklumat, upload gambar, klik *Cari koordinat* dan *Cari LRT / sekolah / mall / lebuhraya automatik*.
2. **Iklan**: pilih rumah → ayat siap. Klik *Jana variasi lain* untuk ayat berbeza setiap kali. Hashtag dijana automatik.
3. **Jadual FB**: klik *Jadualkan ke FB* (masa rawak 5:30–6:30 ptg). Muat turun `.ics` supaya telefon beri peringatan.
4. **Bila penyewa setuju**: penyewa klik *Saya nak sewa* di laman web → maklumat masuk WhatsApp anda → salin mesej → tampal dalam tab **Perjanjian** → *Isi automatik* → upload gambar IC → *Cetak / Simpan PDF*.
5. Tukar status rumah: Available → Booked → Rented. Rumah *Rented* akan tunjuk butang "Lihat rumah berdekatan" kepada pelanggan.

## Penting
- Data panel admin disimpan dalam **pelayar (browser) yang anda guna**. Buat *backup penuh* selalu (Tetapan & terbit).
- Maklumat owner (IC, akaun bank, alamat penuh) & gambar IC **tidak** diterbitkan ke laman web.
- PIN admin hanya penghadang ringkas. Jangan kongsi link `admin.html`.
- Buang listing bertanda "Contoh" sebelum terbitkan.
