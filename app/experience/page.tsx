import type { Metadata } from "next";
import { PageFrame } from "../../components/PageFrame";
import { Research } from "../../components/Research";
import { profile } from "../../data/profile";

export const metadata: Metadata = {
  title: `${profile.sections.experience.navLabel} | ${profile.name}`,
  description: profile.work.summary,
};

export default function ExperiencePage() {
  return (
    <PageFrame
      next={{
        label: profile.sections.strengths.navLabel,
        href: profile.sections.strengths.href,
      }}
    >
      <Research />
    </PageFrame>
  );
}
