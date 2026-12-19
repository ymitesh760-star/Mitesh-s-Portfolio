import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function JourneyTimeline() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".journey-line-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: true,
          },
        }
      );

      gsap.from(".journey-node", {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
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
    <section id="journey" ref={sectionRef} className="chapter-section journey-section">
      <div className="section-container">
        <div className="chapter-header">
          <span className="chapter-index">CHAPTER 05</span>
          <span className="chapter-divider" aria-hidden="true" />
          <span className="chapter-label">DEVELOPER JOURNEY &amp; CERTIFICATIONS</span>
        </div>

        <h2 className="section-title">
          EVOLUTION <span className="text-electric">TIMELINE</span>
        </h2>

        <div className="journey-track">
          {JOURNEY_MILESTONES.map((item, idx) => (
            <div key={item.phase} className="journey-node">
              <div className="journey-marker">
                <span className="journey-num">0{idx + 1}</span>
                <span className="journey-line" aria-hidden="true">
                  <span className="journey-line-fill" />
                </span>
              </div>

              <div className="journey-content">
                <span className="journey-phase">{item.phase}</span>
                <h3 className="journey-title">{item.title}</h3>
                <p className="journey-subtitle">{item.subtitle}</p>
                <p className="journey-desc">{item.description}</p>

                <div className="lab-tech-row">
                  {item.tags.map((tag) => (
                    <span key={tag} className="lab-tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>

                {item.certificates && (
                  <div className="cert-links-row">
                    {item.certificates.map((cert) => (
                      <a
                        key={cert.label}
                        href={cert.href}
                        target="_blank"
                        rel="noreferrer"
                        className="cert-link"
                      >
                        <span>VIEW {cert.label.toUpperCase()} PDF</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
