# 🚀 Portfolio Next.js — Andi Pratama

Web portofolio profesional dengan Next.js 14, Anime.js, dark/light mode,
loading screen animasi, dan panel admin lengkap di `/admin`.

---

## ⚡ LANGKAH INSTALASI (5 menit)

### 1. Pastikan sudah install Node.js

Cek dengan perintah ini di terminal:
```bash
node -v
```
Harus muncul versi **v18 atau lebih baru**.
Belum ada? Download di: https://nodejs.org

---

### 2. Extract & masuk ke folder project

```bash
# Extract ZIP yang sudah kamu download
# Lalu masuk ke folder:
cd portfolio-nextjs
```

---

### 3. Install semua dependencies

```bash
npm install
```

Tunggu sampai selesai (biasanya 1–2 menit).

---

### 4. Jalankan di local (development)

```bash
npm run dev
```

Buka browser, akses: **http://localhost:3000**

---

### 5. Akses Admin Panel

Buka: **http://localhost:3000/admin**

Login dengan:
- **Username:** `admin`
- **Password:** `admin123`

> ⚠️ Ganti password di `app/admin/page.tsx` baris yang ada `"admin123"` sebelum deploy!

---

## 🛠 CARA EDIT KONTEN

### Cara 1: Via Admin Panel (Termudah)
Buka `/admin` → login → edit apapun dari sana.

### Cara 2: Edit langsung di kode
Edit file `lib/data.ts` dan ubah nilai di `defaultData`.

---

## 🌐 CARA DEPLOY (Gratis di Vercel)

### Opsi A — Vercel (Paling Mudah)

1. Push project ke GitHub:
```bash
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/USERNAME/repo-kamu.git
git push -u origin main
```

2. Buka https://vercel.com → Sign in dengan GitHub
3. Klik **"New Project"** → Import repo kamu
4. Klik **Deploy** — selesai! 🎉

### Opsi B — Build manual

```bash
npm run build
npm start
```

---

## 📁 STRUKTUR PROJECT

```
portfolio-nextjs/
├── app/
│   ├── layout.tsx          ← Root layout (font, metadata)
│   ├── page.tsx            ← Halaman utama portofolio
│   ├── globals.css         ← Semua style + CSS variables
│   └── admin/
│       └── page.tsx        ← Admin dashboard
├── components/
│   ├── Loader.tsx          ← Loading screen animasi
│   ├── Navbar.tsx          ← Navigasi + theme toggle
│   ├── Hero.tsx            ← Section hero
│   ├── About.tsx           ← Section tentang + counter
│   ├── Projects.tsx        ← Grid proyek
│   ├── Experience.tsx      ← Timeline karier
│   └── Contact.tsx         ← Form kontak + links
├── lib/
│   ├── data.ts             ← Semua data & types
│   └── store.ts            ← Global state (React Context)
├── package.json
├── next.config.js
└── tsconfig.json
```

---

## 🎨 CARA GANTI WARNA TEMA

Edit variabel di `app/globals.css`:

```css
:root {
  --accent:  #7c6dfa;   /* Warna utama (ungu) */
  --accent2: #a78bfa;   /* Warna sekunder */
  --accentg: #4ade80;   /* Warna hijau aksen */
}
```

---

## 🔐 CARA GANTI PASSWORD ADMIN

Buka `app/admin/page.tsx`, cari baris:
```typescript
if (user === "admin" && pass === "admin123") {
```
Ganti `"admin"` dan `"admin123"` dengan username & password kamu.

---

## 📦 DEPENDENCIES

| Package    | Versi  | Fungsi                    |
|------------|--------|---------------------------|
| next       | 14.x   | Framework React           |
| react      | 18.x   | UI library                |
| animejs    | 3.2.x  | Animasi smooth & gacor    |
| typescript | 5.x    | Type safety               |

---

Dibuat dengan ❤️ — Balikpapan, Kalimantan Timur 🇮🇩
