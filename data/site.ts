/** Adresse qui reçoit les messages (formulaire et lien « Email »). */
export const contactEmail = "peniel24rj@outlook.fr";

/** Mettez `true` pour réafficher la section Articles et son lien dans le menu. */
export const showArticles: boolean = false;

/** Adresse publique du site. Vercel la fournit au moment du build ;
 *  avec un nom de domaine à vous, remplacez tout par "https://votre-domaine.fr". */
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
