# 🚀 Portfolio — Ahmad Yoga Ferdiansyah

> Personal portfolio website with cosmic purple aesthetic, glassmorphism UI, and full micro-interactions.

---

## 📁 File Structure

```
portfolio-yoga/
│
├── index.html              ← Halaman utama
├── 404.html                ← Halaman not found
├── README.md
│
└── assets/
    ├── css/
    │   └── style.css       ← Semua styling + animasi
    │
    ├── js/
    │   ├── config.js       ← ⭐ EDIT KONTEN DI SINI
    │   ├── main.js         ← Logic utama
    │   └── cursor.js       ← Custom cursor
    │
    └── img/
        ├── profile.jpg     ← Foto profil (ganti di sini)
        ├── og-image.jpg    ← Open Graph image
        └── projects/
            ├── nexproject.jpg
            ├── bodybase.jpg
            └── rideeasy.jpg
```

---

## ✏️ Cara Update Konten

**Semua data ada di `assets/js/config.js`** — tidak perlu ubah HTML/CSS.

### Ganti Foto Profil
1. Rename foto kamu menjadi `profile.jpg`
2. Simpan ke `assets/img/profile.jpg`
3. Reload browser — selesai!

### Tambah Project Baru
Buka `config.js`, tambahkan object ke array `projects`:
```js
{
  id: "nama-project",
  title: "Nama Project",
  subtitle: "Subtitle Singkat",
  description: "Deskripsi project...",
  tech: ["Laravel", "Flutter"],
  category: "web",         // "web" | "mobile"
  image: "assets/img/projects/nama.jpg",
  github: "https://github.com/...",
  demo: "https://...",     // null jika belum ada
  featured: true,          // tampil badge "Featured"
}
```

### Ganti CV
1. Simpan CV sebagai `assets/cv-yoga.pdf`
2. Di `config.js`, ubah `cvUrl: "assets/cv-yoga.pdf"`

### Tambah Social Media
Di `config.js`, tambahkan ke array `socials`:
```js
{ name: "Twitter", icon: "fab fa-twitter", url: "https://twitter.com/...", color: "#1da1f2" }
```

---

## ✨ Features

| Feature | Status |
|---------|--------|
| Dark / Light Mode | ✅ |
| Smooth Scroll | ✅ |
| Scroll Progress Bar | ✅ |
| Reveal Animation | ✅ |
| Typing Effect (Hero) | ✅ |
| Loading Screen | ✅ |
| Custom Cursor | ✅ |
| Floating Social Buttons | ✅ |
| Scroll To Top | ✅ |
| Project Filter | ✅ |
| Image Lightbox / Preview | ✅ |
| Button Ripple | ✅ |
| Stat Counter Animation | ✅ |
| Responsive (Mobile) | ✅ |
| Lazy Loading Image | ✅ |
| SEO Meta Tags | ✅ |
| Open Graph | ✅ |
| JSON-LD Structured Data | ✅ |
| 404 Page | ✅ |
| Modular Config | ✅ |

---

## 🚀 Deploy

### GitHub Pages
1. Push semua file ke repo `username.github.io`
2. Enable GitHub Pages di Settings → Pages
3. Website live di `https://username.github.io`

### Netlify
1. Drag & drop folder ke netlify.com/drop
2. Done! Dapat custom domain gratis.

---

## 🛠️ Tech Stack

- HTML5 Semantic
- CSS3 (Custom Properties, Grid, Flexbox, Animations)
- Vanilla JavaScript (ES6+)
- Font Awesome 6
- Google Fonts (Space Grotesk, Syne, JetBrains Mono)

---

Made with ❤️ by Ahmad Yoga Ferdiansyah
