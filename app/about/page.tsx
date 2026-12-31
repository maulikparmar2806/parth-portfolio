import type { Metadata } from "next";
import { About } from "../../components/About";
import { PageFrame } from "../../components/PageFrame";
import { profile } from "../../data/profile";

export const metadata: Metadata = {
  title: `${profile.sections.about.navLabel} | ${profile.name}`,
  description: profile.about.lead,
};

export default function AboutPage() {
  return (
    <PageFrame
      next={{
        label: profile.sections.experience.navLabel,
        href: profile.sections.experience.href,
      }}
    >
      <About />
    </PageFrame>
  );
}
