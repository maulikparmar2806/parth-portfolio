import { About } from "../components/About";
import { Contact } from "../components/Contact";
import { Education } from "../components/Education";
import { Footer } from "../components/Footer";
import { Hero } from "../components/Hero";
import { Navbar } from "../components/Navbar";
import { Research } from "../components/Research";
import { Strengths } from "../components/Strengths";
import { profile } from "../data/profile";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id={profile.navigation.skipHref.slice(1)} tabIndex={-1}>
        <Hero />
        <About />
        <Research />
        <Strengths />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
