import Link from "next/link";
import Image from "next/image";
import { profile } from "../data/profile";
import { ArrowRightIcon, ArrowUpRightIcon, BriefcaseIcon } from "./Icons";

export function Hero() {
  const { hero, contact, sections } = profile;

  return (
    <section className="hero-wrapper" aria-labelledby="hero-heading">
      <div className="site-width">
        <div className="hero-surface">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-availability">
                <span className="availability-dot" aria-hidden="true" />
                {hero.availability}
              </p>
              <h1 id="hero-heading" className="hero-title">
                {hero.headlineStart}{" "}
                <span className="hero-title-highlight">{hero.headlineHighlight}</span>{" "}
                {hero.headlineEnd}
              </h1>
              <p className="hero-lead">{hero.introduction}</p>
              <div className="hero-actions">
                <Link className="button button-primary" href={sections.contact.href}>
                  {hero.primaryCta}
                  <ArrowRightIcon className="size-4" />
                </Link>
                <a
                  className="button button-secondary"
                  href={contact.channels.linkedIn.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {hero.secondaryCta}
                  <ArrowUpRightIcon className="size-4" />
                </a>
              </div>
            </div>

            <div className="portrait-wrap">
              <div className="portrait-accent" aria-hidden="true" />
              <div className="portrait-card">
                <div className="portrait-image-frame">
                  <Image {...hero.photo} preload className="portrait-image" />
                </div>
                <div className="portrait-badge">
                  <span className="portrait-badge-icon">
                    <BriefcaseIcon className="size-4" />
                  </span>
                  <div>
                    <p className="portrait-badge-title">{hero.portraitCaptionTitle}</p>
                    <p className="portrait-badge-sub">{hero.portraitCaptionSub}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <dl className="hero-strip">
            {hero.highlights.map((item) => (
              <div className="hero-stat" key={item.label}>
                <dt className="hero-stat-label">{item.label}</dt>
                <dd className="hero-stat-value">{item.value}</dd>
                <dd className="hero-stat-sub">{item.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
