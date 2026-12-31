import { profile, type StrengthItem } from "../data/profile";
import { ClockIcon, FileTextIcon, MessageSquareIcon, UsersIcon } from "./Icons";
import { Reveal } from "./Reveal";

function StrengthIcon({ kind }: { kind: StrengthItem["key"] }) {
  switch (kind) {
    case "team":
      return <UsersIcon className="size-5.5" />;
    case "communication":
      return <MessageSquareIcon className="size-5.5" />;
    case "time":
      return <ClockIcon className="size-5.5" />;
    case "report":
      return <FileTextIcon className="size-5.5" />;
  }
}

export function Strengths() {
  const { id, eyebrow, heading } = profile.sections.strengths;
  const { introduction, items, capabilitiesHeading, capabilities } = profile.strengths;

  return (
    <section className="section-block" id={id} aria-labelledby={`${id}-heading`} tabIndex={-1}>
      <div className="site-width">
        <Reveal>
          <p className="section-eyebrow">{eyebrow}</p>
          <h2 id={`${id}-heading`} className="section-heading">
            {heading}
          </h2>
          <p className="section-lead">{introduction}</p>
        </Reveal>

        <Reveal delayMs={80}>
          <ul className="strength-grid" role="list">
            {items.map((skill) => (
              <li className="skill-card" key={skill.key}>
                <div className="skill-card-top">
                  <span className="skill-icon-box">
                    <StrengthIcon kind={skill.key} />
                  </span>
                  <span className="skill-tag">{skill.tag}</span>
                </div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <ul className="skill-highlights" role="list">
                  {skill.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delayMs={120}>
          <div className="capabilities-box">
            <h3 className="capabilities-heading">{capabilitiesHeading}</h3>
            <ul className="capabilities-list" role="list">
              {capabilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
