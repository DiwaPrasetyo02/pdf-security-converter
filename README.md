# 🛡️ PDF Security Converter

[![GitHub stars](https://img.shields.io/github/stars/yourusername/pdf-security-converter?style=social)](https://github.com/yourusername/pdf-security-converter)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/pdf-security-converter?style=social)](https://github.com/yourusername/pdf-security-converter)
[![GitHub license](https://img.shields.io/github/license/yourusername/pdf-security-converter)](https://github.com/yourusername/pdf-security-converter/blob/main/LICENSE)

Web application untuk mengkonversi PDF ke image dan kembali ke PDF untuk melindungi konten dari inspect dan mark. Aplikasi ini menggunakan teknologi client-side untuk memastikan privasi dan keamanan dokumen Anda.

## 🌟 Demo

[🔗 Live Demo](https://yourusername.github.io/pdf-security-converter/) | [📖 Documentation](https://github.com/yourusername/pdf-security-converter/wiki)

## 🚀 Fitur Utama

- **🔒 Keamanan Maksimal**: Konten PDF diubah menjadi image, tidak bisa di-copy text
- **📱 Responsive Design**: Bekerja sempurna di desktop dan mobile
- **🎨 Drag & Drop**: Upload file dengan mudah menggunakan drag & drop
- **⚙️ Kustomisasi**: Pilih format image (PNG/JPEG), kualitas, dan DPI
- **👁️ Preview**: Lihat preview image sebelum download
- **📦 Batch Processing**: Menangani file PDF besar (100+ halaman)
- **🛡️ Privacy First**: Semua proses dilakukan di browser, tidak ada data yang dikirim ke server

## 🔒 Keamanan

- ✅ **Anti-Copy**: Konten PDF diubah menjadi image, tidak bisa di-copy text
- ✅ **Anti-Inspect**: Tidak bisa di-inspect element atau di-mark
- ✅ **Hak Cipta**: Melindungi dokumen sensitif dan berhak cipta
- ✅ **Privacy**: Semua proses dilakukan di browser lokal
- ✅ **No Server**: Tidak ada data yang dikirim ke server eksternal

## 🛠️ Teknologi

- **HTML5** - Struktur aplikasi modern
- **CSS3** - Styling dengan gradient dan animasi
- **JavaScript ES6+** - Logika aplikasi asinkron
- **PDF.js** - Library untuk membaca dan render PDF
- **jsPDF** - Library untuk membuat PDF dari image
- **HTML2Canvas** - Konversi canvas ke image

## 📁 Struktur Project

```
pdf-security-converter/
├── index.html              # File HTML utama
├── styles.css              # File CSS untuk styling
├── script.js               # File JavaScript untuk logika
├── .gitignore              # Git ignore file
├── README.md               # Dokumentasi
└── LICENSE                 # Lisensi MIT
```

## 🚀 Quick Start

### 1. Clone Repository
```bash
git clone https://github.com/DiwaPrasetyo02/pdf-security-converter.git
cd pdf-security-converter
```

### 2. Buka di Browser
```bash
# Buka file index.html di browser
open index.html
# atau
start index.html
```

### 3. Gunakan Aplikasi
1. Drag & drop file PDF ke area upload
2. Atur pengaturan (format, kualitas, DPI)
3. Tunggu proses konversi selesai
4. Download hasil (images atau PDF terlindungi)

## ⚙️ Pengaturan Optimal

### Untuk File Kecil (< 20 halaman)
- **Format**: PNG
- **Kualitas**: 80-100%
- **DPI**: 300

### Untuk File Besar (> 50 halaman)
- **Format**: JPEG
- **Kualitas**: 60-70%
- **DPI**: 150

### Untuk File Sangat Besar (> 100 halaman)
- **Format**: JPEG
- **Kualitas**: 40-60%
- **DPI**: 150

## 📱 Kompatibilitas Browser

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 60+ | ✅ Fully Supported |
| Firefox | 55+ | ✅ Fully Supported |
| Safari | 12+ | ✅ Fully Supported |
| Edge | 79+ | ✅ Fully Supported |
| Mobile | Latest | ✅ Responsive |

## 🎯 Use Cases

- **📄 Dokumen Sensitif**: Melindungi dokumen rahasia dari copy-paste
- **©️ Hak Cipta**: Mencegah penyalinan konten berhak cipta
- **📊 Presentasi**: Mengamankan slide presentasi
- **💰 Laporan**: Melindungi laporan keuangan dan data penting
- **📚 E-book**: Mengamankan konten digital
- **🎓 Pendidikan**: Melindungi materi pembelajaran

## 🐛 Troubleshooting

### ❌ PDF tidak bisa dibuka
- Pastikan file PDF tidak rusak
- Coba dengan file PDF yang lebih kecil
- Periksa konsol browser untuk error

### ❌ Kualitas image rendah
- Tingkatkan pengaturan DPI
- Gunakan format PNG
- Tingkatkan kualitas slider

### ❌ Proses lambat/freeze
- Kurangi DPI untuk file besar
- Tutup tab browser lain
- Gunakan browser terbaru
- Gunakan pengaturan optimal untuk file besar

### ❌ Error "String Length"
- Gunakan format JPEG untuk file besar
- Kurangi kualitas image
- Gunakan DPI 150 untuk file >50 halaman

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:

1. Fork repository ini
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 👨‍💻 Author

**Your Name**
- GitHub: [@yourusername](https://github.com/yourusername)
- Email: your.email@example.com

## 🙏 Acknowledgments

- [PDF.js](https://mozilla.github.io/pdf.js/) - PDF rendering library
- [jsPDF](https://github.com/parallax/jsPDF) - PDF generation library
- [HTML2Canvas](https://html2canvas.hertzen.com/) - Canvas to image conversion

## 📊 Project Stats

![GitHub repo size](https://img.shields.io/github/repo-size/yourusername/pdf-security-converter)
![GitHub language count](https://img.shields.io/github/languages/count/yourusername/pdf-security-converter)
![GitHub top language](https://img.shields.io/github/languages/top/yourusername/pdf-security-converter)
![GitHub last commit](https://img.shields.io/github/last-commit/yourusername/pdf-security-converter)

---

**Dibuat dengan ❤️ untuk melindungi dokumen digital Anda**

⭐ **Jika project ini membantu Anda, berikan star di GitHub!**
