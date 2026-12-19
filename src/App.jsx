import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import audioEngine from "./audioEngine";
import IntroSequence from "./components/IntroSequence";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectsLab from "./components/ProjectsLab";
import TechArsenal from "./components/TechArsenal";
import JourneyTimeline from "./components/JourneyTimeline";
import GitHubShowcase from "./components/GitHubShowcase";
import ContactSection from "./components/ContactSection";
import PostCreditsGame from "./components/PostCreditsGame";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(() => {
    try {
      return sessionStorage.getItem("mitesh_intro_seen") === "1";
    } catch {
      return false;
    }
  });
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleToggleSound = () => {
    if (soundEnabled) {
      audioEngine.stopAmbient();
      setSoundEnabled(false);
    } else {
      audioEngine.playAmbient();
      setSoundEnabled(true);
    }
  };

  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -36 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="ed-app">
      <CustomCursor />
      {!introDone && <IntroSequence onComplete={() => setIntroDone(true)} />}

      <Navbar
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onNavigate={handleNavigate}
      />

      <main>
        <HeroSection onNavigate={handleNavigate} ready={introDone} />
        <AboutSection />
        <ProjectsLab />
        <TechArsenal />
        <JourneyTimeline />
        <GitHubShowcase />
        <ContactSection onOpenCredits={() => setShowCredits(true)} />
      </main>

      {showCredits && <PostCreditsGame onExit={() => setShowCredits(false)} />}
    </div>
  );
}
