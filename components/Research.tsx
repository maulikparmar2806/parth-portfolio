import { profile } from "../data/profile";
import { BriefcaseIcon, MapPinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Research() {
  const { id, eyebrow, heading } = profile.sections.experience;
  const { work, research } = profile;

  return (
    <section
      className="section-block experience-band"
      id={id}
      aria-labelledby="experience-heading"
      tabIndex={-1}
    >
      <div className="site-width relative">
        <Reveal>
          <p className="section-eyebrow section-eyebrow-light">{eyebrow}</p>
          <h2 id="experience-heading" className="section-heading">
            {heading}
          </h2>
        </Reveal>

        <Reveal delayMs={60}>
          <article className="work-spotlight">
            <div>
              <div className="work-meta-row">
                <span className="work-badge">
                  <BriefcaseIcon className="size-3.5" />
                  {work.badge}
                </span>
                <span className="work-location">
                  <MapPinIcon className="size-3.5" />
                  {work.location}
                </span>
              </div>
              <h3 className="work-company">{work.company}</h3>
              <p className="work-summary">{work.summary}</p>
            </div>

            <div className="work-focus-panel">
              <p className="work-focus-heading">{work.focusHeading}</p>
              <ul className="work-focus-tags" role="list">
                {work.focusTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        </Reveal>

        <div id={research.anchor} aria-labelledby="research-heading">
          <Reveal delayMs={80}>
            <div className="research-header">
              <h3 id="research-heading">{research.heading}</h3>
              <p>{research.introduction}</p>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <ul className="research-grid" role="list">
              {research.projects.map((project) => (
                <li className="research-card" key={project.index}>
                  <div className="research-card-top">
                    <span className="research-category">{project.category}</span>
                    <span className="research-index">{project.index}</span>
                  </div>
                  <h4>{project.title}</h4>
                  <p className="research-desc">{project.description}</p>
                  <dl className="research-meta">
                    <div className="research-scope">
                      <dt>{research.contextLabel}</dt>
                      <dd>{project.context}</dd>
                    </div>
                    <div className="research-question">
                      <dt>{research.questionLabel}</dt>
                      <dd>{project.question}</dd>
                    </div>
                  </dl>
                  <ul className="research-themes" role="list" aria-label={research.themesLabel}>
                    {project.themes.map((theme) => (
                      <li key={theme}>{theme}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delayMs={140}>
          <div className="approach-wrap">
            <div className="approach-head">
              <h3>{research.approachHeading}</h3>
              <p>{research.approachIntro}</p>
            </div>
            <ol className="approach-grid" role="list">
              {research.approachSteps.map((item) => (
                <li className="approach-card" key={item.step}>
                  <span className="approach-step">{item.step}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
