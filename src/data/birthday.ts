/**
 * ─────────────────────────────────────────────────────────────
 *  💗  SEMUA ISI PERSONAL WEBSITE ADA DI SINI.
 *  Cukup edit file ini — tidak perlu menyentuh komponen lain.
 * ─────────────────────────────────────────────────────────────
 */

export type Photo = {
  src: string;
  /** Caption singkat di bawah polaroid + di dalam lightbox. */
  caption: string;
  /** Label kecil, misal "Agustus 2024". Opsional. */
  date?: string;
};

export type Reason = {
  title: string;
  description: string;
  /** Nama icon — lihat src/components/Reasons.tsx untuk daftarnya. */
  icon: "smile" | "heart" | "laugh" | "kindness" | "sparkle" | "you";
};

export const birthday = {
  /* ── Untuk siapa website ini ─────────────────────────────── */
  name: "Allyra",
  nickname: "Sayang",

  /**
   * Format: "YYYY-MM-DD".
   * Hanya bulan + tanggal yang dipakai untuk menghitung ulang tahun
   * berikutnya, jadi tahunnya boleh perkiraan.
   * 👉 Ganti dengan tanggal lahir sebenarnya.
   */
  birthdayDate: "2002-12-17",

  /* ── SEO / judul tab browser ─────────────────────────────── */
  seo: {
    title: "Semesta Kecil untuk Allyra",
    description:
      "Sebuah semesta kecil, dibuat khusus untukmu. Selamat ulang tahun, Sayang. ❤️",
    url: "https://allyra-birthday.vercel.app",
  },

  /* ── Bagian 1 · Intro ────────────────────────────────────── */
  intro: {
    eyebrow: "Untuk ulang tahunmu",
    greeting: "Hei, Allyra.",
    lines: [
      "Sebuah tempat yang aku siapkan dengan penuh cinta, berisi kenangan, harapan, dan hal-hal kecil yang ingin aku persembahkan untukmu.",
      "Karena seseorang seistimewa dirimu pantas mendapatkan sesuatu yang istimewa.",
    ],
    cta: "Buka Kejutannya",
    hint: "lebih seru dengan suara menyala",
  },

  /* ── Bagian 2 · Hero ─────────────────────────────────────── */
  heroTitle: "Selamat Ulang Tahun",
  heroSubtitle:
    "Hari ini, dunia ikut merayakan jiwa indah yang membuat duniaku lebih terang.",
  heroCta: "Mulai",
  scrollLabel: "geser untuk lanjut",

  /* ── Bagian 3 · Hitung mundur ────────────────────────────── */
  countdown: {
    eyebrow: "Hitung mundur menuju ulang tahunmu",
    title: "Menghitung Setiap Detik",
    subtitle: "Sampai semesta merayakanmu sekali lagi.",
    todayMessage: "Hari ini hari spesialmu!",
    labels: { days: "Hari", hours: "Jam", minutes: "Menit", seconds: "Detik" },
    nextLabel: "Perayaan berikutnya",
  },

  /* ── Bagian 4 · Kenangan ─────────────────────────────────── */
  gallery: {
    eyebrow: "Kenangan kecil kita",
    title: "Momen yang Kujaga",
    subtitle:
      "Beberapa momen yang lebih sering kuputar di kepalaku daripada yang kuakui.",
    hint: "ketuk kenangan untuk membukanya",
    photos: [
      {
        src: "/photos/photo-1.jpg",
        caption: "Pertama kali dunia terasa lebih lembut.",
        date: "Awalnya",
      },
      {
        src: "/photos/photo-2.jpg",
        caption: "Tawa yang akan kukenali di mana pun.",
        date: "Selasa biasa",
      },
      {
        src: "/photos/photo-3.jpg",
        caption: "Waktu emas, dan kamu yang lebih bersinar.",
        date: "Musim panas",
      },
      {
        src: "/photos/photo-4.jpg",
        caption: "Obrolan malam yang tak pernah terasa cukup.",
        date: "02.00",
      },
      {
        src: "/photos/photo-5.jpg",
        caption: "Petualangan kecil, kenangan besar.",
        date: "Tempat baru",
      },
      {
        src: "/photos/photo-6.jpg",
        caption: "Tempat favoritku adalah di sebelahmu.",
        date: "Selalu",
      },
    ] satisfies Photo[],
  },

  /* ── Bagian 5 · Surat cinta ──────────────────────────────── */
  letter: {
    eyebrow: "Disegel dengan cinta",
    title: "Surat dari Hatiku",
    hint: "ketuk amplopnya",
    /** Setiap string adalah satu paragraf. Bebas menambah/mengurangi. */
    paragraphs: [
      "Selamat ulang tahun, Sayang.",
      "Aku tidak tahu bagaimana menjelaskan betapa beruntungnya aku punya kamu dalam hidupku. Entah bagaimana, kamu mengubah hari-hari biasa menjadi hari yang paling aku tunggu.",
      "Setiap momen kecil bersamamu menjadi kenangan yang ingin kusimpan selamanya — yang tenang, yang ramai, bahkan yang tidak terjadi apa-apa sama sekali.",
      "Semoga babak baru ini membawamu kebahagiaan, kesempatan-kesempatan indah, dan alasan untuk tersenyum yang tidak ada habisnya. Kamu layak mendapatkan semua hal indah di semesta ini.",
      "Selamat ulang tahun, cintaku. ❤️",
    ],
    closing: "Selalu untukmu,",
  },

  /* ── Bagian 6 · Alasan ───────────────────────────────────── */
  reasonsSection: {
    eyebrow: "Alasan",
    title: "Kenapa Kamu Istimewa",
    subtitle: "Enam dari daftar yang sangat panjang.",
  },
  reasons: [
    {
      icon: "smile",
      title: "Senyummu",
      description:
        "Senyummu punya cara yang tidak adil untuk memperbaiki hari buruk, bahkan sebelum aku selesai menjelaskannya.",
    },
    {
      icon: "heart",
      title: "Hatimu yang Indah",
      description:
        "Kamu peduli dengan sangat dalam dan sangat diam-diam, pada orang-orang yang bahkan tidak menyadarinya. Aku menyadarinya.",
    },
    {
      icon: "laugh",
      title: "Tawamu",
      description:
        "Suara favoritku di dunia ini, dan aku akan dengan senang hati menghabiskan seumur hidup untuk mengusahakannya.",
    },
    {
      icon: "kindness",
      title: "Kebaikanmu",
      description:
        "Kamu membuat orang merasa aman hanya dengan berada di ruangan yang sama. Itu sihir yang langka.",
    },
    {
      icon: "sparkle",
      title: "Hal-Hal Kecilmu",
      description:
        "Cara kamu bersemangat soal hal-hal sepele. Cara kamu mengingat. Cara kamu menjadi dirimu.",
    },
    {
      icon: "you",
      title: "Dirimu Saja",
      description:
        "Tidak perlu alasan. Kalau harus kusebutkan semuanya, aku akan kehabisan kata sebelum kehabisan kamu.",
    },
  ] satisfies Reason[],

  /* ── Bagian 7 · Kejutan terakhir ─────────────────────────── */
  final: {
    eyebrow: "Satu hal lagi",
    title: "Satu Kejutan Kecil Lagi…",
    hint: "ketuk hatinya",
    headline: "Di Semesta Mana Pun, Aku Tetap Memilihmu.",
    lines: [
      "Selamat Ulang Tahun, Allyra.",
      "Untuk lebih banyak tawa, lebih banyak petualangan, dan seumur hidup momen-momen kecil bersama.",
    ],
    signature: "Selalu mendukungmu, Sayang.",
    footer: "Dibuat dengan cinta yang berlebihan.",
  },

  /* ── Musik ───────────────────────────────────────────────── */
  music: {
    file: "/music/our-song.mp3",
    title: "Lagu Kita",
    artist: "untukmu, selalu",
  },

  /* ── Teks antarmuka: label tombol, navigasi, aria-label ──── */
  ui: {
    brand: "semesta kecil",
    nav: {
      home: "Beranda",
      countdown: "Hitung Mundur",
      memories: "Kenangan",
      letter: "Surat",
      reasons: "Alasan",
      final: "Kejutan",
    },
    skipToContent: "Langsung ke konten",
    backToTop: "Kembali ke atas",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    sectionNav: "Navigasi bagian",
    heroHeart: "hati yang menyala",
    playMusic: "Putar musik latar",
    pauseMusic: "Jeda musik latar",
    muteMusic: "Bisukan musik latar",
    unmuteMusic: "Nyalakan suara musik latar",
    nowPlaying: "Sedang diputar",
    playPrompt: "Putar lagu kita",
    openMemory: "Buka kenangan",
    closePhoto: "Tutup foto",
    prevPhoto: "Foto sebelumnya",
    nextPhoto: "Foto berikutnya",
    openLetter: "Buka surat cinta",
    sealAgain: "tutup lagi",
    letterMeta: "DARI HATIKU, UNTUKMU",
    openFinal: "Buka kejutan terakhir",
    playAgain: "ulangi",
    footerLine: "semesta kecil, dibuat untuk",
    footerLink: "kembali ke awal",
    ageSuffix: "tahun",
  },
} as const;
