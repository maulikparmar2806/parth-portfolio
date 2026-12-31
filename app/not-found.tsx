import Link from "next/link";
import { Footer } from "../components/Footer";
import { ArrowRightIcon } from "../components/Icons";
import { Navbar } from "../components/Navbar";
import { profile } from "../data/profile";

export default function NotFound() {
  const { notFound, navigation, sections } = profile;

  return (
    <div className="not-found-page">
      <Navbar />
      <main className="site-width not-found-main" id={navigation.skipHref.slice(1)} tabIndex={-1}>
        <section className="not-found-panel" aria-labelledby="not-found-heading">
          <div className="not-found-code">{notFound.code}</div>
          <div className="not-found-copy">
            <h1 id="not-found-heading">{notFound.heading}</h1>
            <p>{notFound.description}</p>
            <div className="not-found-actions">
              <Link className="button button-primary" href="/">
                {notFound.homeLabel}
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link className="button button-secondary" href={sections.contact.href}>
                {sections.contact.navLabel}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
