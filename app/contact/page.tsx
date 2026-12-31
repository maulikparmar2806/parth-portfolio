import type { Metadata } from "next";
import { Contact } from "../../components/Contact";
import { PageFrame } from "../../components/PageFrame";
import { profile } from "../../data/profile";

export const metadata: Metadata = {
  title: `${profile.sections.contact.navLabel} | ${profile.name}`,
  description: profile.contact.introduction,
};

export default function ContactPage() {
  return (
    <PageFrame>
      <Contact />
    </PageFrame>
  );
}
