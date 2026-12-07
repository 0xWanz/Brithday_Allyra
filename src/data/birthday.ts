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
    hint: "ketuk untuk membukanya",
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
    eyebrow: "Dibuat dengan cinta ❤️",
    title: "Surat dari aku",
    hint: "ketuk amplopnya",
    /** Setiap string adalah satu paragraf. Bebas menambah/mengurangi. */
    paragraphs: [
      "Untuk Sayangku, Allyra. ❤️",
      "Hari ini adalah hari kelahiranmu, hari ketika seseorang yang begitu istimewa hadir ke dunia. Aku bersyukur karena dari sekian banyak kemungkinan, semesta mempertemukan aku denganmu.",
      "Terima kasih sudah hadir dalam hidupku. Terima kasih untuk setiap senyum, tawa, cerita, bahkan cemberut kecilmu yang selalu punya cara tersendiri untuk membuatku gemas.",
      "Aku mungkin belum bisa memberikan segala sesuatu yang kamu inginkan, tetapi aku berharap bisa selalu memberikan rasa nyaman, ketulusan, dan kasih sayang yang tidak pernah berkurang.",
      "Di usia barumu ini, aku berdoa semoga semua hal baik selalu menemukan jalan menuju hidupmu. Semoga impianmu satu per satu terwujud, langkahmu selalu dimudahkan, dan hatimu tidak pernah kekurangan alasan untuk bahagia.",
      "Jika suatu hari nanti dunia terasa melelahkan, semoga kamu selalu ingat bahwa ada aku yang ingin menjadi tempatmu pulang, tempatmu bercerita, dan seseorang yang akan selalu mendukungmu.",
      "Aku tidak tahu berapa banyak ulang tahun yang akan kita rayakan bersama, tetapi aku berharap bisa berada di sisimu untuk merayakan lebih banyak hari istimewa seperti ini.",
      "Selamat bertambah usia, Sayang.",
      "Tetaplah menjadi Allyra yang ceria, manis, dan menggemaskan. Jangan pernah berubah menjadi seseorang yang bukan dirimu.",
      "I love you, more than words can say. ❤️",
      "With all my love.",
    ],
    closing: "Untukmu,",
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
        "Ada sesuatu dari senyummu yang selalu berhasil membuat hariku lebih indah. Bahkan di hari terburukku, senyummu selalu menjadi alasanku untuk kembali bahagia.",
    },
    {
      icon: "heart",
      title: "Hatimu yang Indah",
      description:
        "Aku jatuh hati bukan hanya pada siapa dirimu, tetapi juga pada ketulusan dan kelembutan hatimu. Ada begitu banyak hal indah darimu yang mungkin tak kamu sadari, tetapi selalu aku syukuri.",
    },
    {
      icon: "laugh",
      title: "Tawamu",
      description:
        "Aku suka mendengar tawamu, melihat matamu berbinar, dan menyaksikan kebahagiaanmu. Jika boleh memilih, aku ingin menjadi salah satu alasan di balik tawa itu selamanya.",
    },
    {
      icon: "kindness",
      title: "Kebaikanmu",
      description:
        "Cara kamu memperlakukan orang lain, perhatian kecilmu, dan ketulusanmu membuatku semakin yakin bahwa aku telah mengenal seseorang yang begitu istimewa.",
    },
    {
      icon: "sparkle",
      title: "Hal-Hal Kecilmu",
      description:
        "Mulai dari caramu bercerita, kebiasaan kecilmu, hingga saat kamu cemberut tanpa alasan. Entah bagaimana, hal-hal sederhana darimu selalu berhasil membuatku jatuh cinta lagi.",
    },
    {
      icon: "you",
      title: "Dirimu, Allyra",
      description:
        "Aku tidak mencintaimu karena kamu sempurna. Aku mencintaimu karena kamu adalah kamu. Dengan segala kelebihan, kekurangan, dan hal-hal kecil yang membuatmu berbeda dari siapa pun.",
    },
  ] satisfies Reason[],

  /* ── Bagian 7 · Kejutan terakhir ─────────────────────────── */
  final: {
    eyebrow: "Dari hati yang paling dalam",
    title: "Sebuah Janji Kecil Untukmu…",
    hint: "ketuk hatinya",
    headline: "Jika Harus Mengulang Semuanya, Aku Tetap Memilihmu.",
    lines: [
      "Selamat Ulang Tahun, Allyra, Sayangku.",
      "Semoga kita masih punya banyak waktu untuk tertawa bersama, melewati hari-hari sederhana, menciptakan kenangan baru, dan merayakan lebih banyak ulang tahun bersama.",
    ],
    signature: "Dengan seluruh cinta, untukmu selamanya.",
    footer: "Satu hati, satu cerita, dan kamu yang selalu aku pilih.",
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
