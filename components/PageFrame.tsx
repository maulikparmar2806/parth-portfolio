import Link from "next/link";
import type { ReactNode } from "react";
import { profile } from "../data/profile";
import { Footer } from "./Footer";
import { ArrowRightIcon } from "./Icons";
import { Navbar } from "./Navbar";

type RouteLink = { label: string; href: string };

export function PageFrame({
  children,
  next,
  showFooter = true,
}: {
  children: ReactNode;
  next?: RouteLink;
  showFooter?: boolean;
}) {
  return (
    <div className="route-page">
      <Navbar />
      <main id={profile.navigation.skipHref.slice(1)} tabIndex={-1} className="route-main">
        {children}
        {next ? (
          <div className="site-width route-next-wrap">
            <div className="route-next-bar">
              <Link href="/" className="button button-secondary">
                Back to overview
              </Link>
              <Link href={next.href} className="button button-primary">
                Next: {next.label}
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
        ) : null}
      </main>
      {showFooter ? <Footer /> : null}
    </div>
  );
}
