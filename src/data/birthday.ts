/**
 * ─────────────────────────────────────────────────────────────
 *  💗  ALL THE PERSONAL CONTENT OF THE WEBSITE LIVES HERE.
 *  Edit this file only — no need to touch any component.
 * ─────────────────────────────────────────────────────────────
 */

export type Photo = {
  src: string;
  /** Short caption shown under the polaroid + inside the lightbox. */
  caption: string;
  /** Little label, e.g. "August 2024". Optional. */
  date?: string;
};

export type Reason = {
  title: string;
  description: string;
  /** Icon name — see src/components/Reasons.tsx for the available set. */
  icon:
    | "smile"
    | "heart"
    | "laugh"
    | "kindness"
    | "sparkle"
    | "you";
};

export const birthday = {
  /* ── Who is this for ─────────────────────────────────────── */
  name: "Allyra",
  nickname: "Sayang",

  /**
   * Format: "YYYY-MM-DD".
   * Only the month + day are used to compute the next birthday,
   * so the year can be approximate.
   * 👉 Change this to her real birthday.
   */
  birthdayDate: "2004-12-14",

  /* ── SEO / browser tab ───────────────────────────────────── */
  seo: {
    title: "A Little Universe for Allyra",
    description:
      "A little universe, made just for you. Happy birthday, Sayang. ❤️",
    url: "https://allyra-birthday.vercel.app",
  },

  /* ── Section 1 · Intro ───────────────────────────────────── */
  intro: {
    greeting: "Hey, Allyra.",
    lines: ["I made a little corner of the universe just for you."],
    cta: "Open Your Surprise",
    hint: "best experienced with sound on",
  },

  /* ── Section 2 · Hero ────────────────────────────────────── */
  heroTitle: "Happy Birthday",
  heroSubtitle:
    "Today, the world gets to celebrate the beautiful soul that makes my world brighter.",
  scrollLabel: "scroll to explore",

  /* ── Section 3 · Countdown ───────────────────────────────── */
  countdown: {
    eyebrow: "The countdown",
    title: "Counting Every Second",
    subtitle:
      "Until the universe celebrates you all over again.",
    todayMessage: "Today is your special day!",
    labels: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
  },

  /* ── Section 4 · Memories ────────────────────────────────── */
  gallery: {
    eyebrow: "Our little memories",
    title: "Moments I Keep",
    subtitle:
      "A handful of moments I replay in my head more often than I admit.",
    photos: [
      {
        src: "/photos/photo-1.jpg",
        caption: "The first time the world felt softer.",
        date: "The beginning",
      },
      {
        src: "/photos/photo-2.jpg",
        caption: "That laugh I'd recognize anywhere.",
        date: "A random Tuesday",
      },
      {
        src: "/photos/photo-3.jpg",
        caption: "Golden hour, and you outshining it.",
        date: "Summer",
      },
      {
        src: "/photos/photo-4.jpg",
        caption: "Late talks that never felt late enough.",
        date: "2 a.m.",
      },
      {
        src: "/photos/photo-5.jpg",
        caption: "Little adventures, big memories.",
        date: "Somewhere new",
      },
      {
        src: "/photos/photo-6.jpg",
        caption: "My favorite place is next to you.",
        date: "Always",
      },
    ] satisfies Photo[],
  },

  /* ── Section 5 · Love letter ─────────────────────────────── */
  letter: {
    eyebrow: "Sealed with love",
    title: "A Letter From My Heart",
    hint: "tap the envelope",
    /** Each string is one paragraph. Add or remove freely. */
    paragraphs: [
      "Happy birthday, Sayang.",
      "I don't know how to describe how lucky I am to have you in my life. Somehow you turned ordinary days into the ones I look forward to the most.",
      "Every little moment with you becomes a memory I want to keep forever — the quiet ones, the loud ones, the ones where nothing happens at all.",
      "I hope this new chapter brings you happiness, beautiful opportunities, and endless reasons to smile. You deserve all the beautiful things in this universe.",
      "Happy birthday, my love. ❤️",
    ],
    closing: "Always yours,",
  },

  /* ── Section 6 · Reasons ─────────────────────────────────── */
  reasonsSection: {
    eyebrow: "Reasons",
    title: "Why You're So Special",
    subtitle: "Six of a very long list.",
  },
  reasons: [
    {
      icon: "smile",
      title: "Your Smile",
      description:
        "It has this unfair way of fixing a bad day before I even finish explaining it.",
    },
    {
      icon: "heart",
      title: "Your Beautiful Heart",
      description:
        "You care so deeply, so quietly, about people who never even notice. I notice.",
    },
    {
      icon: "laugh",
      title: "Your Laugh",
      description:
        "My favorite sound in the world, and I'd happily spend a lifetime earning it.",
    },
    {
      icon: "kindness",
      title: "Your Kindness",
      description:
        "You make people feel safe just by being in the same room. That's a rare kind of magic.",
    },
    {
      icon: "sparkle",
      title: "Your Little Things",
      description:
        "The way you get excited over tiny things. The way you remember. The way you are.",
    },
    {
      icon: "you",
      title: "Simply You",
      description:
        "No reason needed. If I had to list everything, I'd run out of words before I ran out of you.",
    },
  ] satisfies Reason[],

  /* ── Section 7 · Final surprise ──────────────────────────── */
  final: {
    eyebrow: "One more thing",
    title: "One More Little Surprise…",
    hint: "tap the heart",
    headline: "In Every Universe, I'd Still Choose You.",
    lines: [
      "Happy Birthday, Allyra.",
      "Here's to more laughter, more adventures, and a lifetime of little moments together.",
    ],
    signature: "Forever cheering for you, Sayang.",
    footer: "Made with a ridiculous amount of love.",
  },

  /* ── Music ───────────────────────────────────────────────── */
  music: {
    file: "/music/our-song.mp3",
    title: "Our Song",
    artist: "for you, always",
  },
} as const;
