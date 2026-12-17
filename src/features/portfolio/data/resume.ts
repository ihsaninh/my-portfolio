import {
  SiAngular,
  SiClaude,
  SiFlutter,
  SiNextdotjs,
  SiReact,
  SiReactquery,
  SiRedux,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import {
  Certification,
  ResumeData,
  ResumeMenu,
  Skill,
} from "@/src/features/portfolio/types/resume";

export const resumeMenus: ResumeMenu[] = [
  { id: 0, name: "Experiences" },
  { id: 1, name: "Educations" },
  { id: 2, name: "Certifications" },
];

export const skills: Skill[] = [
  { name: "React", icon: SiReact },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "React Native", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Angular", icon: SiAngular },
  { name: "Tanstack Query", icon: SiReactquery },
  { name: "Redux Toolkit", icon: SiRedux },
  { name: "TailwindCSS", icon: SiTailwindcss },
  { name: "Flutter", icon: SiFlutter },
  { name: "Supabase", icon: SiSupabase },
  { name: "AI Tools", icon: SiClaude },
];

export const educationData: ResumeData[] = [
  {
    title: "Fullstack Developer",
    company: "Arkademy (Pijar Camp)",
    startDate: "2019",
    endDate: "",
    descriptions: [
      "Completed a 1.5‑month intensive coding bootcamp focused on full‑stack development.",
      "Built hands‑on projects with React, React Native, and Express.js; practiced version control, API design, and deployment.",
    ],
  },
  {
    title: "Teknik Komputer & Jaringan",
    company: "SMK Negeri 2 Bogor",
    startDate: "2016",
    endDate: "2019",
    descriptions: [
      "Vocational high school major in Computer and Network Engineering.",
      "Covered computer networking, network security, system administration and servers, with practical labs and troubleshooting of wired/wireless networks.",
    ],
  },
];

/** Newest first, matching the LinkedIn profile. */
export const experienceData: ResumeData[] = [
  {
    title: "Frontend Developer",
    company: "PT XLSMART Telecom Sejahtera Tbk",
    startDate: "Oct 2023",
    endDate: "Present",
    descriptions: [
      "Built and shipped Next.js applications from scratch, setting up the base project architecture and delivering them to production.",
      "Led a large-scale revamp into a modular, maintainable architecture using agents.md for AI-assisted development, including the AXIS Store revamp shipped to production.",
      "Led the pre-CCB and CCB process end to end, preparing Method of Procedure (MOP) documents with rollback and verification plans for production deployment.",
      "Implemented GA4 analytics tracking based on a structured measurement plan, ensuring consistent event and conversion tracking across web applications.",
      "Worked closely with middleware teams to integrate front-end components with backend services.",
      "Projects: AXIS Store, Setargame, XLSmart Corporate, XL SATU Selfcare, Prepaid Registrasi Biometric (AWS Amplify FaceLiveness), Axiapp, XL Prioritas.",
    ],
  },
  {
    title: "Mobile Developer",
    company: "Self-employed",
    startDate: "Oct 2025",
    endDate: "May 2026",
    descriptions: [
      "Developed and maintained the Solearn AI mobile app for Android and iOS with React Native (Expo) and TypeScript.",
      "Integrated the Midtrans payment gateway for payment and subscription workflows.",
      "Managed Android and iOS build pipelines with Expo EAS Build, and resolved Google Play and App Store review requirements.",
    ],
  },
  {
    title: "Frontend Developer (Angular)",
    company: "Axonect",
    startDate: "Aug 2021",
    endDate: "Aug 2023",
    descriptions: [
      "Developed the NewXLife, EMR and AKBAR projects using Angular CLI.",
      "NewXLife was runner-up for Scope Based Project of The Year, Large Category, at Axiata Digital Labs in 2022.",
    ],
  },
  {
    title: "Mobile Developer",
    company: "Axonect",
    startDate: "Sep 2019",
    endDate: "Aug 2021",
    descriptions: [
      "Placed at Axiata Digital Services Indonesia to develop the Boost mobile app.",
    ],
  },
  {
    title: "Fullstack Developer",
    company: "Meteor Inovasi Digital",
    startDate: "Aug 2019",
    endDate: "Present",
    descriptions: [
      "Worked with React Native for mobile projects and Next.js for web projects.",
    ],
  },
];

export const certifications: Certification[] = [
  {
    title: "Frontend Developer (React)",
    company: "HackerRank",
    issuedDate: "May 2024",
    credentialId: "261795A24119",
    credentialUrl: "https://www.hackerrank.com/certificates/261795a24119",
  },
  {
    title: "Belajar Membuat Aplikasi Back-End untuk Pemula",
    company: "Dicoding Indonesia",
    issuedDate: "March 2024",
    credentialId: "KEXL181G4XG2",
    credentialUrl: "https://www.dicoding.com/certificates/KEXL181G4XG2",
  },
  {
    title: "Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)",
    company: "Dicoding Indonesia",
    issuedDate: "March 2024",
    credentialId: "6RPNVEYG5Z2M",
    credentialUrl: "https://www.dicoding.com/certificates/6RPNVEYG5Z2M",
  },
  {
    title: "Belajar Fundamental Aplikasi Android",
    company: "Dicoding Indonesia",
    issuedDate: "December 2022",
    credentialId: "MEPJKN874X3V",
    credentialUrl: "https://www.dicoding.com/certificates/MEPJKN874X3V",
  },
  {
    title: "Memulai Pemrograman Dengan Kotlin",
    company: "Dicoding Indonesia",
    issuedDate: "May 2022",
    credentialId: "NVP7KKWD4ZR0",
    credentialUrl: "https://www.dicoding.com/certificates/NVP7KKWD4ZR0",
  },
  {
    title: "Belajar Prinsip Pemrograman SOLID",
    company: "Dicoding Academy",
    issuedDate: "April 2022",
    credentialId: "N9ZO73J0RZG5",
    credentialUrl:
      "https://drive.google.com/file/d/1gakvqpovMl9idjjv9Fe5liLg6ipVpxba/view",
  },
  {
    title: "Pemrograman Kotlin : Pemula sampai Mahir",
    company: "Udemy",
    issuedDate: "April 2022",
    credentialId: "UC-b18956dc-bb3f-4eac-960d-8155a802ba9c",
    credentialUrl:
      "https://www.udemy.com/certificate/UC-b18956dc-bb3f-4eac-960d-8155a802ba9c/",
  },
  {
    title: "Google Cloud Platform Essentials",
    company: "Qwiklabs",
    issuedDate: "April 2019",
    credentialId: "",
    credentialUrl:
      "https://google.qwiklabs.com/public_profiles/89cbefae-ede2-430c-90ee-c7b8a6d3a2dd",
  },
  {
    title: "Certificate of Graduation - Full Stack Software Developer",
    company: "Arkademy",
    issuedDate: "August 2019",
    credentialId: "ARK075",
    credentialUrl: "",
  },
];
