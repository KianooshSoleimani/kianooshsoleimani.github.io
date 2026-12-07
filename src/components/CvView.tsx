import type { CvData } from "@content";

/**
 * Single-column, ATS-safe CV layout shared by /cv/ and /fa/cv/ (and printed to
 * the PDFs). Rules: one accent colour, real headings and lists, dates in one
 * fixed right-hand column, no letter-spacing on Persian (it breaks joining).
 */
export function CvView({ cv }: { cv: CvData }) {
  const fa = cv.lang === "fa";
  const h2 = `cv-h2 ${fa ? "" : "uppercase tracking-[0.16em]"}`;
  const strip = (u: string) => u.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <article className="cv" lang={cv.lang} dir={cv.dir}>
      <header className="cv-head">
        <h1>{cv.name}</h1>
        <p className="cv-headline">{cv.headline}</p>
        <p className="cv-meta">{cv.meta.join("  ·  ")}</p>
        <p className="cv-meta" dir="ltr" style={{ textAlign: fa ? "right" : "left" }}>
          <a href={`mailto:${cv.contact.email}`}>{cv.contact.email}</a>
          <i>·</i>
          <a href={cv.contact.website}>{strip(cv.contact.website)}</a>
          <i>·</i>
          <a href={cv.contact.github}>{strip(cv.contact.github)}</a>
          <i>·</i>
          <a href={cv.contact.linkedin}>{strip(cv.contact.linkedin)}</a>
        </p>
      </header>

      <section>
        <h2 className={h2}>{cv.labels.summary}</h2>
        <p className="cv-summary">{cv.summary}</p>
      </section>

      <section>
        <h2 className={h2}>{cv.labels.experience}</h2>
        {cv.roles.map((r) => (
          <div key={r.company + r.period} className="cv-role">
            <div className="cv-role-row">
              <h3>
                {r.title}
                <span className="cv-sep">·</span>
                <bdi dir="ltr" className="cv-company">
                  {r.company}
                </bdi>
              </h3>
              <time>{r.period}</time>
            </div>
            <p className="cv-ctx">
              {r.location} — {r.context}
            </p>
            <ul>
              {r.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2 className={h2}>{cv.labels.skills}</h2>
        <dl className="cv-skills">
          {cv.skills.map((g) => (
            <div key={g.label}>
              <dt>{g.label}</dt>
              <dd dir="ltr" style={{ textAlign: fa ? "right" : "left" }}>
                {g.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className={h2}>{cv.labels.projects}</h2>
        <ul className="cv-plain cv-proj">
          {cv.projects.map((p) => (
            <li key={p.name}>
              <b dir="ltr">{p.name}</b>
              <span className="cv-ctx" dir="ltr">
                {" "}
                {p.meta}
              </span>
              <span className="cv-links" dir="ltr">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={h2}>{cv.labels.openSource}</h2>
        <ul className="cv-plain">
          {cv.openSource.map((p) => (
            <li key={p.name}>
              <b dir="ltr">{p.name}</b> — {p.description}
              <span className="cv-links" dir="ltr">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label}
                  </a>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={h2}>{cv.labels.education}</h2>
        {cv.education.map((e) => (
          <div key={e.degree} className="cv-role">
            <div className="cv-role-row">
              <h3>{e.degree}</h3>
              <time>{e.period}</time>
            </div>
            <p className="cv-ctx">
              {e.school}
              {e.thesis ? ` — ${cv.labels.thesis}: ${e.thesis}` : ""}
            </p>
          </div>
        ))}
      </section>

      <section className="cv-two">
        <div>
          <h2 className={h2}>{cv.labels.certifications}</h2>
          <ul className="cv-plain">
            {cv.certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={h2}>{cv.labels.languages}</h2>
          <ul className="cv-plain">
            {cv.languages.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
