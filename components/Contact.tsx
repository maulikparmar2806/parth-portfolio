import { profile } from "../data/profile";
import { ContactChannels } from "./ContactChannels";
import { ContactForm } from "./ContactForm";
import { ClockIcon, MapPinIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function Contact() {
  const { id, eyebrow, heading } = profile.sections.contact;
  const { introduction, location, timezoneNote } = profile.contact;

  return (
    <section
      className="section-block contact-band"
      id={id}
      aria-labelledby={`${id}-heading`}
      tabIndex={-1}
    >
      <div className="site-width contact-layout">
        <Reveal>
          <div>
            <p className="section-eyebrow section-eyebrow-light">{eyebrow}</p>
            <h2 id={`${id}-heading`} className="section-heading">
              {heading}
            </h2>
            <p className="contact-intro">{introduction}</p>

            <div className="contact-badges">
              <span className="contact-pill">
                <MapPinIcon className="size-3.5" />
                {location}
              </span>
              <span className="contact-pill">
                <ClockIcon className="size-3.5" />
                {timezoneNote}
              </span>
            </div>

            <ContactChannels />
          </div>
        </Reveal>

        <Reveal delayMs={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
