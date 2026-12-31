"use client";

import Link from "next/link";
import { useEffect, useRef, type KeyboardEvent } from "react";
import { ArrowUpRightIcon } from "./Icons";

type MenuLink = { id: string; href: string; navLabel: string };

export function MobileMenu({
  label,
  links,
  currentPath,
}: {
  label: string;
  links: MenuLink[];
  currentPath: string;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  useEffect(() => {
    function closeOnOutsidePress(event: PointerEvent) {
      const details = menu.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePress);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePress);
  }, []);

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape" && menu.current?.open) {
      event.preventDefault();
      closeMenu();
      toggle.current?.focus();
    }
  }

  return (
    <details className="mobile-menu" ref={menu} onKeyDown={handleKeyDown}>
      <summary className="mobile-menu-toggle" ref={toggle} aria-label={label}>
        <span className="menu-symbol" aria-hidden="true" />
      </summary>
      <ul className="mobile-menu-links" role="list">
        {links.map(({ id, href, navLabel }) => (
          <li key={id}>
            <Link
              href={href}
              onClick={closeMenu}
              aria-current={currentPath === href ? "page" : undefined}
            >
              <span>{navLabel}</span>
              <ArrowUpRightIcon className="size-4 opacity-70" />
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
