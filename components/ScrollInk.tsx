"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Éprouvette d'encre fixée sur le bord droit de l'écran.
 * Elle se remplit de bas en haut à mesure qu'on défile, avec un compteur 000%.
 */
export default function ScrollInk() {
  // scrollYProgress : 0 en haut de la page, 1 tout en bas
  const { scrollYProgress } = useScroll();

  // useSpring adoucit le mouvement : l'encre "coule" au lieu de sauter
  const level = useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4 });

  // transforme 0..1 en texte "000%"
  const label = useTransform(scrollYProgress, (v) =>
    `${String(Math.round(v * 100)).padStart(3, "0")}%`,
  );

  return (
    <div className="ink" aria-hidden="true">
      <motion.span className="ink-percent">{label}</motion.span>
      <div className="ink-vial">
        <motion.div className="ink-fill" style={{ scaleY: level, originY: 1 }} />
      </div>
    </div>
  );
}
