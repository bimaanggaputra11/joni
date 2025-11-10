# 🚀 PANDUAN CEPAT - Setup dalam 5 Menit

## 📋 Langkah-Langkah Setup

### ✅ Step 1: Download Project
```bash
# Download semua file project ini
# Pastikan struktur folder sudah benar
```

### ✅ Step 2: Daftar Akun Replicate (GRATIS)

1. **Buka browser** → [https://replicate.com](https://replicate.com)
2. **Klik "Sign Up"** atau login dengan GitHub
3. **Verifikasi email** yang dikirim Replicate
4. ✨ **Dapat $10 credit gratis** (cukup untuk ~500-1000 generate!)

### ✅ Step 3: Dapatkan API Token

1. **Login ke Replicate**
2. **Buka** → [https://replicate.com/account/api-tokens](https://replicate.com/account/api-tokens)
3. **Klik tombol "Create token"**
4. **Copy token** yang muncul (format: `r8_xxxxxxxxxxxxx...`)

### ✅ Step 4: Setup Config File

**PENTING:** Ada 2 cara setup config:

#### Cara A: Copy & Rename (Recommended)
```bash
# 1. Copy file config.example.js menjadi config.js
# 2. Edit config.js
# 3. Paste API token Anda
```

#### Cara B: Edit Langsung
```bash
# 1. Buka file js/config.js
# 2. Ganti baris ini:
REPLICATE_API_TOKEN: 'r8_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx'

# 3. Menjadi (paste token Anda):
REPLICATE_API_TOKEN: 'r8_abcd1234efgh5678...' // token asli Anda
```

### ✅ Step 5: Jalankan Website

**Pilih salah satu cara:**

#### 🟢 Cara 1: VS Code Live Server (Paling Mudah)
```
1. Install extension "Live Server" di VS Code
2. Klik kanan file index.html
3. Pilih "Open with Live Server"
4. Browser otomatis terbuka!
```

#### 🟡 Cara 2: Python
```bash
# Buka terminal di folder project
python -m http.server 8000

# Buka browser: http://localhost:8000
```

#### 🟡 Cara 3: PHP
```bash
# Buka terminal di folder project
php -S localhost:8000

# Buka browser: http://localhost:8000
```

#### 🔴 Cara 4: Double Click (Tidak Recommended)
```
Double click index.html
(Mungkin ada CORS error!)
```

## 🎨 Cara Menggunakan

### 1️⃣ Upload Foto
- **Klik** tombol "Choose File", atau
- **Drag & drop** gambar ke area upload

### 2️⃣ Generate
- **Preview** akan muncul
- **Klik** tombol "Generate Anime Version"
- **Tunggu** 20-30 detik

### 3️⃣ Download
- **Lihat hasil** anime Anda!
- **Download** dengan klik tombol "Download Result"
- **Generate New** untuk coba lagi

## 🎯 Tips Mendapatkan Hasil Terbaik

### ✅ DO (Lakukan):
- Gunakan **foto portrait** yang jelas
- **Pencahayaan baik** (tidak terlalu gelap/terang)
- **Wajah terlihat jelas** (tidak tertutup)
- **Resolusi bagus** (minimal 512x512)
- **File size < 5MB** untuk loading cepat

### ❌ DON'T (Jangan):
- Foto blur atau gelap
- Wajah tertutup rambut/tangan
- Foto landscape (lebih baik portrait)
- File terlalu besar (> 10MB)

## 🎨 Ubah Style Anime

Edit prompt di `js/config.js` untuk style berbeda:

### Studio Ghibli Style
```javascript
ANIME_PROMPT: `studio ghibli style, miyazaki inspired, soft watercolor, dreamy atmosphere`
```

### Your Name Style (Makoto Shinkai)
```javascript
ANIME_PROMPT: `makoto shinkai style, cinematic lighting, vibrant colors, photorealistic anime`
```

### Cute Chibi
```javascript
ANIME_PROMPT: `chibi anime style, super deformed, cute kawaii, big eyes, adorable`
```

## 💰 Monitoring Credit

Cek sisa credit Anda:
1. Login ke [Replicate Dashboard](https://replicate.com/account)
2. Lihat "Usage" atau "Billing"
3. Track berapa credit terpakai

**Harga:** ~$0.002 - $0.01 per generate

## ❓ Troubleshooting Cepat

### ❌ "API Token tidak valid"
```
✅ Solusi:
1. Pastikan sudah copy token dengan benar
2. Token harus dimulai dengan "r8_"
3. Tidak ada spasi di awal/akhir token
4. File config.js sudah disimpan
```

### ❌ Website tidak muncul
```
✅ Solusi:
1. Cek apakah menggunakan local server
2. Jangan double-click index.html langsung
3. Gunakan Live Server / Python / PHP
```

### ❌ "Failed to create prediction"
```
✅ Solusi:
1. Cek koneksi internet
2. Cek credit di Replicate account
3. Tunggu beberapa menit, server mungkin sibuk
```

### ❌ Hasil tidak sesuai harapan
```
✅ Solusi:
1. Edit ANIME_PROMPT di config.js
2. Sesuaikan strength (0.5-1.0)
3. Gunakan foto portrait yang lebih jelas
4. Coba lagi dengan prompt berbeda
```

## 📞 Butuh Bantuan?

1. ✅ Baca **README.md** untuk detail lengkap
2. ✅ Cek browser console (F12) untuk error
3. ✅ Baca [Replicate Docs](https://replicate.com/docs)

## 🎉 Selamat Mencoba!

Website Anda sudah siap digunakan! Upload foto dan buat anime art Anda sendiri! ✨

---

**Total waktu setup: ~5 menit** ⏱️

**Biaya: GRATIS** ($10 credit cukup untuk ratusan generate) 💰

**Kesulitan: MUDAH** 🟢