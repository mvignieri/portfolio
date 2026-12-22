import { notFound } from "next/navigation";
import { hasLocale, tr, type Locale } from "@/content/i18n";
import { profile } from "@/content/profile";
import { categoryLabels, projects, type Category } from "@/content/projects";
import { brands, experience, skills, ui } from "@/content/site";
import CopyEmail from "@/components/CopyEmail";
import Effects from "@/components/Effects";
import GlyphField from "@/components/GlyphField";
import Nav from "@/components/Nav";
import ProjectGrid from "@/components/ProjectGrid";
import Scramble from "@/components/Scramble";
import Terminal from "@/components/Terminal";

function SectionHead({ index, kicker, title, children }: { index: string; kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="section-head" data-reveal>
      <p className="kicker">
        <span className="kicker__index">{index}</span>
        <span className="kicker__slash">{"//"}</span> {kicker}
      </p>
      <h2 className="section-title">{title}</h2>
      {children}
    </div>
  );
}

function Portrait({ lang }: { lang: Locale }) {
  if (profile.photo) {
    return (
      <figure className="portrait" data-component="Portrait">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.photo} alt={profile.name} width={480} height={600} />
        <figcaption>{lang === "it" ? "Mario, in carne e ossa" : "Mario, in person"}</figcaption>
      </figure>
    );
  }
  return (
    <figure className="portrait portrait--mono" data-component="Portrait" aria-hidden="true">
      <span className="portrait__mono">MV</span>
      <span className="portrait__ring" />
    </figure>
  );
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = <T extends { it: string; en: string }>(v: T) => tr(v, lang);

  const navLinks = [
    { href: "#about", label: t(ui.nav.about) },
    { href: "#work", label: t(ui.nav.work) },
    { href: "#services", label: t(ui.nav.services) },
    { href: "#experience", label: t(ui.nav.experience) },
    { href: "#contact", label: t(ui.nav.contact) },
  ];

  const cardProjects = [...projects]
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured))
    .map((p) => ({
      id: p.id,
      title: t(p.title),
      client: p.client,
      period: p.period,
      categories: p.categories,
      featured: p.featured,
      personal: p.personal,
      summary: t(p.summary),
      highlights: p.highlights.map(t),
      stack: p.stack,
    }));

  const filters = (["all", "ai", "enterprise", "product", "web"] as (Category | "all")[]).map((key) => ({
    key,
    label: t(categoryLabels[key]),
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Tech Lead · Senior Full-Stack & AI Engineer",
    email: `mailto:${profile.email}`,
    url: `${profile.siteUrl}/${lang}`,
    sameAs: [profile.linkedin],
    address: { "@type": "PostalAddress", addressLocality: "Cusago", addressRegion: "MI", addressCountry: "IT" },
    knowsAbout: ["Technical leadership", "Full-stack development", "LLM", "RAG", "Computer vision", "Edge AI", "Next.js", "Laravel", "C#/.NET"],
    knowsLanguage: ["it", "en"],
  };

  return (
    <>
      <a href="#main" className="skip-link">{t(ui.nav.skip)}</a>
      <Effects lang={lang} />
      <Nav lang={lang} links={navLinks} codeLabel={t(ui.nav.codeMode)} designLabel={t(ui.nav.designMode)} />

      <main id="main">
        {/* ── Hero ───────────────────────────────── */}
        <section className="hero" data-component="Hero">
          <GlyphField />
          <div className="hero__inner wrap">
            <p className="hero__status">
              <span className="pulse" aria-hidden="true" />
              {t(ui.hero.available)}
            </p>
            <h1 className="hero__name">
              <span className="hero__first"><Scramble text={profile.firstName} /></span>
              <span className="hero__last"><Scramble text={profile.lastName} delay={180} /></span>
            </h1>
            <p className="hero__role">{t(ui.hero.role)}</p>
            <p className="hero__headline">
              {ui.hero.headline.map((h, i) => (
                <span key={i} className="hero__line" style={{ animationDelay: `${700 + i * 160}ms` }}>
                  {t(h)}
                </span>
              ))}
            </p>
            <p className="hero__intro">{t(ui.hero.intro)}</p>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#contact">
                {t(ui.hero.ctaContact)} <span aria-hidden="true">→</span>
              </a>
              <a className="btn btn--ghost" href={profile.cv.it} download>
                {t(ui.hero.ctaCv)} <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <p className="hero__hint" aria-hidden="true">
            <span className="hero__hint-dot" /> {t(ui.hero.hint)}
          </p>
        </section>

        {/* ── Clients marquee ────────────────────── */}
        <section className="clients" aria-label={t(ui.clients.label)} data-component="Clients">
          <p className="clients__label">{t(ui.clients.label)}</p>
          <div className="marquee">
            <ul className="marquee__track">
              {[...brands, ...brands].map((b, i) => (
                <li key={i} aria-hidden={i >= brands.length ? true : undefined}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── About ──────────────────────────────── */}
        <section id="about" className="section wrap" data-component="About">
          <SectionHead index="01" kicker={t(ui.about.kicker)} title={t(ui.about.title)} />
          <div className="about">
            <div className="about__text" data-reveal>
              {ui.about.body.map((p, i) => (
                <p key={i}>{t(p)}</p>
              ))}
            </div>
            <div className="about__side" data-reveal>
              <Portrait lang={lang} />
            </div>
          </div>

          <ul className="stats" data-component="Stats">
            {ui.about.stats.map((s, i) => (
              <li key={i} className="stat" data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
                <span className="stat__value">{s.value}</span>
                <span className="stat__label">{t(s.label)}</span>
              </li>
            ))}
          </ul>

          <div className="about__terminal" data-reveal>
            <p className="about__hint">{t(ui.about.terminalHint)}</p>
            <Terminal
              data={{
                lang,
                whoami: `${profile.name} — ${t(ui.hero.role)}. ${t(ui.hero.available)}.`,
                skills: skills.map((s) => ({ group: t(s.group), items: s.items })),
                experience: experience.map((e) => ({ period: e.period, role: t(e.role), company: e.company })),
                projects: projects.filter((p) => p.featured).map((p) => `${t(p.title)} — ${p.client}`),
                email: profile.email,
                linkedin: profile.linkedin,
                cv: profile.cv.it,
              }}
            />
          </div>
        </section>

        {/* ── Work ───────────────────────────────── */}
        <section id="work" className="section wrap" data-component="Work">
          <SectionHead index="02" kicker={t(ui.work.kicker)} title={t(ui.work.title)}>
            <p className="section-intro">{t(ui.work.intro)}</p>
          </SectionHead>
          <ProjectGrid projects={cardProjects} filters={filters} sideLabel={t(ui.work.sideProject)} countLabel={t(ui.work.count)} />
        </section>

        {/* ── Services ───────────────────────────── */}
        <section id="services" className="section wrap" data-component="Services">
          <SectionHead index="03" kicker={t(ui.services.kicker)} title={t(ui.services.title)}>
            <p className="section-intro">{t(ui.services.intro)}</p>
          </SectionHead>
          <ol className="services">
            {ui.services.items.map((s, i) => (
              <li key={s.tag} className="service" data-reveal style={{ transitionDelay: `${i * 70}ms` }}>
                <span className="service__num">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="service__title">{t(s.title)}</h3>
                <p className="service__body">{t(s.body)}</p>
                <code className="service__tag">--{s.tag}</code>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Experience ─────────────────────────── */}
        <section id="experience" className="section wrap" data-component="Experience">
          <SectionHead index="04" kicker={t(ui.experience.kicker)} title={t(ui.experience.title)} />
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.period} className="job" data-reveal>
                <p className="job__period">{e.period}</p>
                <div className="job__main">
                  <h3 className="job__role">
                    {t(e.role)} <span className="job__at">@</span> <span className="job__company">{e.company}</span>
                  </h3>
                  <p className="job__place">{e.place}</p>
                  <p className="job__body">{t(e.body)}</p>
                  <ul className="job__stack">
                    {e.stack.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Skills ─────────────────────────────── */}
        <section id="skills" className="section wrap" data-component="Skills">
          <SectionHead index="05" kicker={t(ui.skills.kicker)} title={t(ui.skills.title)} />
          <div className="skills">
            {skills.map((s, i) => (
              <div key={i} className="skill" data-reveal style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
                <h3 className="skill__group">{t(s.group)}</h3>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact ────────────────────────────── */}
        <section id="contact" className="section contact wrap" data-component="Contact">
          <SectionHead index="06" kicker={t(ui.contact.kicker)} title={t(ui.contact.title)}>
            <p className="section-intro">{t(ui.contact.body)}</p>
          </SectionHead>
          <div className="contact__grid" data-reveal>
            <div className="contact__links">
              <div className="contact__email">
                <a href={`mailto:${profile.email}`} className="contact__big">
                  {profile.email}
                </a>
                <CopyEmail email={profile.email} copy={t(ui.contact.copy)} copied={t(ui.contact.copied)} />
              </div>
              <div className="contact__row">
                <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  {t(ui.contact.linkedin)} <span aria-hidden="true">↗</span>
                </a>
                <a className="btn btn--ghost" href={profile.cv.it} download>
                  {t(ui.contact.cv)} <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <dl className="facts">
              {ui.contact.facts.map((f, i) => (
                <div key={i} className="fact">
                  <dt>{t(f.k)}</dt>
                  <dd>{t(f.v)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer wrap" data-component="Footer">
        <p>© {profile.name}</p>
        <p className="footer__built">{t(ui.footer.built)}</p>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
