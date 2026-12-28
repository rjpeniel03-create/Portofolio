import Nav from "@/components/Nav";
import Terminal from "@/components/Terminal";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import TechMarquee from "@/components/TechMarquee";
import ProjectCard from "@/components/ProjectCard";
import { skillGroups } from "@/data/skills";
import { projects } from "@/data/projects";
import { contactEmail, showArticles } from "@/data/site";

const articles = [0, 1, 2].map(() => ({
  date: "À venir",
  title: "Titre de l'article",
  text: "Résumé de l'article en une ou deux phrases pour donner envie de lire la suite.",
}));

export default function Home() {
  return (
    <>
      <Nav />

      <main>
        {/* ===== HERO ===== */}
        <section className="hero">
          <div className="hero-text">
            <Reveal>
              <p className="eyebrow">{"/// disponible pour de nouvelles missions"}</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h1>
                Bonjour, je suis <span className="accent">Peniel DEJEANNOT</span>
                <br />
                Développeur Web Full-Stack
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="hero-sub">
                Je conçois et développe des interfaces web rapides, accessibles et soignées — du
                prototype à la mise en production.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  Voir mes projets
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Me contacter
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.3}>
            <Terminal />
          </Reveal>
        </section>

        {/* ===== MARQUEE (outils qui défilent) ===== */}
        <TechMarquee />

        {/* ===== ABOUT ===== */}
        <section className="section" id="about">
          <Reveal>
            <p className="section-eyebrow">01 — À propos</p>
          </Reveal>
          <div className="about-grid">
            <Reveal delay={0.05}>
              <h2>Curieux, rigoureux, et attaché au détail qui change tout.</h2>
            </Reveal>
            <Reveal delay={0.15} className="about-text">
              <p>
                Je m&apos;appelle <strong>Peniel DEJEANNOT</strong>, développeur web basé en France. Je
                travaille sur des projets allant du site vitrine à l&apos;application web complète,
                avec une attention particulière portée à la performance et à l&apos;expérience
                utilisateur.
              </p>
              <p>
                Mon approche : comprendre le besoin réel avant d&apos;écrire une ligne de code,
                livrer des interfaces propres et maintenables, et itérer avec des retours concrets.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ===== SKILLS ===== */}
        <section className="section" id="skills">
          <Reveal>
            <p className="section-eyebrow">02 — Compétences</p>
            <h2>Une stack pensée pour livrer vite, sans sacrifier la qualité.</h2>
          </Reveal>
          <div className="skills-grid">
            {skillGroups.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.1} className="fill">
                <div className="skill-card">
                  <h3>{s.title}</h3>
                  <div className="tags">
                    {s.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== PROJECTS ===== */}
        <section className="section" id="projects">
          <Reveal>
            <p className="section-eyebrow">03 — Projets</p>
            <h2>Une sélection de projets récents.</h2>
          </Reveal>
          <div className="projects-grid">
            {projects.map((p, i) => (
              <Reveal key={i} delay={i * 0.1} className="fill">
                <ProjectCard project={p} index={i} />
              </Reveal>
            ))}
          </div>
        </section>

        {/* ===== BLOG ===== */}
        {showArticles && (
          <section className="section" id="blog">
            <Reveal>
              <p className="section-eyebrow">04 — Articles</p>
              <h2>Notes techniques &amp; retours d&apos;expérience.</h2>
            </Reveal>
            <div className="blog-grid">
              {articles.map((a, i) => (
                <Reveal key={i} delay={i * 0.1} className="fill">
                  <article className="blog-card">
                    <p className="blog-date">{a.date}</p>
                    <h3>{a.title}</h3>
                    <p>{a.text}</p>
                    <a href="#" className="blog-link">
                      Lire l&apos;article →
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {/* ===== CONTACT ===== */}
        <section className="section contact" id="contact">
          <Reveal>
            <p className="section-eyebrow">{showArticles ? "05" : "04"} — Contact</p>
            <h2>Un projet en tête ? Parlons-en.</h2>
            <p className="contact-sub">
              Réponse sous 48h — écrivez-moi directement ou via le formulaire.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ContactForm />
            <div className="social-links">
              <a href={`mailto:${contactEmail}`}>Email</a>
              <a href="https://github.com/rjpeniel03-create?tab=repositories" target="_blank" rel="noopener">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/peniel-songo-dejeannot-a51154196/" target="_blank" rel="noopener">
                LinkedIn
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <p>© 2026 Peniel DEJEANNOT — Construit avec Next.js, Motion &amp; Lenis.</p>
      </footer>
    </>
  );
}
