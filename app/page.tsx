import Header from "./components/Header";
import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import Highlights from "./components/Highlights";
import Stats from "./components/Stats";
import Features from "./components/Features";
import PlatformShowcase from "./components/PlatformShowcase";
import MobileApp from "./components/MobileApp";
import WhyTechHind from "./components/WhyTechHind";
import ProcessFlow from "./components/ProcessFlow";
import ValueProposition from "./components/ValueProposition";
import UseCases from "./components/UseCases";
import Testimonials from "./components/Testimonials";
import About from "./components/About";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import HomeStructuredData from "./components/structured-data/HomeStructuredData";
import { getCaseStudies, getPublishedCustomers, getPublishedMetrics } from "./lib/proof";

export default function Home() {
  // SocialProof, Stats and Testimonials stay hidden until content/proof has real entries.
  const customers = getPublishedCustomers();
  const storyLinks = Object.fromEntries(
    getCaseStudies().map((story) => [story.customer.id, `/customers/${story.slug}`])
  );

  return (
    <main className="min-h-screen">
      <HomeStructuredData />
      <Header />
      <Hero />
      <SocialProof customers={customers} />
      <Highlights />
      <Stats metrics={getPublishedMetrics()} />
      <Features />
      <PlatformShowcase />
      <MobileApp />
      <WhyTechHind />
      <ProcessFlow />
      <ValueProposition />
      <UseCases />
      <Testimonials customers={customers} storyLinks={storyLinks} />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}
