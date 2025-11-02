# PETUNJUK INSTALASI GOOGLE APPS SCRIPT

## Langkah-langkah Setup:

### 1. Buka Google Spreadsheet Anda
- Pastikan spreadsheet sudah memiliki data BPR/S
- Catat ID Spreadsheet dari URL (bagian setelah `/d/` dan sebelum `/edit`)
- Contoh: `https://docs.google.com/spreadsheets/d/1ABC123xyz/edit` → ID: `1ABC123xyz`

### 2. Pastikan Struktur Kolom
Spreadsheet harus memiliki kolom:
- **Kolom CS (kolom ke-71)**: Untuk menyimpan status "DONE" (RegisUlang)
- **Kolom CT (kolom ke-72)**: Untuk menyimpan Operator ("01", "02", dst)
- **Kolom CU (kolom ke-73)**: Untuk timestamp (opsional, otomatis ditambahkan)

### 3. Deploy Script PENCARIAN (gas-search-script.gs)

1. Buka Google Spreadsheet → **Extensions** → **Apps Script**
2. Hapus kode default, copy-paste isi file `gas-search-script.gs`
3. **PENTING**: Ganti `YOUR_SPREADSHEET_ID` dengan ID spreadsheet Anda
4. Ganti `Sheet1` dengan nama sheet yang sesuai
5. Klik **Deploy** → **New deployment**
6. Pilih type: **Web app**
7. Settings:
   - Description: "Search API"
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Klik **Deploy**
9. Copy **Web app URL** → Ini adalah `GAS_URL_GET` untuk HTML

### 4. Deploy Script UPDATE (gas-update-script.gs)

1. Buat project Apps Script BARU atau gunakan yang sama
2. Jika project baru: Buka Google Spreadsheet → **Extensions** → **Apps Script**
3. Buat file baru atau ganti kode dengan isi `gas-update-script.gs`
4. **PENTING**: Ganti `YOUR_SPREADSHEET_ID` dengan ID spreadsheet Anda
5. Ganti `Sheet1` dengan nama sheet yang sesuai
6. Klik **Deploy** → **New deployment**
7. Pilih type: **Web app**
8. Settings:
   - Description: "Update API"
   - Execute as: **Me**
   - Who has access: **Anyone**
9. Klik **Deploy**
10. Copy **Web app URL** → Ini adalah URL untuk `form action` di HTML

### 5. Update HTML

Ganti URL di file HTML:
```javascript
// Ganti dengan URL dari Deploy Script PENCARIAN
const GAS_URL_GET = 'https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec';

// Ganti dengan URL dari Deploy Script UPDATE
<form action="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec">
```

### 6. Testing

1. Buka file HTML di browser
2. Ketik nama BPR/S yang ada di spreadsheet
3. Klik "Cari Data"
4. Jika ditemukan, pilih Operator
5. Klik "SUBMIT"
6. Cek spreadsheet, kolom CS dan CT harus terisi

## Troubleshooting

### Error: "Sheet tidak ditemukan"
- Pastikan nama sheet di script sama dengan nama sheet di spreadsheet

### Error: "Data tidak ditemukan"
- Pastikan nama kolom di spreadsheet mengandung kata "nama" dan "bpr"
- Atau sesuaikan logika pencarian di script

### Error: "Authorization required"
- Saat pertama deploy, Anda harus authorize script
- Klik "Review Permissions" → Pilih akun Google → "Advanced" → "Go to [Project Name]" → "Allow"

### Data tidak tersimpan
- Cek apakah kolom CS dan CT sudah ada (kolom ke-71 dan 72)
- Jika spreadsheet Anda belum sampai kolom CS/CT, tambahkan kolom kosong

## Catatan Penting

- **Kolom CS** = Kolom ke-71 (hitung dari A=1, B=2, ..., CS=71)
- **Kolom CT** = Kolom ke-72
- Jika kolom Anda berbeda, sesuaikan nilai `colCS` dan `colCT` di script update

## Keamanan

- Script ini menggunakan "Anyone" access untuk kemudahan
- Untuk keamanan lebih baik, gunakan "Anyone with Google account"
- Atau tambahkan validasi API key di script
