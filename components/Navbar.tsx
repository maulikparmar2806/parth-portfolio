"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { BrandMark } from "./BrandMark";
import { ArrowUpRightIcon } from "./Icons";
import { MobileMenu } from "./MobileMenu";

const { contact, ...contentSections } = profile.sections;
const navItems = Object.values(contentSections);
const navSectionIds = navItems.map((s) => s.id);
const allLinks = Object.values(profile.sections).map(({ id, href, navLabel }) => ({
  id,
  href,
  navLabel,
}));

export function Navbar() {
  const { name, focus, navigation } = profile;
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollActiveId, setScrollActiveId] = useState<string>("");

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 24);

      if (pathname !== "/") {
        setScrollActiveId("");
        return;
      }

      const offset = 180;
      let current = "";
      for (const id of navSectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > 100) {
          current = id;
        }
      }
      setScrollActiveId(current);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  function skipToMain() {
    const main = document.getElementById(navigation.skipHref.slice(1));
    if (!main) return;
    main.scrollIntoView({ behavior: "smooth", block: "start" });
    main.focus({ preventScroll: true });
  }

  return (
    <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
      <button type="button" className="skip-link" onClick={skipToMain}>
        {navigation.skipLabel}
      </button>
      <nav className="site-width site-nav" aria-label={navigation.label}>
        <Link className="site-brand" href="/">
          <BrandMark size={40} />
          <span>
            <strong className="site-name">{name}</strong>
            <span className="site-focus">{focus}</span>
          </span>
        </Link>
        <ul className="nav-links">
          {navItems.map(({ id, href, navLabel }) => {
            const isActive = pathname === "/" ? scrollActiveId === id : pathname === href;
            return (
              <li key={id}>
                <Link href={href} aria-current={isActive ? "page" : undefined}>
                  {navLabel}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link
          className="nav-contact"
          href={contact.href}
          aria-current={pathname === contact.href ? "page" : undefined}
        >
          {contact.navLabel}
          <ArrowUpRightIcon className="size-3.5" />
        </Link>
        <MobileMenu label={navigation.menuLabel} links={allLinks} currentPath={pathname} />
      </nav>
    </header>
  );
}
