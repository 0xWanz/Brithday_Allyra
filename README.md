# A Little Universe for Allyra ❤️

A premium, cinematic birthday website — built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion and GSAP.

> `A little universe, made just for you.`

---

## 1. Menjalankan project

```bash
npm install
npm run dev          # http://localhost:3000
```

Build production:

```bash
npm run build
npm run start -- -H 0.0.0.0 -p 3000
```

> Live di Vercel: **https://allyra-birthday.vercel.app**
> Live di VPS: `http://100.109.96.104:3000` (IP Tailscale)

---

## 2. Mengubah semua konten personal

Semua teks, tanggal, foto, musik dan surat ada di **satu file**:

```
src/data/birthday.ts
```

| Yang mau diubah | Key di `birthday.ts` |
| --- | --- |
| Nama & panggilan | `name`, `nickname` |
| Tanggal ulang tahun | `birthdayDate` (`"YYYY-MM-DD"`, bulan & tanggal yang dipakai) |
| Teks intro | `intro.*` |
| Judul & subjudul hero | `heroTitle`, `heroSubtitle` |
| Hitung mundur (di halaman pembuka) | `countdown.*` |
| Galeri + caption | `gallery.photos[]` |
| Surat cinta | `letter.paragraphs[]`, `letter.closing` |
| Alasan sayang | `reasons[]` |
| Final surprise | `final.*` |
| Musik | `music.file`, `music.title` |
| SEO / link preview | `seo.*` |

Contoh mengubah tanggal:

```ts
birthdayDate: "2002-12-17", // ganti ke tanggal asli Allyra
```

> ✅ `seo.url` sudah menunjuk ke domain produksi: `https://allyra-birthday.vercel.app`.
> Kalau nanti pakai domain sendiri, ganti nilai ini supaya preview WhatsApp/IG ikut benar.

---

## 3. Mengganti foto

Taruh 6 foto di `public/photos/` dengan nama:

```
public/photos/photo-1.jpg
public/photos/photo-2.jpg
public/photos/photo-3.jpg
public/photos/photo-4.jpg
public/photos/photo-5.jpg
public/photos/photo-6.jpg
```

- Rasio yang paling pas: **4:5** (contoh 1200 × 1500 px), JPG/WebP.
- Boleh kurang dari 6 — hapus saja entrinya dari `gallery.photos` di `birthday.ts`.
- Caption & label tanggal diatur di array yang sama:

```ts
photos: [
  { src: "/photos/photo-1.jpg", caption: "The first time...", date: "The beginning" },
]
```

Gambar dioptimasi otomatis oleh `next/image` (AVIF/WebP, lazy loading).

---

## 4. Mengganti musik

Ganti file:

```
public/music/our-song.mp3
```

- Format MP3, disarankan 128–192 kbps, durasi bebas (sudah di-loop otomatis).
- Judul yang tampil di player: `music.title` di `birthday.ts`.
- Musik **baru mulai setelah tombol "Open Your Surprise" diklik**, karena browser memblokir autoplay sebelum ada interaksi. Kalau tetap diblokir, player menampilkan tombol play dengan cincin pulsa.

Catatan: file musik bawaan adalah track ambient original yang di-generate lokal (`scripts/gen_music.py`) — bebas dipakai, tapi sebaiknya diganti dengan lagu kalian.

---

## 5. Mengubah surat cinta

```ts
letter: {
  title: "Surat dari Hatiku",
  hint: "ketuk amplopnya",
  paragraphs: [
    "Selamat ulang tahun, Sayang.",
    "Paragraf kedua...",
    "Paragraf ketiga...",
  ],
  closing: "Selalu untukmu,",
}
```

Paragraf pertama otomatis tampil sebagai sapaan italic besar, paragraf terakhir sebagai penutup berwarna rose. Tanda tangan memakai `nickname`.

Label antarmuka (tombol, navigasi, aria-label) ada di blok `ui` pada file yang sama — misalnya `ui.playMusic`, `ui.nav.letter`, `ui.sealAgain`.

---

## 6. Mengubah warna & font

Palet utama ada di dua tempat:

1. `src/app/globals.css` — CSS variables (`--pink`, `--purple`, `--night`, …)
2. `tailwind.config.ts` — token Tailwind (`night`, `rose`, `orchid`, `cream`)

```css
:root {
  --night: #160d1c;
  --pink: #ff8fbe;
  --purple: #a34dce;
  --cream: #fff7fb;
}
```

Font di-self-host di `src/app/fonts/` dan didaftarkan di `src/app/layout.tsx`
(Playfair Display, DM Sans, Sacramento). Ganti file `.ttf` bila ingin font lain.

---

## 7. Struktur project

```text
allyra-birthday/
├── public/
│   ├── photos/            # 6 foto (photo-1…6.jpg)
│   ├── music/             # our-song.mp3
│   ├── icon.png           # app icon 512×512
│   ├── icons/heart.svg    # favicon alternatif
│   ├── og.jpg             # gambar preview sosmed 1200×630
│   └── noise.png          # tekstur grain
├── scripts/
│   ├── gen_assets.py      # generator placeholder foto + og.jpg
│   └── gen_music.py       # generator track ambient
├── src/
│   ├── app/
│   │   ├── layout.tsx     # metadata, font, viewport
│   │   ├── favicon.ico
│   │   ├── page.tsx       # orkestrasi intro → section
│   │   ├── globals.css
│   │   └── fonts/
│   ├── components/
│   │   ├── Intro.tsx
│   │   ├── BirthdayHero.tsx
│   │   ├── IntroCountdown.tsx
│   │   ├── PhotoGallery.tsx
│   │   ├── LoveLetter.tsx
│   │   ├── Reasons.tsx
│   │   ├── FinalSurprise.tsx
│   │   ├── BalloonFlight.tsx
│   │   ├── MusicPlayer.tsx
│   │   ├── ParticleBackground.tsx
│   │   ├── AmbientBackground.tsx
│   │   ├── Navigation.tsx
│   │   ├── GlowingHeart.tsx
│   │   ├── Reveal.tsx
│   │   ├── SectionHeading.tsx
│   │   └── CursorGlow.tsx
│   ├── data/birthday.ts   # ⭐ semua konten personal
│   ├── hooks/useCountdown.ts
│   └── lib/ (kosong, siap dipakai)
├── next.config.ts
├── tailwind.config.ts
└── README.md
```

---

## 8. Deploy ke Vercel

### Lewat GitHub (disarankan)

```bash
git init
git add .
git commit -m "A little universe for Allyra"
git branch -M main
git remote add origin git@github.com:USERNAME/allyra-birthday.git
git push -u origin main
```

Lalu di [vercel.com/new](https://vercel.com/new):

1. Import repository `allyra-birthday`.
2. Framework terdeteksi otomatis (**Next.js**), build command `next build`.
3. Tanpa environment variable, tanpa database.
4. **Deploy** → dapat URL `https://<project>.vercel.app`.

Terakhir, update `seo.url` di `src/data/birthday.ts` ke URL tersebut, commit, push lagi.

### Lewat Vercel CLI

```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

---

## 9. Fitur & catatan teknis

**Section**
1. Halaman pembuka: sapaan + hitung mundur live ke ulang tahun berikutnya (otomatis tahun depan, pesan "Hari ini hari spesialmu!" saat harinya tiba) + tombol untuk lanjut.
2. Hero: nama besar, heart 3D, parallax GSAP ScrollTrigger, scroll cue.
3. Galeri polaroid 6 foto + lightbox (keyboard ←/→, Esc, swipe di mobile).
5. Surat cinta interaktif: amplop 3D, segel lilin, buka/tutup, reveal berurutan.
6. "Why You're So Special": 6 kartu dengan spotlight mengikuti kursor.
7. Final surprise: heart diklik → ledakan confetti (canvas, tanpa dependency) + pesan penutup + tanda tangan.
8. Music player floating: play/pause, mute, progress, collapse saat scroll.

**Kualitas**
- Mobile-first, tanpa horizontal overflow (diuji 320 → 1440 px).
- `prefers-reduced-motion` dihormati (animasi & partikel dimatikan/diperlambat).
- Keyboard & screen-reader: focus ring, aria-label, `inert` saat intro, lightbox `role="dialog"`.
- Canvas partikel dibatasi ~30 fps dan berhenti saat tab tidak aktif.
- Font & gambar di-self-host / dioptimasi, tanpa request eksternal saat runtime.
- Metadata Open Graph + Twitter Card, `noindex` (website privat).

---

## 10. Troubleshooting

| Masalah | Solusi |
| --- | --- |
| Musik tidak bunyi | Klik tombol play di kanan bawah (browser memblokir autoplay). Cek juga volume device. |
| Foto tidak muncul | Pastikan nama file `photo-1.jpg` … dan ada di `public/photos/`. Huruf besar/kecil berpengaruh. |
| Countdown salah tanggal | Perbaiki `birthdayDate` (format `YYYY-MM-DD`). |
| Preview WhatsApp kosong | `seo.url` harus domain asli, lalu deploy ulang + cache-bust link. |
| Animasi terasa berat di HP lama | Kurangi `reasons` atau ganti foto placeholder dengan ukuran ±1200 px. |

---

Dibuat dengan sedikit (banyak) cinta. ❤️
