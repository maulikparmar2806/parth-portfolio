import { profile } from "../data/profile";
import { Reveal } from "./Reveal";

export function About() {
  const { id, eyebrow, heading } = profile.sections.about;
  const { lead, paragraphs, pillarsHeading, pillars, quote, quoteLabel } = profile.about;

  return (
    <section className="section-block" id={id} aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <div className="site-width">
        <Reveal>
          <div className="about-top">
            <div>
              <p className="section-eyebrow">{eyebrow}</p>
              <h2 id={`${id}-heading`} className="section-heading">
                {heading}
              </h2>
              <div className="about-quote">
                <p className="about-quote-label">{quoteLabel}</p>
                <blockquote>“{quote}”</blockquote>
              </div>
            </div>

            <div className="about-narrative">
              <p className="about-lead">{lead}</p>
              {paragraphs.map((paragraph) => (
                <p className="about-body" key={paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          <div className="pillars-wrap">
            <h3 className="pillars-heading">{pillarsHeading}</h3>
            <ul className="pillars-grid" role="list">
              {pillars.map((pillar) => (
                <li className="pillar-card" key={pillar.number}>
                  <span className="pillar-num">{pillar.number}</span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
