import Link from "next/link";
import { profile } from "../data/profile";
import { BackToTopButton } from "./BackToTopButton";
import { BrandMark } from "./BrandMark";
import { ArrowUpIcon, LinkedInIcon, MailIcon } from "./Icons";

export function Footer() {
  const { name, navigation, contact, footer } = profile;
  const { linkedIn, email } = contact.channels;

  return (
    <footer className="site-footer">
      <div className="footer-accent" aria-hidden="true" />
      <div className="site-width footer-grid">
        <Link aria-label={`${name} Home`} className="footer-brand" href="/">
          <BrandMark size={34} />
          <div className="min-w-0">
            <p className="footer-name">{name}</p>
            <p className="footer-tagline">{footer.tagline}</p>
          </div>
        </Link>

        <p className="footer-copyright">{footer.copyright}</p>

        <div className="footer-actions">
          <a
            href={linkedIn.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="footer-icon-btn"
          >
            <LinkedInIcon className="size-4" />
          </a>
          <a
            href={email.href}
            aria-label="Email"
            title="Email"
            className="footer-icon-btn"
          >
            <MailIcon className="size-4" />
          </a>
          <BackToTopButton
            className="footer-icon-btn"
            aria-label={navigation.backToTopLabel}
            title={navigation.backToTopLabel}
          >
            <ArrowUpIcon className="size-4" />
          </BackToTopButton>
        </div>
      </div>
    </footer>
  );
}
