"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Défilement fluide sur toute la page (désactivé si l'utilisateur préfère moins d'animations). */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -72 }, // compense la barre de navigation collante
    });

    return () => lenis.destroy();
  }, []);

  return null;
}
