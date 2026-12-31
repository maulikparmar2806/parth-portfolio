export type SectionId = "about" | "experience" | "strengths" | "education" | "contact";
type Section = { id: SectionId; href: string; navLabel: string; eyebrow: string; heading: string };
type Detail = { title: string; description: string };

export type FocusPillar = {
  number: string;
  title: string;
  description: string;
};

export type ResearchProject = Detail & {
  index: string;
  category: string;
  context: string;
  question: string;
  themes: string[];
};

export type ApproachStep = {
  step: string;
  title: string;
  description: string;
};

export type StrengthItem = Detail & {
  key: "team" | "communication" | "time" | "report";
  tag: string;
  highlights: string[];
};

export type DegreeItem = {
  title: string;
  level: string;
  institution: string;
  dates: string;
  duration: string;
  status: string;
  summary: string;
  focusAreas: string[];
  current?: boolean;
};

export type InterestItem = {
  key: "fitness" | "travel" | "tech";
  title: string;
  description: string;
};

type Profile = {
  name: string;
  logo: { src: string; size: number };
  focus: string;
  roleLine: string;
  metadata: { title: string; description: string; keywords: string[] };
  notFound: { code: string; heading: string; description: string; homeLabel: string };
  navigation: {
    label: string;
    menuLabel: string;
    footerLabel: string;
    homeId: string;
    backToTopLabel: string;
    skipLabel: string;
    skipHref: string;
  };
  sections: { [Id in SectionId]: Section & { id: Id } };
  hero: {
    availability: string;
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    introduction: string;
    primaryCta: string;
    secondaryCta: string;
    portraitCaptionTitle: string;
    portraitCaptionSub: string;
    photo: { src: string; alt: string; width: number; height: number };
    highlights: { label: string; value: string; sub: string }[];
  };
  about: {
    lead: string;
    paragraphs: string[];
    pillarsHeading: string;
    pillars: FocusPillar[];
    quote: string;
    quoteLabel: string;
  };
  work: {
    badge: string;
    company: string;
    location: string;
    summary: string;
    focusHeading: string;
    focusTags: string[];
  };
  research: {
    anchor: string;
    heading: string;
    introduction: string;
    contextLabel: string;
    questionLabel: string;
    themesLabel: string;
    projects: ResearchProject[];
    approachHeading: string;
    approachIntro: string;
    approachSteps: ApproachStep[];
  };
  strengths: {
    introduction: string;
    items: StrengthItem[];
    capabilitiesHeading: string;
    capabilities: string[];
  };
  education: {
    introduction: string;
    degrees: DegreeItem[];
    directionHeading: string;
    directionBody: string;
    directionPoints: string[];
    interestsHeading: string;
    interests: InterestItem[];
  };
  contact: {
    availability: string;
    introduction: string;
    location: string;
    timezoneNote: string;
    copyLabel: string;
    copiedLabel: string;
    form: {
      heading: string;
      instructions: string;
      nameLabel: string;
      namePlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      gmailLabel: string;
      emptyFieldMessage: string;
      note: string;
    };
    channels: {
      email: { key: "email"; title: string; label: string; href: string; copyable: true };
      phone: { key: "phone"; title: string; label: string; href: string; copyable: true };
      linkedIn: { key: "linkedIn"; title: string; label: string; href: string; copyable: false };
    };
  };
  footer: {
    tagline: string;
    copyright: string;
  };
};

const name = "Parth Parmar";
const email = "Parthuparmar2806@gmail.com";
const phoneDisplay = "+91 82002 93222";
const workplace = "Modurn Business Solution";
const location = "Ahmedabad, Gujarat";

export const profile: Profile = {
  name,
  logo: { src: "/parth-mark.png", size: 192 },
  focus: "Management & HR",
  roleLine: "Management & Human Resources · MBA (Rural)",
  metadata: {
    title: `${name} | Management & Human Resources`,
    description:
      "Portfolio of Parth Parmar — Management and Human Resources professional pursuing an MBA (Rural) at Gujarat Vidyapith, focused on people operations, team coordination, business administration, and strategic execution.",
    keywords: [
      "Parth Parmar",
      "Management",
      "Human Resources",
      "People Operations",
      "Business Management",
      "MBA Rural",
      "Gujarat Vidyapith",
      "Ahmedabad",
    ],
  },
  notFound: {
    code: "404",
    heading: "Page not found",
    description:
      "The link may be out of date or the web address may have moved. Head back to explore Parth’s portfolio.",
    homeLabel: "Back to portfolio",
  },
  navigation: {
    label: "Main navigation",
    menuLabel: "Menu",
    footerLabel: "Footer navigation",
    homeId: "top",
    backToTopLabel: "Back to top",
    skipLabel: "Skip to main content",
    skipHref: "#main-content",
  },
  sections: {
    about: {
      id: "about",
      href: "/about",
      navLabel: "About",
      eyebrow: "Profile",
      heading: "Aligning people, processes & organisational goals.",
    },
    experience: {
      id: "experience",
      href: "/experience",
      navLabel: "Experience",
      eyebrow: "Experience & Projects",
      heading: "Practical grounding in management & HR.",
    },
    strengths: {
      id: "strengths",
      href: "/skills",
      navLabel: "Skills",
      eyebrow: "Core Competencies",
      heading: "Management & HR capabilities.",
    },
    education: {
      id: "education",
      href: "/education",
      navLabel: "Education",
      eyebrow: "Academic Background",
      heading: "Education & career direction.",
    },
    contact: {
      id: "contact",
      href: "/contact",
      navLabel: "Contact",
      eyebrow: "Get in Touch",
      heading: "Let’s start a conversation.",
    },
  },
  hero: {
    availability: "Open to Management & HR roles",
    headlineStart: "Driving clarity across",
    headlineHighlight: "people, strategy",
    headlineEnd: "& operations.",
    introduction:
      "I’m Parth Parmar, an MBA (Rural) candidate at Gujarat Vidyapith based in Ahmedabad. I focus on Human Resources and Business Management — helping teams communicate clearly, stay organised, and execute shared objectives reliably.",
    primaryCta: "Connect with me",
    secondaryCta: "LinkedIn profile",
    portraitCaptionTitle: "Management & HR",
    portraitCaptionSub: "Ahmedabad, Gujarat",
    photo: { src: "/parth.jpg", alt: `Portrait of ${name}`, width: 374, height: 329 },
    highlights: [
      {
        label: "Core Discipline",
        value: "Management & HR",
        sub: "People & Operations",
      },
      {
        label: "Current Degree",
        value: "MBA (Rural)",
        sub: "Gujarat Vidyapith · 2025–2027",
      },
      {
        label: "Workplace",
        value: "Modurn Business Solution",
        sub: "Current organisation",
      },
      {
        label: "Location",
        value: "Ahmedabad",
        sub: "Gujarat, India",
      },
    ],
  },
  about: {
    lead: `Pursuing postgraduate management studies at Gujarat Vidyapith alongside active work experience at ${workplace}, I am building a versatile career across Human Resources and general Business Management.`,
    paragraphs: [
      "Effective organisations balance clear operational structure with genuine attention to their people. Through academic training and workplace exposure, I focus on strengthening day-to-day coordination, supporting employee engagement, and translating business priorities into actionable workflows.",
      "I approach management problems methodically — listening carefully to stakeholders, gathering reliable information, documenting clearly, and staying accountable through delivery. I also keep a strong interest in how practical digital tools can streamline HR administration and modern business operations.",
    ],
    pillarsHeading: "Areas of focus",
    pillars: [
      {
        number: "01",
        title: "Human Resources",
        description:
          "Talent and onboarding support, employee engagement, workplace clarity, and people-first practices.",
      },
      {
        number: "02",
        title: "Business Management",
        description:
          "Operational planning, resource coordination, task prioritisation, and dependable execution.",
      },
      {
        number: "03",
        title: "Stakeholder Communication",
        description:
          "Structured verbal and written alignment across teams, peers, and leadership.",
      },
      {
        number: "04",
        title: "Process & Digital Readiness",
        description:
          "Using structured reporting and modern tools to improve everyday efficiency and decision-making.",
      },
    ],
    quote:
      "Effective management unites clear strategy with genuine care for people — building structured environments where teams communicate openly and deliver consistent results.",
    quoteLabel: "Management philosophy",
  },
  work: {
    badge: "Current workplace",
    company: workplace,
    location,
    summary:
      "Gaining hands-on exposure to day-to-day business environments alongside ongoing MBA (Rural) studies — applying management discipline, clear communication, and a people-oriented mindset to everyday organisational coordination.",
    focusHeading: "Key focus areas",
    focusTags: [
      "Human Resources",
      "Business Operations",
      "Team Coordination",
      "Communication & Reporting",
    ],
  },
  research: {
    anchor: "research",
    heading: "Academic projects & research",
    introduction:
      "Applied studies connecting foundational management principles, stakeholder alignment, and technology adoption to real operational environments.",
    contextLabel: "Management scope",
    questionLabel: "Core business question",
    themesLabel: "Key themes",
    projects: [
      {
        index: "01",
        category: "Organisational Management",
        title: "Rural management study",
        description:
          "Examining how core management functions — planning, coordination, delegation, and people alignment — adapt effectively within local organisational environments.",
        context:
          "Evaluating standard planning and coordination frameworks against real-world resource constraints, community expectations, and workforce dynamics.",
        question: "How can managers align strategy and teams around local stakeholder needs?",
        themes: ["Strategic Planning", "Stakeholder Alignment", "Field Observation"],
      },
      {
        index: "02",
        category: "Digital Transformation & Operations",
        title: "Digital agriculture and farm management",
        description:
          "Investigating how modern digital tools shape operational planning, recordkeeping, communication, and daily workflow efficiency.",
        context:
          "Studying technology adoption and change readiness — focusing on how clearer information flows help teams make better operational decisions.",
        question: "How do digital tools reshape everyday workflows and operational decisions?",
        themes: ["Change Readiness", "Workflow Efficiency", "Data & Reporting"],
      },
    ],
    approachHeading: "How I approach management & HR",
    approachIntro: "A structured, four-step framework applicable across teams and business operations.",
    approachSteps: [
      {
        step: "01",
        title: "Assess & listen",
        description: "Understand team dynamics, stakeholder expectations, and real operational constraints.",
      },
      {
        step: "02",
        title: "Plan & structure",
        description: "Gather facts, clarify objectives, and map practical steps with clear ownership.",
      },
      {
        step: "03",
        title: "Communicate & align",
        description: "Share concise updates, documentation, and expectations so everyone moves together.",
      },
      {
        step: "04",
        title: "Execute & improve",
        description: "Follow through on commitments, review outcomes, and refine processes continuously.",
      },
    ],
  },
  strengths: {
    introduction:
      "Well-rounded Management and HR competencies built through postgraduate business education, structured fieldwork, and active workplace involvement.",
    items: [
      {
        key: "team",
        tag: "People & HR",
        title: "Leadership & team coordination",
        description:
          "Encouraging collaboration, fostering constructive workplace relationships, and keeping shared goals visible across team responsibilities.",
        highlights: ["Team alignment", "Ownership mindset", "People support"],
      },
      {
        key: "communication",
        tag: "Communication",
        title: "Professional communication",
        description:
          "Delivering clear, respectful, and structured messages in written reports, workplace documentation, and day-to-day stakeholder conversations.",
        highlights: ["Stakeholder updates", "Active listening", "Written clarity"],
      },
      {
        key: "time",
        tag: "Operations",
        title: "Planning, time & task management",
        description:
          "Breaking objectives into prioritised action plans, coordinating schedules, balancing multiple commitments, and delivering reliably on deadline.",
        highlights: ["Prioritisation", "Workflow discipline", "Deadline focus"],
      },
      {
        key: "report",
        tag: "Insights",
        title: "Research, analysis & reporting",
        description:
          "Collecting structured information through surveys and observation, then synthesising findings into concise, decision-ready summaries and reports.",
        highlights: ["Survey & data collection", "Structured reporting", "Process insights"],
      },
    ],
    capabilitiesHeading: "Additional Management & HR competencies",
    capabilities: [
      "HR Operations & Admin",
      "Talent & Onboarding Support",
      "Employee Engagement",
      "Goal & Task Tracking",
      "Cross-Functional Coordination",
      "Business Documentation",
      "Change & Digital Readiness",
      "Continuous Learning",
    ],
  },
  education: {
    introduction:
      "An academic journey progressing from strong communication and analytical foundations to postgraduate management and human resources training.",
    degrees: [
      {
        dates: "Dec 2025 – Apr 2027",
        duration: "Expected 2027",
        title: "MBA (Rural)",
        level: "Master’s degree",
        institution: "Gujarat Vidyapith",
        status: "In progress",
        summary:
          "Postgraduate business programme developing capabilities in general management, human resources, organisational planning, leadership, and applied field research.",
        focusAreas: ["Human Resources", "Business Management", "Organisational Planning"],
        current: true,
      },
      {
        dates: "Jul 2022 – Apr 2025",
        duration: "3 years",
        title: "Bachelor of Arts",
        level: "Bachelor’s degree",
        institution: "Saurashtra University",
        status: "Completed",
        summary:
          "Undergraduate degree strengthening communication, critical thinking, analytical reading, and an understanding of people and organisational context.",
        focusAreas: ["Communication", "Critical Thinking", "Social Context"],
      },
    ],
    directionHeading: "Target roles & career focus",
    directionBody:
      "Ready to contribute within structured business environments where dependable coordination, clear reporting, and people-first management create lasting value.",
    directionPoints: [
      "Human Resources & People Operations",
      "Management Trainee & Administration",
      "Business Operations & Project Coordination",
    ],
    interestsHeading: "Beyond the desk",
    interests: [
      {
        key: "fitness",
        title: "Fitness",
        description: "Builds discipline, resilience, and consistent focus every day.",
      },
      {
        key: "travel",
        title: "Travel",
        description: "Strengthens adaptability and perspective across diverse people and places.",
      },
      {
        key: "tech",
        title: "Technology",
        description: "Ongoing curiosity for digital tools that streamline business and HR workflows.",
      },
    ],
  },
  contact: {
    availability: "Available for conversations",
    introduction:
      "Whether you are hiring for Management or HR roles, management trainee programmes, internships, or collaborative projects, I’d be glad to connect.",
    location,
    timezoneNote: "India Standard Time (IST)",
    copyLabel: "Copy",
    copiedLabel: "Copied",
    form: {
      heading: "Send a message",
      instructions:
        "Compose your message below to open a pre-filled draft in your preferred email app or Gmail.",
      nameLabel: "Your name",
      namePlaceholder: "e.g. Ananya Mehta",
      subjectLabel: "Subject",
      subjectPlaceholder: "e.g. Management / HR opportunity",
      messageLabel: "Message",
      messagePlaceholder:
        "Share a brief note about the role, team, or initiative you would like to discuss...",
      submitLabel: "Open email app",
      gmailLabel: "Compose in Gmail",
      emptyFieldMessage: "Please enter text in this field.",
      note: "Draft opens locally — review before sending.",
    },
    channels: {
      email: {
        key: "email",
        title: "Email",
        label: email,
        href: `mailto:${email}`,
        copyable: true,
      },
      phone: {
        key: "phone",
        title: "Phone",
        label: phoneDisplay,
        href: "tel:+918200293222",
        copyable: true,
      },
      linkedIn: {
        key: "linkedIn",
        title: "LinkedIn",
        label: "linkedin.com/in/parth-parmar",
        href: "https://www.linkedin.com/in/parth-parmar-588b6b368",
        copyable: false,
      },
    },
  },
  footer: {
    tagline: "Management · HR · Operations · Strategy",
    copyright: `© ${new Date().getFullYear()} ${name}. Built for people & performance.`,
  },
};
