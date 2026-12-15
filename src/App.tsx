import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import VideoShowcase from "./components/VideoShowcase";
import Services from "./components/Services";
import Blog from "./components/Blog";
import Gallery from "./components/Gallery";
import PandaSection, { DevotionalBanner } from "./components/PandaSection";
import { InquiryForm, SocialStrip } from "./components/Contact";
import Footer, { FloatingWhatsApp } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-ink antialiased">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <VideoShowcase />
        <Services />
        <Blog />
        <Gallery />
        <DevotionalBanner />
        <PandaSection />
        <InquiryForm />
        <SocialStrip />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
