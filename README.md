# QLC Buddy: 250 Questions for Your 20s

**QLC Buddy** (Quarter-Life Crisis Buddy) adalah aplikasi refleksi diri minimalis yang dirancang untuk membantu individu di usia 20-an menavigasi fase *quarter-life crisis*. Aplikasi ini menyediakan 250 pertanyaan transformatif untuk mendorong kejujuran radikal dan pertumbuhan personal.

![quick-demo](./assets/quick-demo.gif)

---

## 🚀 Tech Stack

Aplikasi ini dibangun dengan fokus pada performa yang ringan dan antarmuka yang bersih:

* **Frontend**: React.js (Vite)
* **Styling**: Tailwind CSS & Custom CSS (System-ui & Serif fonts)
* **Icons**: Lucide React
* **Data**: JSON-based questions

---

## 🛠️ Fitur Utama

* **250 Questions Library**: Rangkaian pertanyaan mendalam yang dikategorikan untuk refleksi harian.
* **Minimalist Writing Space**: Area menulis yang bebas gangguan dengan tipografi serif yang nyaman untuk mata.
* **Interaction Scheme**: Alur bantuan AI yang membantu pengguna memberikan konteks atau petunjuk saat merasa buntu dalam menjawab.
* **Progress Tracking**: Melacak sejauh mana perjalanan refleksi Anda telah berjalan.
* **Responsive Cards**: Antarmuka beranda menggunakan sistem grid yang adaptif untuk berbagai ukuran layar.

---

## 📖 Panduan Penggunaan

### Prasyarat

Pastikan Anda sudah menginstal **Node.js** dan **npm** di sistem Anda (Ubuntu/Windows).

### Instalasi

1. Clone repositori ini:

    ```bash
    git clone https://github.com/username/qlc-buddy.git
    cd qlc-buddy
    ```

2. Instal dependensi:

    ```bash
    npm install
    ```

3. Jalankan aplikasi di mode pengembangan:

    ```bash
    npm run dev
    ```

**Catatan**:

* Pastikan bahwa anda telah memiliki `.env` di root dengan isi file (contoh):

```conf
VITE_API_GEMINI_KEY=...
VITE_GEMINI_MODEL=gemini-2.5-flash
```

* struktur file

```log
bostang@lenovo-thinkpad-x1:~/Documents/Personal/Personal/quarter_life_crisis_buddy/qlc-buddy$ tree -L 1 -a
.
├── docs
├── .env
├── eslint.config.js
├── .git
├── .gitignore
├── index.html
├── LICENSE
├── node_modules
├── package.json
├── package-lock.json
├── public
├── README.md
├── src
└── vite.config.js

6 directories, 9 files
bostang@lenovo-thinkpad-x1:~/Documents/Personal/Personal/quarter_life_crisis_buddy/qlc-buddy$ tree src
src
├── App.css
├── App.jsx
├── assets
│   ├── hero.png
│   ├── react.svg
│   └── vite.svg
├── components
│   ├── AIAssistant.jsx
│   ├── FloatingControls.jsx
│   ├── Navbar.jsx
│   └── NavigationMenu.jsx
├── data
│   └── questions.json
├── index.css
├── main.jsx
├── pages
│   ├── CreditPage.jsx
│   ├── IntroductionPage.jsx
│   ├── LandingPage.jsx
│   └── ReflectionPage.jsx
└── services
    └── aiService.js

6 directories, 17 files
```

### Struktur Navigasi

* **Landing Page**: Gerbang utama untuk memulai perjalanan atau membaca pengantar.
* **Introduction**: Penjelasan mengenai filosofi di balik 250 pertanyaan.
* **Reflection Space**: Panel utama untuk menjawab pertanyaan dan berinteraksi dengan bantuan AI.
* **Credit Page**: Atribusi kepada penulis asli buku "250 Questions That Will Change Your Life".

---

## 🎨 Standar Desain

Aplikasi ini mengikuti prinsip desain minimalis dengan palet warna khusus:

* **Background**: `#FFFDF5` (Creamy White)
* **Accent**: `#E9C46A` (Muted Gold)
* **Typography**: Kombinasi 'Inter' untuk fungsionalitas dan 'Playfair Display' untuk refleksi.

---

## 📜 Atribusi & Lisensi

Kumpulan pertanyaan dalam aplikasi ini bersumber dari buku **"250 Questions That Will Change Your Life"**. Sangat disarankan untuk memiliki buku aslinya sebagai bentuk dukungan kepada penulis.

---
*Dibuat oleh Bostang untuk pertumbuhan personal yang lebih terarah.*
