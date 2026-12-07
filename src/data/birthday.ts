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
  name: "Allyra♡",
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
    title: "Sebuah Kejutan Kecil Untuk Sayangku ♡",
    description:
      "Sebuah semesta kecil, dibuat khusus untukmu. Selamat ulang tahun, Sayang. ❤️",
    url: "https://allyra-birthday.vercel.app",
  },

  /* ── Bagian 1 · Intro ────────────────────────────────────── */
  intro: {
    eyebrow: "Sebuah Kejutan Kecil ♡",
    greeting: "Untuk {name} Ku Tersayang.",
    lines: [
      "Semoga setiap hal kecil di dalamnya bisa membuat kamu tersenyum.",
      "Dengan kasih sayang, untuk kamu. ♡",
    ],
    cta: "Buka Kejutannya",
    hint: "lebih seru dengan suara menyala",
  },

  /* ── Bagian 2 · Hero ─────────────────────────────────────── */
  heroTitle: "Selamat Ulang Tahun Sayangku",
  heroSubtitle:
    "Hari ini adalah hari kelahiranmu, hari di mana seseorang yang begitu istimewa hadir ke dunia.",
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
    eyebrow: "Untuk Kamu Sayangku",
    title: "Tetaplah menjadi dirimu yang indah.",
    subtitle:
      "Aku berharap bisa terus menemanimu, merayakan banyak ulang tahun berikutnya, dan menciptakan lebih banyak cerita bersama.",
    hint: "ketuk kenangan untuk membukanya",
    photos: [
      {
        src: "/photos/photo-1.jpg",
        caption: "Jangan pernah kehilangan senyum indahmu, Sayang.",
        date: "Senyum favoritku",
      },
      {
        src: "/photos/photo-2.jpg",
        caption: "Semoga setiap langkahmu selalu dipenuhi kebahagiaan",
        date: "Hari yang indah",
      },
      {
        src: "/photos/photo-3.jpg",
        caption: "Semoga setiap langkahmu selalu membawa kebahagiaan.",
        date: "Tentang kita",
      },
      {
        src: "/photos/photo-4.jpg",
        caption: "Betapa beruntungnya aku bisa mengenal dan memilikimu.",
        date: "Tentang kita",
      },
      {
        src: "/photos/photo-5.jpg",
        caption: "Di mataku, kamu selalu menjadi seseorang yang istimewa.",
        date: "My favorite person",
      },
      {
        src: "/photos/photo-6.jpg",
        caption: "Semoga semua doa baikmu menemukan jalannya.",
        date: "A little wish",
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
    file: "/music/honeybee.mp3",
    title: "Honeybee",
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
