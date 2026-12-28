export type Project = {
  tag: string;
  title: string;
  text: string;
  /** Chemin de l'image, depuis le dossier `public`. Exemple : "/projects/elonga.jpg"
   *  Laissez vide (ou supprimez la ligne) pour garder le visuel bleu par défaut. */
  image?: string;
  /** Lien du bouton « Voir le code » (GitHub, site en ligne...). Sans lien, le bouton est masqué. */
  href?: string;
};

/* Pour changer une image :
   1. déposez votre fichier dans  public/projects/
   2. écrivez son nom dans `image`, par exemple  image: "/projects/elonga.jpg"   */
export const projects: Project[] = [
  {
    tag: "Site e-commerce",
    title: "Elonga",
    text: "Site vitrine mode avec catalogue produits et panier dynamique en JavaScript.",
    // image: "/projects/elonga.jpg",
    // href: "https://github.com/rjpeniel03-create/Elonga",
  },
  {
    tag: "Démo interactive",
    title: "Carte avis",
    text: "Carte recto verso qui invite les clients à donner leur avis, avec QR codes générés en JavaScript.",
  },
  {
    tag: "Site personnel",
    title: "Portfolio",
    text: "Ce site : un portfolio animé et responsive, développé avec Next.js, React et TypeScript.",
    href: "https://github.com/rjpeniel03-create/Portofolio/tree/nextjs",
  },
];
