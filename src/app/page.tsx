import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Resume } from "@/components/sections/Resume";
import { Skills } from "@/components/sections/Skills";
import { education } from "@/content/education";
import { site } from "@/content/site";
import { hasResume } from "@/lib/resume";
import { siteUrl } from "@/lib/site-url";

// Structured data so search engines can connect the page to a person.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.shortName,
  url: siteUrl,
  email: `mailto:${site.email}`,
  jobTitle: "Software Developer",
  description: site.description,
  address: {
    "@type": "PostalAddress",
    addressRegion: "Andhra Pradesh",
    addressCountry: "IN",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: education.institution,
    address: { "@type": "PostalAddress", addressLocality: education.city, addressCountry: "IN" },
  },
  knowsAbout: ["Android development", "Full-stack web development", "Java", "TypeScript", "Next.js", "NestJS"],
  sameAs: [site.links.github, site.links.linkedin],
};

export default function HomePage() {
  const resumeAvailable = hasResume();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero resumeAvailable={resumeAvailable} />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Resume available={resumeAvailable} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
