import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TECH_ARSENAL } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

export default function TechArsenal() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(TECH_ARSENAL[0].category);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".arsenal-row", {
        x: -30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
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
    <section id="arsenal" ref={sectionRef} className="chapter-section arsenal-section">
      <div className="section-container">
        <div className="chapter-header">
          <span className="chapter-index">CHAPTER 04</span>
          <span className="chapter-divider" aria-hidden="true" />
          <span className="chapter-label">ENGINEERING ARSENAL</span>
        </div>

        <h2 className="section-title">
          TECHNICAL <span className="text-electric">STACK</span>
        </h2>

        <div className="arsenal-matrix">
          {TECH_ARSENAL.map((group) => {
            const isActive = activeCategory === group.category;
            return (
              <div
                key={group.category}
                className={`arsenal-row ${isActive ? "is-active" : ""}`}
                onMouseEnter={() => setActiveCategory(group.category)}
                onFocus={() => setActiveCategory(group.category)}
                tabIndex={0}
              >
                <div className="arsenal-cat-col">
                  <span className="arsenal-code">{group.code}</span>
                  <h3 className="arsenal-cat-name">{group.category}</h3>
                </div>
                <div className="arsenal-items-col">
                  {group.items.map((item) => (
                    <span key={item} className="arsenal-item-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
