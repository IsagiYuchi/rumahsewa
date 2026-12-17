/* =========================================================
   DATA LAMAN WEB (awam)
   Fail ini dijana dari Panel Admin > Tetapan > "Muat turun data.js".
   Gantikan fail ini dan upload semula laman web untuk kemas kini senarai.
   JANGAN letak maklumat peribadi pemilik / penyewa di sini.
   ========================================================= */
window.SITE_DATA = {
  "agent": {
    "name": "NIK",
    "agency": "Rumah Sewa Nik",
    "phone": "019-866 6740",
    "whatsapp": "60198666740",
    "greeting": "Assalamualaikum & Salam Sejahtera.",
    "suitable": ["Keluarga kecil", "Pasangan yang sudah berkahwin", "Individu yang mencari rumah sewa selesa"],
    "areaServed": "Lembah Klang & Selangor"
  },
  "deposit": { "securityMonths": 2, "advanceMonths": 1, "utilityRate": 0.5, "indahWater": 0 },
  "listings": [
    {
      "id": "bukit-pandan-700",
      "sample": false,
      "title": "Shop Apartment Taman Bukit Pandan",
      "type": "Shop Apartment",
      "area": "Taman Bukit Pandan",
      "city": "Cheras",
      "state": "Selangor",
      "lat": 3.1292, "lng": 101.7615,
      "rent": 700, "sqft": 680, "beds": 3, "baths": 1,
      "furnish": "Not Furnished",
      "availableFrom": "2027-01-01",
      "status": "Available",
      "description": "Unit shop apartment tingkat atas, sesuai untuk keluarga kecil. Dekat kedai makan dan kemudahan harian.",
      "features": ["Parking tepi jalan", "Dekat kedai runcit", "Grill penuh"],
      "nearby": [
        { "cat": "lrt", "name": "LRT Pandan Indah", "km": 1.9 },
        { "cat": "mall", "name": "Pandan Indah (kawasan kedai)", "km": 1.5 },
        { "cat": "highway", "name": "Lebuhraya MRR2", "km": 2.2 }
      ],
      "photos": []
    },
    {
      "id": "pendamar-indah-1500",
      "sample": false,
      "title": "Rumah Teres Taman Pendamar Indah",
      "type": "Teres / Landed",
      "area": "Taman Pendamar Indah",
      "city": "Klang",
      "state": "Selangor",
      "lat": 3.0065, "lng": 101.4185,
      "rent": 1500, "sqft": 1400, "beds": 3, "baths": 2,
      "furnish": "Partially Furnished",
      "availableFrom": "2027-01-01",
      "status": "Booked",
      "description": "Rumah teres (landed) corner lot di Pendamar Indah, Klang. Berdekatan Bukit Tinggi 2.",
      "features": ["Corner lot", "Porch kereta", "Kawasan perumahan tenang"],
      "nearby": [
        { "cat": "mall", "name": "Kawasan komersial Bukit Tinggi", "km": 2.0 },
        { "cat": "highway", "name": "Lebuhraya KESAS / Persiaran Raja Muda Musa", "km": 3.0 }
      ],
      "photos": []
    },
    {
      "id": "contoh-seri-kembangan-1200",
      "sample": true,
      "title": "Apartment Seri Kembangan",
      "type": "Apartment",
      "area": "Seri Kembangan",
      "city": "Serdang",
      "state": "Selangor",
      "lat": 3.0215, "lng": 101.7085,
      "rent": 1200, "sqft": 950, "beds": 3, "baths": 2,
      "furnish": "Fully Furnished",
      "availableFrom": "2027-02-01",
      "status": "Available",
      "description": "Contoh listing. Unit lengkap perabot, kolam renang dan keselamatan 24 jam.",
      "features": ["Kolam renang", "Pengawal 24 jam", "1 parking"],
      "nearby": [
        { "cat": "mrt", "name": "MRT Serdang Raya", "km": 1.6 },
        { "cat": "mall", "name": "The Mines", "km": 2.8 },
        { "cat": "school", "name": "Sekolah berdekatan", "km": 0.8 },
        { "cat": "highway", "name": "Lebuhraya Besraya", "km": 1.2 }
      ],
      "photos": []
    },
    {
      "id": "contoh-shah-alam-900",
      "sample": true,
      "title": "Flat Seksyen 7 Shah Alam",
      "type": "Flat",
      "area": "Seksyen 7",
      "city": "Shah Alam",
      "state": "Selangor",
      "lat": 3.0738, "lng": 101.4920,
      "rent": 900, "sqft": 750, "beds": 3, "baths": 2,
      "furnish": "Partially Furnished",
      "availableFrom": "2027-01-15",
      "status": "Rented",
      "description": "Contoh listing. Dekat UiTM dan i-City, sesuai untuk pelajar atau pekerja.",
      "features": ["Aircond bilik utama", "Dapur kabinet"],
      "nearby": [
        { "cat": "lrt", "name": "LRT3 (stesen berdekatan)", "km": 2.5 },
        { "cat": "mall", "name": "i-City", "km": 1.8 },
        { "cat": "highway", "name": "Lebuhraya Persekutuan", "km": 1.5 }
      ],
      "photos": []
    },
    {
      "id": "contoh-bangi-1300",
      "sample": true,
      "title": "Teres 2 Tingkat Bandar Baru Bangi",
      "type": "Teres / Landed",
      "area": "Bandar Baru Bangi",
      "city": "Bangi",
      "state": "Selangor",
      "lat": 2.9620, "lng": 101.7720,
      "rent": 1300, "sqft": 1650, "beds": 4, "baths": 3,
      "furnish": "Not Furnished",
      "availableFrom": "2027-01-01",
      "status": "Available",
      "description": "Contoh listing. Rumah teres 2 tingkat, kawasan keluarga, dekat sekolah dan masjid.",
      "features": ["Porch 2 kereta", "Dapur extend"],
      "nearby": [
        { "cat": "ktm", "name": "KTM Bangi", "km": 3.0 },
        { "cat": "school", "name": "Sekolah berdekatan", "km": 0.6 },
        { "cat": "mall", "name": "Bangi Gateway", "km": 2.1 },
        { "cat": "highway", "name": "Lebuhraya PLUS (Bangi)", "km": 2.6 }
      ],
      "photos": []
    }
  ]
};
