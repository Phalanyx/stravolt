import { useEffect } from "react";
import {
  faqs,
  type LandingProps,
} from "../data";
import { useReveal } from "../hooks";
import Benefits from "../components/Benefits";
import Faq from "../components/Faq";
import FinalCta from "../components/FinalCta";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import Nav from "../components/Nav";
import Shift from "../components/Shift";
import TaglineReveal from "../components/TaglineReveal";
import Trust from "../components/Trust";

export default function LandingPage(props: LandingProps) {
  useReveal();

  useEffect(() => {
    document.documentElement.dataset.landingReady = "true";
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Stravolt",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Web",
        description:
          "Live telemetry and automatic trip history for Tesla owners, connected through the official Tesla Fleet API.",
        url: props.siteUrl,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <Nav
        signedIn={props.signedIn}
        paths={{
          rootPath: props.rootPath,
          signUpPath: props.signUpPath,
          signInPath: props.signInPath,
          dashboardPath: props.dashboardPath,
        }}
      />

      <main id="main">
        <Hero
          signedIn={props.signedIn}
          signUpPath={props.signUpPath}
          dashboardPath={props.dashboardPath}
        />
        <Shift />
        <Benefits />
        <TaglineReveal />
        <HowItWorks />
        <Trust />
        <Faq />
        <FinalCta
          signedIn={props.signedIn}
          signUpPath={props.signUpPath}
          dashboardPath={props.dashboardPath}
        />
      </main>

      <Footer
        signedIn={props.signedIn}
        year={props.year}
        paths={{
          rootPath: props.rootPath,
          signUpPath: props.signUpPath,
          signInPath: props.signInPath,
          dashboardPath: props.dashboardPath,
          privacyPath: props.privacyPath,
          termsPath: props.termsPath,
        }}
      />
    </div>
  );
}
