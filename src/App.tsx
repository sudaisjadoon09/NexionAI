import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoBanner from "./components/LogoBanner";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Features from "./components/Features";
import Demo from "./components/Demo";
import HowItWorks from "./components/HowItWorks";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

export default function App() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <LogoBanner />
        <Problem />
        <Solution />
        <Features />
        <Demo />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FinalCTA />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating chat widget */}
      <ChatWidget />
    </div>
  );
}
