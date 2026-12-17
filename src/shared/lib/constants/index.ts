export const SITE_URL = "https://ihsaninh.dev";
export const SITE_NAME = "Ihsan Nurul Habib — Portfolio";
export const SITE_AUTHOR = "Ihsan Nurul Habib";

/** sessionStorage key for the colour picked in the home headline. */
export const GROUND_KEY = "ground";

export const HR_PRESETS = [
  "Kenapa tertarik dengan posisi ini?",
  "Ceritakan proyek terbaru yang paling kamu banggakan.",
  "Kalau deadline bertabrakan, bagaimana kamu menentukan prioritas?",
  "Bagaimana cara kamu berkolaborasi dengan tim non-teknis?",
] as const;

export const TECH_PRESETS = [
  "Gimana desain arsitektur frontend untuk scale?",
  "Redux vs Zustand — kapan pakai yang mana, dan kenapa?",
  "Bagaimana Strategi testing kamu di Next.js (unit/integration/e2e)?",
  "Bagaimana kamu menangani error handling?",
] as const;

export const PLACEHOLDERS = {
  HR: "Ask about motivation, collaboration…",
  TECH: "Ask about architecture, best practices…",
} as const;

export const MAX_TEXTAREA_HEIGHT = 160;
