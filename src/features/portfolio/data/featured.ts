import { FeaturedProject } from "@/src/features/portfolio/types/featured";

export const axis: FeaturedProject = {
  id: "axis",
  title: "Axis Store",
  phrase: "buy a SIM",
  summary:
    "Top up an AXIS number with an internet package, or buy a new SIM or eSIM with one, all without visiting a shop.",
  story:
    "I led its revamp into a modular codebase and took it through the change board to production, with a rollback plan ready.",
  link: { label: "Visit store.axis.co.id", href: "https://store.axis.co.id/" },
  screens: [
    {
      src: "/images/work/axis-store-home.webp",
      alt: "Axis Store home: buy a package or a SIM",
      width: 836,
      height: 1744,
    },
    {
      src: "/images/work/axis-store-packages.webp",
      alt: "Axis Store eSIM package picker",
      width: 836,
      height: 1744,
    },
  ],
};

/** Shown in the work section, so it doesn't repeat the hero's screens. */
export const axisJourney = [
  {
    src: "/images/work/axis-store-internet.webp",
    alt: "Axis Store internet packages with a 7 GB package picked",
    width: 836,
    height: 1744,
  },
  {
    src: "/images/work/axis-store-sim-type.webp",
    alt: "Axis Store asking whether you want an eSIM or a physical SIM",
    width: 836,
    height: 1744,
  },
];

export const setargame: FeaturedProject = {
  id: "setargame",
  title: "Setargame",
  phrase: "top up their games",
  summary:
    "A B2B shop where resellers buy game top-up tokens, one at a time or in bulk, with a discount and bonus data on each purchase.",
  screens: [
    {
      src: "/images/work/setargame-games.webp",
      alt: "Setargame after signing in: search and a grid of favourite games",
      width: 836,
      height: 1744,
    },
    {
      src: "/images/work/setargame-home.webp",
      alt: "Setargame landing page: shopping for games made easier",
      width: 836,
      height: 1744,
    },
  ],
};

export const satu: FeaturedProject = {
  id: "satu",
  title: "XL SATU",
  phrase: "pay a bill",
  summary:
    "Home internet customers see their bill, package and account in one place.",
  link: { label: "Visit mysatu.xl.co.id", href: "https://mysatu.xl.co.id/" },
  screens: [
    {
      src: "/images/work/satu-dashboard.webp",
      alt: "XL SATU dashboard with the current bill",
      width: 1883,
      height: 1076,
    },
  ],
};

export const solearn: FeaturedProject = {
  id: "solearn",
  title: "Solearn",
  phrase: "learn integrals",
  summary:
    "A study app that explains homework, writes quizzes and typesets the maths.",
  story:
    "I built the Android and iOS app in React Native with Expo, including the Midtrans subscriptions, the EAS builds and getting it through Play Store and App Store review.",
  screens: [
    {
      src: "/images/work/solearn-home.webp",
      alt: "Solearn home with its dolphin mascot",
      width: 558,
      height: 1145,
    },
    {
      src: "/images/work/solearn-answer.webp",
      alt: "Solearn explaining integrals in Indonesian",
      width: 558,
      height: 1145,
    },
  ],
};

/** Headline order. */
export const featured = [axis, setargame, satu, solearn];

/** Titles must match an entry in projects.ts. */
export const otherWork = [
  {
    audience: "For customers",
    titles: [
      "XLSmart Corporate",
      "XL Prioritas Apply",
      "XL Prepaid Registrasi",
      "Spesial Untukmu",
      "Trex",
    ],
  },
  {
    audience: "For sales agents and shops",
    titles: ["Axiapp", "BoostPreneur", "BoostPenjual"],
  },
  { audience: "For employees", titles: ["NewXlife", "eMR"] },
  { audience: "For myself", titles: ["Al-Quran App"] },
];
