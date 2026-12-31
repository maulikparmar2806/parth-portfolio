import { profile } from "../data/profile";
import { BrandMark } from "./BrandMark";

const visibleForMs = 1950;
const reducedMotionMs = 450;

const showIntro = `
  (() => {
    try {
      const key = "parth-portfolio-intro-seen";
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "true");
    } catch {
      return;
    }

    const root = document.documentElement;
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = prefersReduced ? ${reducedMotionMs} : ${visibleForMs};
    root.setAttribute("data-intro", "");
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => root.removeAttribute("data-intro"), duration);
      });
    });
  })();
`;

export function IntroLoader() {
  return (
    <>
      <div className="intro-loader" aria-hidden="true">
        <div className="intro-loader-grid" />
        <div className="intro-loader-inner">
          <div className="intro-loader-mark-wrap">
            <span className="intro-loader-ring" />
            <span className="intro-loader-ring intro-loader-ring-outer" />
            <div className="intro-loader-mark">
              <BrandMark size={68} prioritize />
            </div>
          </div>

          <div className="intro-loader-text">
            <span className="intro-loader-name">{profile.name}</span>
            <span className="intro-loader-sub">{profile.focus}</span>
          </div>

          <div className="intro-loader-progress">
            <div className="intro-loader-track">
              <span className="intro-loader-bar" />
            </div>
            <span className="intro-loader-caption">Executive Portfolio</span>
          </div>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: showIntro }} />
    </>
  );
}
