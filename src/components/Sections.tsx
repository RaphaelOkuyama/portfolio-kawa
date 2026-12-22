import { Fragment } from "react";
import Image from "next/image";
import {
  cases,
  certificates,
  dict,
  experience,
  links,
  nameJp,
  otherProjects,
  sectionIds,
  stack,
  stationKanji,
  type Case,
  type Lang,
  type SectionId,
} from "@/lib/content";
import { BrushLine, Cranes, Enso, Hanko, Mountains, SectionArt, Stone } from "./Art";
import { Clip } from "./Clip";
import { CopyEmail } from "./CopyEmail";
import { More } from "./More";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

/** Each word waits below its own line; CSS decides how it comes up (.rise in titles, .soak in the About text). */
function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="word" style={{ "--i": i } as React.CSSProperties}>
        <span>{word}</span>
      </span>
    </Fragment>
  ));
}

/** `plain` drops the giant kanji and the brush underline, so sections do not all open alike. */
function SectionHead({ id, lang, title, lead, plain }: { id: SectionId; lang: Lang; title: string; lead?: string; plain?: boolean }) {
  const label = dict[lang].nav[id];
  return (
    <header className="section-head">
      {!plain && (
        <span className="ghost-kanji" aria-hidden="true" data-depth={0.6}>
          {stationKanji[id]}
        </span>
      )}
      <p className="station" aria-hidden="true">
        <span lang="ja">{stationKanji[id]}</span>
        {label !== title && <span>{label}</span>}
      </p>
      <h2 id={`${id}-title`} className="section-title rise" data-reveal>
        <Words text={title} />
      </h2>
      {!plain && (
        <div data-reveal>
          <BrushLine />
        </div>
      )}
      {lead && <p className="section-lead">{lead}</p>}
    </header>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function Hero({ lang }: { lang: Lang }) {
  const t = dict[lang].hero;
  return (
    <section id="inicio" className="hero" aria-labelledby="inicio-title" tabIndex={-1}>
      <Mountains />
      <Cranes />
      <div className="hero-copy">
        <p className="hero-eyebrow">{t.eyebrow}</p>
        <h1 id="inicio-title" className="hero-name" aria-label={t.full}>
          {[t.first, t.last].map((word, w) => (
            <span key={word} className={w ? "hero-last" : "hero-first"} aria-hidden="true">
              {[...word].map((ch, i) => (
                <span key={i} className="char" style={{ "--i": i + w * 4 } as React.CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p className="hero-role">
          <strong>{t.role}</strong>
          <span>{t.proof}</span>
        </p>
        <p className="hero-meta">
          <span>{t.location}</span>
          <span>{t.availability}</span>
        </p>
        <div className="hero-actions">
          <a href="#projetos" className="ink-btn ink-btn-solid">
            {t.cta}
          </a>
          <a href={links.cv[lang]} download className="ink-btn">
            <span className="ink-btn-blot" aria-hidden="true" />
            {dict[lang].contact.cv}
          </a>
        </div>
      </div>
      <p className="hero-jp" lang="ja">
        {nameJp}
      </p>
      <a href="#projetos" className="scroll-cue">
        <span>{t.scroll}</span>
        <span className="scroll-cue-line" aria-hidden="true" />
      </a>
    </section>
  );
}

function CaseStudy({ c, i, lang }: { c: Case; i: number; lang: Lang }) {
  const t = dict[lang].projects;
  return (
    <article className={`case ${i % 2 ? "case-flip" : ""}`} aria-labelledby={`case-${i}`} style={{ "--ratio": c.image.width / c.image.height } as React.CSSProperties}>
      <header className="case-head">
        <p className="case-tag">{c.tag[lang]}</p>
        <h3 id={`case-${i}`} className="case-name rise" data-reveal>
          <Words text={c.name} />
        </h3>
      </header>
      <div className="case-shot">
        <div className="case-frame">
          <a href={c.links[0].url} {...newTab}>
            <Image src={c.image.src} width={c.image.width} height={c.image.height} alt={c.image.alt[lang]} sizes="(min-width: 1100px) 66vw, 100vw" />
          </a>
          {c.clip && <Clip src={c.clip} play={`${t.play}: ${c.name}`} pause={`${t.pause}: ${c.name}`} />}
        </div>
      </div>
      <div className="case-body">
        <dl className="metrics">
          {c.results.map((r) => (
            <div key={r.label.en}>
              <dt>{r.label[lang]}</dt>
              <dd>{r.value[lang]}</dd>
            </div>
          ))}
        </dl>
        <dl className="case-lead">
          <div>
            <dt>{t.problem}</dt>
            <dd>{c.problem[lang]}</dd>
          </div>
        </dl>
        <More label={t.more} less={t.less} name={c.name}>
          <dl className="case-facts">
            {(["part", "decision"] as const).map((k) => (
              <div key={k}>
                <dt>{t[k]}</dt>
                <dd>{c[k][lang]}</dd>
              </div>
            ))}
          </dl>
          <Tags items={c.stack} />
        </More>
        <p className="case-links">
          {c.links.map((l) => (
            <a key={l.url} href={l.url} {...newTab}>
              {l.label[lang]}
            </a>
          ))}
        </p>
      </div>
    </article>
  );
}

export function Projects({ lang }: { lang: Lang }) {
  const t = dict[lang].projects;
  return (
    <section id="projetos" className="section projects" aria-labelledby="projetos-title" tabIndex={-1}>
      <SectionHead id="projetos" lang={lang} title={t.title} lead={t.lead} />
      <div className="cases">
        {cases.map((c, i) => (
          <CaseStudy key={c.name} c={c} i={i} lang={lang} />
        ))}
      </div>
      <div className="others">
        <h3>{t.others}</h3>
        <ul>
          {otherProjects.map((p) => (
            <li key={p.name} className="other seep" data-reveal>
              <Image src={p.image} alt="" width={960} height={600} sizes="(max-width: 860px) 78vw, 36vw" className="other-shot" />
              <h4>{p.name}</h4>
              <p>{p.description[lang]}</p>
              <p className="case-links">
                {p.links.map((l) => (
                  <a key={l.url} href={l.url} {...newTab}>
                    {l.label[lang]}
                    <span className="sr-only">: {p.name}</span>
                  </a>
                ))}
              </p>
            </li>
          ))}
        </ul>
        <a className="all-projects" href={links.repos} {...newTab}>
          {t.all}
        </a>
      </div>
    </section>
  );
}

export function Experience({ lang }: { lang: Lang }) {
  const t = dict[lang].experience;
  return (
    <section id="experiencia" className="section experience" aria-labelledby="experiencia-title" tabIndex={-1}>
      <SectionArt variant="falls" src="/art/waterfall.webp" width={580} height={1125} />
      <SectionHead id="experiencia" lang={lang} title={t.title} lead={t.lead} plain />
      <ol className="jobs">
        {experience.map((job) => (
          <li key={job.company.en} className="job seep" data-reveal>
            <p className="job-period">{job.period[lang]}</p>
            <h3>{job.company[lang]}</h3>
            <p className="job-role">{job.role[lang]}</p>
            <ul className="job-points">
              {job.points[lang].map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function About({ lang }: { lang: Lang }) {
  const t = dict[lang].about;
  return (
    <section id="sobre" className="section about" aria-labelledby="sobre-title" tabIndex={-1}>
      <SectionHead id="sobre" lang={lang} title={t.title} plain />
      <div className="about-grid">
        <p className="about-lead soak">
          <Words text={t.lead} />
        </p>
        <div className="about-body">
          {t.body.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="interests">
            <h3>{t.interestsTitle}</h3>
            <ul>
              {t.interests.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stack({ lang }: { lang: Lang }) {
  const t = dict[lang].stack;
  return (
    <section id="stack" className="section stack" aria-labelledby="stack-title" tabIndex={-1}>
      <SectionHead id="stack" lang={lang} title={t.title} lead={t.lead} />
      <ul className="stones">
        {stack.map((group, i) => (
          <li key={group.kanji} className="stone-row">
            <Stone seed={i * 7 + 3} kanji={group.kanji} />
            <div>
              <h3>{group.title[lang]}</h3>
              <Tags items={group.items} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Education({ lang }: { lang: Lang }) {
  const t = dict[lang].education;
  return (
    <section id="formacao" className="section education" aria-labelledby="formacao-title" tabIndex={-1}>
      <SectionHead id="formacao" lang={lang} title={t.title} plain />
      <div className="edu">
        <Enso className="edu-enso" />
        <div className="edu-text seep" data-reveal>
          <h3>{t.degree}</h3>
          <p>{t.school}</p>
          <p>{t.when}</p>
          <p>{t.languages}</p>
        </div>
      </div>
      <div className="certs">
        <h3>{t.certsTitle}</h3>
        <ul className="seep" data-reveal>
          {certificates.map((c) => (
            <li key={c.name.en}>
              {c.url ? (
                <a href={c.url} {...newTab}>
                  {c.name[lang]}
                  <span className="sr-only">, {t.view}</span>
                </a>
              ) : (
                <span>{c.name[lang]}</span>
              )}
              <span className="cert-meta">{c.issuer}</span>
            </li>
          ))}
        </ul>
        <a className="certs-more" href={links.linkedin} {...newTab}>
          {t.more}
        </a>
      </div>
    </section>
  );
}

export function Contact({ lang }: { lang: Lang }) {
  const t = dict[lang].contact;
  return (
    <section id="contato" className="section contact" aria-labelledby="contato-title" tabIndex={-1}>
      <SectionHead id="contato" lang={lang} title={t.title} lead={t.lead} plain />
      <SectionArt variant="pine" src="/art/pine.webp" />
      <div className="contact-body">
        <a href={`mailto:${links.email}`} className="ink-btn ink-btn-solid">
          {t.write}
        </a>
        <ul className="contact-links">
          <li>
            <a href={links.whatsapp} {...newTab}>
              WhatsApp
            </a>
          </li>
          <li>
            <a href={links.linkedin} {...newTab}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={links.github} {...newTab}>
              GitHub
            </a>
          </li>
          <li>
            <a href={links.cv[lang]} download>
              {t.cv}
            </a>
          </li>
        </ul>
      </div>
      {/* the open water: River paints it; without WebGL the paper simply darkens to the floor */}
      <div className="sea">
        <div className="sea-mail rise" data-reveal>
          <a href={`mailto:${links.email}`}>
            <Words text={links.email} />
            <span className="sea-mirror" aria-hidden="true">
              <Words text={links.email} />
            </span>
          </a>
          <CopyEmail email={links.email} label={t.copy} done={t.copied} />
        </div>
      </div>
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
          <p className="footer-tag">
            {t.hero.role}: {t.hero.focus}
          </p>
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
        <h2>{t.footer.socialTitle}</h2>
        <ul>
          <li>
            <a href={`mailto:${links.email}`}>E-mail</a>
          </li>
          <li>
            <a href={links.whatsapp} {...newTab}>
              WhatsApp
            </a>
          </li>
          <li>
            <a href={links.linkedin} {...newTab}>
              LinkedIn
            </a>
          </li>
          <li>
            <a href={links.github} {...newTab}>
              GitHub
            </a>
          </li>
          <li>
            <a href={links.cv[lang]} download>
              {t.contact.cv}
            </a>
          </li>
        </ul>
      </div>
      <div className="footer-base">
        <p>
          © {new Date().getFullYear()} {t.hero.full}. {t.footer.rights}
        </p>
        <p className="footer-credits">{t.footer.credits}</p>
        <a href="#inicio" className="footer-top">
          {t.footer.top}
        </a>
      </div>
    </footer>
  );
}
