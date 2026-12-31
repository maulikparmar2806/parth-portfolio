import type { Metadata } from "next";
import { Education } from "../../components/Education";
import { PageFrame } from "../../components/PageFrame";
import { profile } from "../../data/profile";

export const metadata: Metadata = {
  title: `${profile.sections.education.navLabel} | ${profile.name}`,
  description: profile.education.introduction,
};

export default function EducationPage() {
  return (
    <PageFrame
      next={{
        label: profile.sections.contact.navLabel,
        href: profile.sections.contact.href,
      }}
    >
      <Education />
    </PageFrame>
  );
}
