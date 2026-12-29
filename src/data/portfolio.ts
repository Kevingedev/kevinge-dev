import type { ImageMetadata } from "astro";
import flowMovies from "../assets/projects/flowmovies.png";
import sugoi from "../assets/projects/sugoi.png";
import gourmet from "../assets/projects/gourmetonthego.png";
import unitySales from "../assets/projects/unitysales.png";
import cvAnalyzer from "../assets/projects/cv-analyzer.png";
import frogGame from "../assets/projects/frog-game-inicio.jpg";

export const EMAIL = "kevingerardoruiz.2001@gmail.com";

export const SOCIAL = {
  GitHub: "https://github.com/Kevingedev",
  LinkedIn: "https://www.linkedin.com/in/kevinruizgutierrez/",
  Instagram: "https://www.instagram.com/imkevinrz",
};

export interface Project {
  /** Clave de su descripción en i18n: projects.descriptions.<id> */
  id: string;
  name: string;
  image: ImageMetadata;
  /** Fondo y texto de la tarjeta, sacados de la propia captura */
  color: string;
  text?: string;
  tech: string[];
  demo?: string;
  code: string;
  team?: boolean;
}

/** Tarjetas grandes que se apilan al bajar */
export const featured: Project[] = [
  {
    id: "flow-movies",
    name: "Flow Movies",
    image: flowMovies,
    color: "#5a0c15",
    tech: ["Astro", "TypeScript", "REST API", "Tailwind"],
    demo: "https://flow-movies.vercel.app",
    code: "https://github.com/Kevingedev/flow-movies",
  },
  {
    id: "sugoi",
    name: "Sugoi",
    image: sugoi,
    color: "#ffffff",
    text: "#180c0d",
    tech: ["Vue", "TypeScript", "REST API", "AI Agents", "JSON Server"],
    demo: "https://sugoi-woad.vercel.app/",
    code: "https://github.com/Kevingedev/Sugoi",
    team: true,
  },
  {
    id: "gourmet",
    name: "Gourmet on the Go",
    image: gourmet,
    color: "#00592f",
    tech: ["JavaScript", "HTML", "CSS", "JSON Server"],
    demo: "https://kevingedev.github.io/Gourmet-on-the-Go",
    code: "https://github.com/Kevingedev/Gourmet-on-the-Go",
    team: true,
  },
];

export const others: Project[] = [
  {
    id: "unity-sales",
    name: "Unity Sales",
    image: unitySales,
    color: "#000000",
    tech: ["Next.js", "JavaScript", "Supabase", "Tailwind"],
    demo: "https://unity-sales.vercel.app/login",
    code: "https://github.com/Kevingedev/UnitySales",
  },
  {
    id: "cv-analyzer",
    name: "CV Analyzer",
    image: cvAnalyzer,
    color: "#0b4a5c",
    tech: ["PHP", "Laravel", "MySQL", "Tailwind", "Python"],
    code: "https://github.com/Kevingedev/cv-analyzer",
  },
  {
    id: "frog-game",
    name: "Frog Game",
    image: frogGame,
    color: "#4fb3f0",
    tech: ["Kotlin", "Java"],
    code: "https://github.com/Kevingedev/frog-game",
  },
];

export interface Job {
  company: string;
  from: number;
  /** Sin fecha de fin: es el trabajo actual */
  to?: number;
  color: string;
  tech: string[];
}

/** Mismo orden que experience.jobs en i18n */
export const jobs: Job[] = [
  {
    company: "All American Travel",
    from: 2021,
    to: 2025,
    color: "var(--red-deep)",
    tech: ["Laravel", "PHP", "MySQL", "SQL Server"],
  },
  {
    company: "Peñascal F5",
    from: 2025,
    to: 2026,
    color: "#5b6975",
    tech: ["Python", "Vue", "SQLite", "MongoDB"],
  },
  {
    company: "Zorraquino",
    from: 2026,
    color: "var(--red)",
    // Al rellenarlo, Zorraquino aparece también en la sección de tecnologías
    tech: [],
  },
];

/** Tecnologías por grupo; la clave es la de stack.groups en i18n */
export const techGroups = {
  interface: ["Vue", "Astro", "Next.js", "TypeScript", "JavaScript", "Tailwind", "HTML", "CSS"],
  server: ["Laravel", "PHP", "Python"],
  data: ["MySQL", "SQL Server", "Supabase", "MongoDB", "SQLite", "JSON Server"],
  mobile: ["Java", "Kotlin"],
};

/** Con qué está hecho cada trabajo, solo con tecnologías que salen en techGroups */
const listed = new Set(Object.values(techGroups).flat());
export const works = [
  ...jobs.filter(({ tech }) => tech.length).map(({ company, tech }) => ({ name: company, tech })),
  ...[...featured, ...others].map(({ name, tech }) => ({
    name,
    tech: tech.filter((item) => listed.has(item)),
  })),
];
