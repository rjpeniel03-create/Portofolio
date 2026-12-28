import { tools, marqueeCaption } from "@/data/skills";

/**
 * Bandeau d'outils qui défile en boucle (placé sous le Hero).
 * Pas de "use client" : c'est du CSS pur, donc le composant reste un
 * composant serveur (plus léger pour le navigateur).
 */
export default function TechMarquee() {
  // On affiche la liste deux fois : quand la première moitié sort de l'écran,
  // la seconde a pris sa place, et la boucle paraît sans fin.
  const loop = [...tools, ...tools];

  return (
    <section className="marquee" aria-label="Outils utilisés">
      <div className="marquee-caption">
        <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
          <path
            d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
        <p>{marqueeCaption}</p>
      </div>

      <div className="marquee-viewport">
        <ul className="marquee-track">
          {loop.map((tool, i) => {
            const Icon = tool.icon;
            return (
              // la 2e copie est cachée aux lecteurs d'écran (pas de doublons)
              <li key={i} className="marquee-item" aria-hidden={i >= tools.length}>
                <Icon size={36} color={tool.color} />
                <span>{tool.name}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
