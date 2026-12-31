import { profile, type InterestItem } from "../data/profile";
import { ActivityIcon, CheckIcon, CompassIcon, CpuIcon } from "./Icons";
import { Reveal } from "./Reveal";

function InterestIcon({ kind }: { kind: InterestItem["key"] }) {
  switch (kind) {
    case "fitness":
      return <ActivityIcon className="size-4.5" />;
    case "travel":
      return <CompassIcon className="size-4.5" />;
    case "tech":
      return <CpuIcon className="size-4.5" />;
  }
}

export function Education() {
  const { id, eyebrow, heading } = profile.sections.education;
  const {
    introduction,
    degrees,
    directionHeading,
    directionBody,
    directionPoints,
    interestsHeading,
    interests,
  } = profile.education;

  return (
    <section
      className="section-block section-divider"
      id={id}
      aria-labelledby={`${id}-heading`}
      tabIndex={-1}
    >
      <div className="site-width">
        <Reveal>
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-heading`} className="section-heading">
            {heading}
          </h2>
          <p className="section-lead">{introduction}</p>
        </Reveal>

        <div className="education-layout">
          <Reveal delayMs={60}>
            <ol className="education-timeline" role="list">
              {degrees.map((degree) => (
                <li
                  className="education-item"
                  data-current={degree.current || undefined}
                  key={degree.title}
                >
                  <article className="education-card">
                    <div className="degree-meta">
                      <p className="degree-level">{degree.level}</p>
                      <p className="degree-status">{degree.status}</p>
                    </div>
                    <h3>{degree.title}</h3>
                    <div className="degree-institution-row">
                      <p className="degree-school">{degree.institution}</p>
                      <span className="degree-sep" aria-hidden="true">•</span>
                      <p className="degree-dates">{degree.dates}</p>
                    </div>
                    <p className="degree-summary">{degree.summary}</p>
                    <ul className="degree-focus-list" role="list">
                      {degree.focusAreas.map((area) => (
                        <li key={area}>{area}</li>
                      ))}
                    </ul>
                  </article>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delayMs={120}>
            <aside className="education-sidebar">
              <div className="direction-card">
                <h3>{directionHeading}</h3>
                <p>{directionBody}</p>
                <ul className="direction-list" role="list">
                  {directionPoints.map((point) => (
                    <li key={point}>
                      <CheckIcon className="direction-check size-4" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="interests-card">
                <h3>{interestsHeading}</h3>
                <ul className="interests-list" role="list">
                  {interests.map((interest) => (
                    <li className="interest-row" key={interest.key}>
                      <span className="interest-icon">
                        <InterestIcon kind={interest.key} />
                      </span>
                      <div>
                        <p className="interest-title">{interest.title}</p>
                        <p className="interest-desc">{interest.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
