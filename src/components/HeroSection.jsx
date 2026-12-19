import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IDENTITY } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ onNavigate, ready }) {
  const heroRef = useRef(null);
  const visualRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    if (!ready || !heroRef.current) return;
    const ctx = gsap.context(() => {
      // Character-by-character 3D rotation reveal for MITESH
      gsap.from(".hero-char", {
        yPercent: 115,
        rotateX: -75,
        opacity: 0,
        duration: 0.95,
        stagger: 0.045,
        ease: "power4.out",
      });

      // Dramatic mask reveal + horizontal settle for YADAV
      gsap.fromTo(
        ".ed-hero-serif",
        { clipPath: "inset(0 100% 0 0)", x: -40, opacity: 0 },
        {
          clipPath: "inset(0 0% 0 0)",
          x: 0,
          opacity: 1,
          duration: 1.15,
          delay: 0.28,
          ease: "power4.out",
        }
      );

      // Cinematic clip-path reveal for DJ MITESHHH 75 visual
      gsap.fromTo(
        ".ed-art-frame",
        { clipPath: "inset(100% 0 0 0)", scale: 1.08 },
        {
          clipPath: "inset(0% 0 0 0)",
          scale: 1,
          duration: 1.25,
          delay: 0.35,
          ease: "power4.out",
        }
      );

      gsap.from(".ed-hero-fade", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        delay: 0.4,
        ease: "power3.out",
      });

      // Scroll-driven progress bar
      if (progressBarRef.current) {
        gsap.to(progressBarRef.current, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }
    }, heroRef);
    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    const onMove = (e) => {
      if (!visualRef.current) return;
      const rx = (e.clientY / window.innerHeight - 0.5) * -12;
      const ry = (e.clientX / window.innerWidth - 0.5) * 14;
      gsap.to(visualRef.current, {
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 900,
        duration: 0.65,
        ease: "power2.out",
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="hero" ref={heroRef} className="ed-hero">
      <div className="scroll-progress-line" ref={progressBarRef} aria-hidden="true" />
      <div className="ed-container">
        <div className="ed-hero-top ed-hero-fade">
          <span className="ed-mono-label">B.TECH CSE // MUMBAI, INDIA</span>
          <span className="ed-mono-label">CREATIVE DEVELOPER</span>
        </div>

        <h1 className="ed-hero-title" aria-label={IDENTITY.name}>
          <span className="ed-hero-line" style={{ perspective: "800px" }}>
            {IDENTITY.firstName.split("").map((char, idx) => (
              <span key={idx} className="hero-char">
                {char}
              </span>
            ))}
          </span>
          <span className="ed-hero-line ed-hero-serif">{IDENTITY.lastName}</span>
        </h1>

        <div className="ed-hero-composition">
          <div className="ed-hero-copy ed-hero-fade">
            <p className="ed-hero-role-tag">CREATIVE DEVELOPER</p>
            <p className="ed-hero-lead">
              I BUILD DIGITAL EXPERIENCES.
            </p>
            <div className="ed-hero-ctas">
              <button
                type="button"
                onClick={() => onNavigate("projects")}
                className="ed-btn-primary"
                data-cursor="EXPLORE"
              >
                SELECTED WORK ↗
              </button>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="ed-btn-secondary"
                data-cursor="OPEN"
              >
                ABOUT ME
              </button>
            </div>
          </div>

          <div
            ref={visualRef}
            className="ed-hero-art"
            data-cursor="VIEW"
            onClick={() => onNavigate("projects")}
          >
            <div className="ed-art-frame">
              <img src="/projects/dj-miteshhh-75.jpg" alt="DJ MITESHHH 75 creative visual" />
              <span className="ed-art-caption">01 // CREATIVE ENGINEERING</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
