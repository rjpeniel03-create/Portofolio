"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { Project } from "@/data/projects";

type Props = { project: Project; index: number };

/**
 * Carte projet avec un visuel immersif :
 * - l'image glisse doucement quand on défile (parallaxe) ;
 * - sans image, on affiche le dégradé bleu défini dans :root (globals.css).
 */
export default function ProjectCard({ project, index }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  // scrollYProgress va de 0 à 1 pendant que le cadre traverse l'écran
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <article className="project-card">
      <div className="project-visual" ref={frame}>
        <motion.div className="project-visual-inner" style={{ y: reduce ? 0 : y }}>
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="(max-width: 720px) 100vw, 360px"
              className="project-img"
            />
          ) : (
            <div className="project-placeholder">
              <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
            </div>
          )}
        </motion.div>
      </div>

      <div className="project-body">
        <div className="project-tag">{project.tag}</div>
        <h3>{project.title}</h3>
        <p>{project.text}</p>
        <div className="project-links">
          <a
            href={project.href ?? "#"}
            {...(project.href ? { target: "_blank", rel: "noopener" } : {})}
          >
            Voir le code →
          </a>
        </div>
      </div>
    </article>
  );
}
