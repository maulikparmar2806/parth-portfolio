"use client";

import type { ReactNode } from "react";

export function BackToTopButton({
  className,
  "aria-label": ariaLabel,
  title,
  children,
}: {
  className?: string;
  "aria-label"?: string;
  title?: string;
  children: ReactNode;
}) {
  function scrollToTop() {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    document.body.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      title={title}
      onClick={scrollToTop}
    >
      {children}
    </button>
  );
}
