import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { IDENTITY } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-anim", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="chapter-section about-section">
      <div className="section-container">
        <div className="chapter-header about-anim">
          <span className="chapter-index">CHAPTER 02</span>
          <span className="chapter-divider" aria-hidden="true" />
          <span className="chapter-label">THE HUMAN BEHIND THE CODE</span>
        </div>

        <div className="about-editorial-grid">
          <div className="about-headline-col">
            <h2 className="editorial-display about-anim">
              ENGINEERING
              <br />
              <span className="text-electric">WITH INTENT.</span>
            </h2>
          </div>

          <div className="about-copy-col">
            <p className="about-lead about-anim">{IDENTITY.aboutLead}</p>
            <p className="about-body about-anim">{IDENTITY.aboutBody}</p>

            <div className="about-specs about-anim">
              <div className="spec-row">
                <span className="spec-key">IDENTITY</span>
                <span className="spec-val">Mitesh Yadav</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">DISCIPLINE</span>
                <span className="spec-val">B.Tech Computer Science &amp; Engineering</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">CORE STACK</span>
                <span className="spec-val">React.js, JavaScript, C++, Python</span>
              </div>
              <div className="spec-row">
                <span className="spec-key">EXPLORING</span>
                <span className="spec-val">AI, Machine Learning &amp; Backend Development</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
