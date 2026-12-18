import {
  dict,
  experience,
  featuredProject,
  certificates,
  links,
  nameJp,
  projects,
  sectionIds,
  stack,
  stationKanji,
  type Lang,
  type SectionId,
} from "@/lib/content";
import {
  BrushLine,
  Cranes,
  Enso,
  Hanko,
  Heartbeat,
  Mountains,
  Sea,
  SectionArt,
  Stone,
} from "./Art";
import { ContactForm } from "./ContactForm";

function SectionHead({
  id,
  title,
  lead,
}: {
  id: SectionId;
  title: string;
  lead?: string;
}) {
  const n = String(sectionIds.indexOf(id)).padStart(2, "0");
  return (
    <>
      <header className="section-head">
        <span className="ghost-kanji" aria-hidden="true" data-depth={0.6}>
          {stationKanji[id]}
        </span>
        <p className="station" data-ink>
          <span>{n}</span>
          <span aria-hidden="true">—</span>
          <span lang="ja">{stationKanji[id]}</span>
        </p>
        <h2 id={`${id}-title`} className="section-title" data-ink>
          {title}
        </h2>
        <div data-reveal>
          <BrushLine />
        </div>
        {lead && (
          <p className="section-lead" data-ink>
            {lead}
          </p>
        )}
      </header>
    </>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang].hero;
  return (
    <section
      id="inicio"
      className="hero"
      aria-labelledby="inicio-title"
      tabIndex={-1}
    >
      <Mountains />
      <Cranes />
      <div className="hero-copy">
        <p className="hero-eyebrow" data-ink>
          {t.eyebrow}
        </p>
        <h1
          id="inicio-title"
          className="hero-name"
          aria-label={t.full}
          data-reveal
        >
          {[t.first, t.last].map((word, w) => (
            <span
              key={word}
              className={w ? "hero-last" : "hero-first"}
              aria-hidden="true"
            >
              {[...word].map((ch, i) => (
                <span
                  key={i}
                  className="char"
                  style={{ "--i": i + w * 4 } as React.CSSProperties}
                >
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero-role" data-ink>
          <strong>{t.role}</strong>
          <span>{t.focus}</span>
        </p>
        <p className="hero-meta" data-ink>
          <span>{t.location}</span>
          <span className="dot" aria-hidden="true" />
          <span>{t.availability}</span>
        </p>
        <a href="#contato" className="ink-btn" data-ink>
          <span className="ink-btn-blot" aria-hidden="true" />
          <span className="ink-btn-text">{t.cta}</span>
          <span className="ink-btn-arrow" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      <p className="hero-jp" lang="ja" data-ink>
        {nameJp}
      </p>
      <a href="#sobre" className="scroll-cue">
        <span>{t.scroll}</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}

export function About({ lang }: { lang: Lang }) {
  const t = dict[lang].about;
  return (
    <section
      id="sobre"
      className="section about"
      aria-labelledby="sobre-title"
      tabIndex={-1}
    >
      <SectionHead id="sobre" title={t.title} />
      <SectionArt variant="about" src="/art/spring.webp" />
      <div className="about-grid">
        <p className="about-lead" data-ink>
          {t.lead}
        </p>
        <div className="about-body">
          {t.body.map((p) => (
            <p key={p.slice(0, 24)} data-ink>
              {p}
            </p>
          ))}
          <div className="interests" data-ink>
            <h3>{t.interestsTitle}</h3>
            <ul>
              {t.interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="about-mark" aria-hidden="true" data-depth={0.3}>
          <span lang="ja">始</span>
        </div>
      </div>
    </section>
  );
}

export function Stack({ lang }: { lang: Lang }) {
  const t = dict[lang].stack;
  return (
    <section
      id="stack"
      className="section stack"
      aria-labelledby="stack-title"
      tabIndex={-1}
    >
      <SectionHead id="stack" title={t.title} lead={t.lead} />
      <SectionArt variant="stack" src="/art/stones.webp" />
      <ul className="stones">
        {stack.map((group, i) => (
          <li key={group.kanji} className="stone-row" data-ink>
            <Stone seed={i * 7 + 3} kanji={group.kanji} />
            <div>
              <h3>{group.title[lang]}</h3>
              <ul className="tags">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Projects({ lang }: { lang: Lang }) {
  const t = dict[lang].projects;
  return (
    <section
      id="projetos"
      className="section projects"
      aria-labelledby="projetos-title"
      tabIndex={-1}
    >
      <SectionHead id="projetos" title={t.title} lead={t.lead} />
      <SectionArt variant="projects" src="/art/bridge.webp" />
      <article className="featured" aria-labelledby="featured-title">
        <span
          className="featured-kanji"
          aria-hidden="true"
          data-depth={0.35}
          lang="ja"
        >
          {featuredProject.kanji}
        </span>
        <p className="featured-tag" data-ink>
          <span>一</span> {t.featured} · {t.inProduction}
        </p>
        <h3 id="featured-title" className="featured-name" data-ink>
          {featuredProject.name}
        </h3>
        <Heartbeat />
        <div className="featured-body">
          <p data-ink>{featuredProject.description[lang]}</p>
          <dl className="metrics">
            {t.metrics.map((m) => (
              <div key={m.label} data-ink>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="tags" data-ink>
            {featuredProject.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <p className="project-links" data-ink>
            <a
              href={featuredProject.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              app.imacardios.com <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>
      </article>
      <ol className="project-list">
        {projects.map((p) => (
          <li key={p.name} className="project-row" data-ink>
            <span className="project-num" aria-hidden="true" lang="ja">
              {p.num}
            </span>
            <h3>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                {p.name}
              </a>
            </h3>
            <div className="project-info">
              <p>{p.description[lang]}</p>
              <ul className="tags">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              {p.repo !== p.url && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-repo"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
      <a
        className="all-projects"
        href={links.repos}
        target="_blank"
        rel="noopener noreferrer"
        data-ink
      >
        <span>{t.all}</span>
        <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

export function Experience({ lang }: { lang: Lang }) {
  const t = dict[lang].experience;
  return (
    <section
      id="experiencia"
      className="section experience"
      aria-labelledby="experiencia-title"
      tabIndex={-1}
    >
      <SectionHead id="experiencia" title={t.title} lead={t.lead} />
      <SectionArt variant="experience" src="/art/pine.webp" />
      <ol className="jobs">
        {experience.map((job) => (
          <li key={job.company} className="job">
            <p className="job-period" data-ink>
              {job.period[lang]}
            </p>
            <div className="job-main">
              <h3 data-ink>
                <span className="job-company">{job.company}</span>
                <span className="job-role">{job.role[lang]}</span>
              </h3>
              <ul className="job-points">
                {job.points[lang].map((p) => (
                  <li key={p} data-ink>
                    {p}
                  </li>
                ))}
              </ul>
              {job.stack && (
                <ul className="tags" data-ink>
                  {job.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Education({ lang }: { lang: Lang }) {
  const t = dict[lang].education;
  return (
    <section
      id="formacao"
      className="section education"
      aria-labelledby="formacao-title"
      tabIndex={-1}
    >
      <SectionHead id="formacao" title={t.title} />
      <SectionArt variant="education" src="/art/valley.webp" />
      <div className="edu">
        <Enso className="edu-enso" />
        <div className="edu-text">
          <h3 data-ink>{t.degree}</h3>
          <p data-ink>{t.school}</p>
          <p className="edu-when" data-ink>
            {t.when}
          </p>
        </div>
      </div>
      <div className="certs" id="certificados" tabIndex={-1}>
        <h3 data-ink>{t.certsTitle}</h3>
        <ul>
          {certificates.map((c) => (
            <li key={c.name} data-ink>
              {c.url ? (
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${c.name} — ${t.view}`}
                >
                  {c.name}
                </a>
              ) : (
                <span>{c.name}</span>
              )}
              <span className="cert-meta">
                {c.issuer}
                {c.year && ` · ${c.year}`}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Contact({ lang }: { lang: Lang }) {
  const t = dict[lang].contact;
  return (
    <section
      id="contato"
      className="section contact"
      aria-labelledby="contato-title"
      tabIndex={-1}
    >
      <SectionHead id="contato" title={t.title} lead={t.lead} />
      <SectionArt variant="contact" src="/art/pine.webp" />
      <div className="contact-grid">
        <ContactForm lang={lang} />
        <aside className="contact-direct" data-ink>
          <h3>{t.direct}</h3>
          <ul>
            <li>
              <a href={`mailto:${links.email}`}>{links.email}</a>
            </li>
            <li>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/raphael-okuyama
              </a>
            </li>
            <li>
              <a href={links.github} target="_blank" rel="noopener noreferrer">
                github.com/RaphaelOkuyama
              </a>
            </li>
          </ul>
          <a href={links.cv} download className="ink-btn ink-btn-small">
            <span className="ink-btn-blot" aria-hidden="true" />
            <span className="ink-btn-text">{t.cv}</span>
            <span className="ink-btn-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </aside>
      </div>
      <Sea />
    </section>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <footer className="footer">
      <div className="footer-id">
        <Hanko size={52} />
        <div>
          <p className="footer-name">Raphael Okuyama</p>
          <p className="footer-jp" lang="ja">
            {nameJp}
          </p>
          <p className="footer-tag">{t.footer.tagline}</p>
        </div>
      </div>
      <nav aria-label={t.footer.navTitle} className="footer-col">
        <h2>{t.footer.navTitle}</h2>
        <ul>
          {sectionIds.map((id) => (
            <li key={id}>
              <a href={`#${id}`}>{t.nav[id]}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="footer-col">
        <h2>{t.footer.moreTitle}</h2>
        <ul>
          <li>
            <a href="#certificados">{t.footer.certificates}</a>
          </li>
          <li>
            <a href={links.backstage} target="_blank" rel="noopener noreferrer">
              {t.footer.backstage}
            </a>
          </li>
          <li>
            <a href={links.cv} download>
              {t.contact.cv}
            </a>
          </li>
        </ul>
      </div>
      <div className="footer-col">
        <h2>{t.footer.socialTitle}</h2>
        <ul>
          <li>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <a href={`mailto:${links.email}`}>E-mail</a>
          </li>
        </ul>
      </div>
      <div className="footer-base">
        <p>
          © {new Date().getFullYear()} Raphael Nobuyuki Haga Okuyama.{" "}
          {t.footer.rights}
        </p>
        <p className="footer-credits">{t.footer.credits}</p>
        <a href="#inicio" className="footer-top">
          {t.footer.top} <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
