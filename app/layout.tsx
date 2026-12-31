import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { IntroLoader } from "../components/IntroLoader";
import { profile } from "../data/profile";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: profile.metadata.title,
  description: profile.metadata.description,
  keywords: profile.metadata.keywords,
  authors: [{ name: profile.name }],
  openGraph: {
    title: profile.metadata.title,
    description: profile.metadata.description,
    type: "website",
    locale: "en_IN",
    siteName: profile.name,
  },
  twitter: {
    card: "summary",
    title: profile.metadata.title,
    description: profile.metadata.description,
  },
  icons: {
    icon: {
      url: profile.logo.src,
      type: "image/png",
      sizes: `${profile.logo.size}x${profile.logo.size}`,
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id={profile.navigation.homeId} className={spaceGrotesk.className}>
        <IntroLoader />
        {children}
      </body>
    </html>
  );
}
