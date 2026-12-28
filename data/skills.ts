import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiGit,
  SiGithub,
  SiFigma,
} from "react-icons/si";

/* ------------------------------------------------------------------ */
/*  1) Le bandeau qui défile sous le Hero                              */
/*     Pour ajouter un outil : importez son icône ci-dessus            */
/*     (liste : react-icons.github.io/react-icons/icons/si/)           */
/*     puis ajoutez une ligne dans `tools`.                            */
/* ------------------------------------------------------------------ */
export type Tool = { name: string; icon: IconType; color: string };

export const marqueeCaption =
  "Les outils que j'utilise pour concevoir, développer et livrer.";

export const tools: Tool[] = [
  { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#663399" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Motion", icon: SiFramer, color: "#0055FF" },
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express", icon: SiExpress, color: "#000000" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#181717" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
];

/* ------------------------------------------------------------------ */
/*  2) Les cartes de la section Compétences                            */
/* ------------------------------------------------------------------ */
export const skillGroups = [
  {
    title: "Frontend",
    tags: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Motion"],
  },
  { title: "Backend", tags: ["Node.js", "Express", "REST API", "SQL"] },
  { title: "Outils", tags: ["Git", "GitHub", "VS Code", "Figma"] },
];
