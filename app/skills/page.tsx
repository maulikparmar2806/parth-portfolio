import type { Metadata } from "next";
import { PageFrame } from "../../components/PageFrame";
import { Strengths } from "../../components/Strengths";
import { profile } from "../../data/profile";

export const metadata: Metadata = {
  title: `${profile.sections.strengths.navLabel} | ${profile.name}`,
  description: profile.strengths.introduction,
};

export default function SkillsPage() {
  return (
    <PageFrame
      next={{
        label: profile.sections.education.navLabel,
        href: profile.sections.education.href,
      }}
    >
      <Strengths />
    </PageFrame>
  );
}
