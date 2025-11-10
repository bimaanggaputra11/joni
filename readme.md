# 🎨 AI Anime Generator

Website generator gambar berbasis AI yang mengubah foto Anda menjadi anime wanita style menggunakan Replicate API & Stable Diffusion.

## ✨ Fitur

- ✅ Upload foto (drag & drop atau button)
- ✅ Preview gambar sebelum generate
- ✅ Real-time processing dengan loading animation
- ✅ Hasil anime berkualitas tinggi
- ✅ Download hasil gambar
- ✅ Responsive design untuk mobile & desktop
- ✅ Error handling yang baik

## 📁 Struktur File

```
anime-generator/
├── index.html          # Halaman utama
├── css/
│   └── style.css      # Styling
├── js/
│   ├── config.js      # Konfigurasi & API Token
│   ├── api.js         # Logic Replicate API
│   └── main.js        # Logic utama aplikasi
└── README.md          # Dokumentasi ini
```

## 🚀 Cara Setup

### 1. Daftar Akun Replicate

1. Buka [https://replicate.com](https://replicate.com)
2. Klik **Sign Up** (atau login dengan GitHub)
3. Verifikasi email Anda
4. Anda akan dapat **$10 free credit** untuk mencoba

### 2. Dapatkan API Token

1. Login ke Replicate
2. Buka [https://replicate.com/account/api-tokens](https://replicate.com/account/api-tokens)
3. Klik **Create token**
4. Copy token yang dihasilkan (format: `r8_xxxxx...`)

### 3. Setup Project

1. Download semua file project ini
2. Buka file `js/config.js`
3. Ganti API token:

```javascript
const CONFIG = {
    REPLICATE_API_TOKEN: 'r8_xxxxx...', // PASTE TOKEN ANDA DI SINI!
    // ... konfigurasi lainnya
};
```

### 4. Jalankan Website

**Opsi A: Live Server (Recommended)**
1. Install extension "Live Server" di VS Code
2. Klik kanan pada `index.html`
3. Pilih "Open with Live Server"

**Opsi B: Python Simple Server**
```bash
# Python 3
python -m http.server 8000

# Buka browser: http://localhost:8000
```

**Opsi C: PHP Built-in Server**
```bash
php -S localhost:8000

# Buka browser: http://localhost:8000
```

**Opsi D: Langsung buka file**
- Double click `index.html` (mungkin ada CORS issues)

## 📖 Cara Menggunakan

1. **Buka website** di browser
2. **Upload foto** dengan cara:
   - Klik "Choose File" atau
   - Drag & drop gambar ke area upload
3. **Preview foto** akan muncul
4. Klik **"Generate Anime Version"**
5. Tunggu **20-30 detik** (proses AI)
6. **Hasil anime** akan ditampilkan side-by-side dengan foto original
7. Klik **"Download Result"** untuk menyimpan
8. Klik **"Generate New"** untuk membuat lagi

## 🎨 Kustomisasi Prompt

Anda bisa mengubah style anime dengan edit prompt di `js/config.js`:

```javascript
// Contoh prompt untuk berbagai style
ANIME_PROMPT: `anime style, beautiful anime girl, highly detailed portrait...`,

// Atau coba style lain:
// Style Studio Ghibli
ANIME_PROMPT: `studio ghibli style, miyazaki inspired, soft watercolor...`,

// Style Makoto Shinkai
ANIME_PROMPT: `makoto shinkai style, your name inspired, cinematic lighting...`,

// Style Manga Black & White
ANIME_PROMPT: `manga style, black and white, ink drawing, shoujo manga...`,
```

### Settings Lanjutan

```javascript
SETTINGS: {
    num_inference_steps: 50,    // 20-100 (lebih tinggi = lebih detail, lebih lama)
    guidance_scale: 7.5,        // 5-15 (seberapa kuat mengikuti prompt)
    strength: 0.75              // 0.5-1.0 (seberapa kuat transformasi)
}
```

## 💰 Biaya & Limit

### Free Credit
- $10 credit gratis saat daftar
- Cukup untuk ~500-1000 generate

### Harga per Generate
- **~$0.002 - $0.01** per gambar
- Tergantung model dan settings
- Track usage di: [https://replicate.com/account](https://replicate.com/account)

### Tips Hemat Credit
1. Test dengan gambar kecil dulu
2. Gunakan `num_inference_steps: 30-40` untuk testing
3. Monitor usage di dashboard Replicate

## 🔧 Troubleshooting

### ❌ Error: "API Token tidak valid"
**Solusi:**
- Pastikan sudah ganti token di `js/config.js`
- Token harus dimulai dengan `r8_`
- Copy ulang dari Replicate, pastikan tidak ada spasi

### ❌ Error: "Failed to create prediction"
**Solusi:**
- Cek koneksi internet
- Pastikan credit masih ada di akun Replicate
- Cek di [https://replicate.com/account](https://replicate.com/account)

### ❌ CORS Error
**Solusi:**
- Jangan buka file langsung (double click)
- Gunakan local server (Live Server, Python, PHP)

### ❌ "Prediction timeout"
**Solusi:**
- Server Replicate sedang sibuk
- Coba lagi beberapa saat
- Gunakan gambar lebih kecil (max 2MB)

### ❌ Hasil gambar tidak sesuai
**Solusi:**
- Edit prompt di `config.js`
- Sesuaikan `strength` (0.5-1.0)
- Gunakan foto portrait yang jelas

## 🌐 Deploy Online

### Netlify (Gratis)
1. Push code ke GitHub
2. Login ke [Netlify](https://netlify.com)
3. "New site from Git"
4. Select repository
5. Deploy!

⚠️ **PENTING:** Jangan commit API token ke GitHub!
- Gunakan environment variables
- Atau input token via form di website

### Vercel (Gratis)
1. Push ke GitHub
2. Login ke [Vercel](https://vercel.com)
3. Import repository
4. Deploy!

## 🔐 Security Notes

⚠️ **JANGAN** commit API token ke repository public!

**Solusi:**
1. Tambahkan `js/config.js` ke `.gitignore`
2. Atau gunakan environment variables
3. Atau buat form input untuk token

## 📚 Resources

- [Replicate Documentation](https://replicate.com/docs)
- [Replicate API Reference](https://replicate.com/docs/reference/http)
- [Model yang digunakan](https://replicate.com/tencentarc/gfpgan)
- [Stable Diffusion Prompt Guide](https://stable-diffusion-art.com/prompt-guide/)

## 🎯 Alternative Models

Anda bisa coba model lain dengan ganti `MODEL_VERSION` di `config.js`:

```javascript
// Anime style generator
MODEL_VERSION: 'cjwbw/anything-v3-better-vae:...',

// Face restoration (untuk enhance wajah)
MODEL_VERSION: 'tencentarc/gfpgan:...',

// Waifu Diffusion (anime specific)
MODEL_VERSION: 'cjwbw/waifu-diffusion:...',
```

List model anime: [https://replicate.com/collections/anime](https://replicate.com/collections/anime)

## 📞 Support

Jika ada pertanyaan atau issue:
1. Cek troubleshooting di atas
2. Baca [Replicate Docs](https://replicate.com/docs)
3. Cek console browser (F12) untuk error details

## 📝 License

Free to use untuk personal & commercial project.

---

**Happy Generating! 🎨✨**

Dibuat dengan ❤️ menggunakan Replicate AI & Stable Diffusion