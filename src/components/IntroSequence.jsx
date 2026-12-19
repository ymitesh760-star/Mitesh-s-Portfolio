import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function IntroSequence({ onComplete }) {
  const curtainRef = useRef(null);
  const textRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    try {
      sessionStorage.setItem("mitesh_intro_seen", "1");
    } catch {
      // ignore
    }
    if (curtainRef.current) {
      gsap.to(curtainRef.current, {
        yPercent: -100,
        duration: 0.95,
        ease: "power4.inOut",
        onComplete: () => onComplete(),
      });
    } else {
      onComplete();
    }
  };

  useEffect(() => {
    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setTimeout(finishIntro, 260);
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 1.45,
      ease: "power2.inOut",
      onUpdate: () => setProgress(Math.round(counter.val)),
    }).fromTo(
      textRef.current,
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
      0.15
    );

    return () => tl.kill();
  }, []);

  return (
    <div ref={curtainRef} className="editorial-curtain" role="dialog" aria-label="Preloader">
      <div className="curtain-top-bar">
        <span className="curtain-kicker">MITESH YADAV // PORTFOLIO</span>
        <span className="curtain-progress">{String(progress).padStart(3, "0")}%</span>
      </div>

      <div ref={textRef} className="curtain-center">
        <h1 className="curtain-title">MITESH</h1>
        <p className="curtain-sub">CREATIVE DEVELOPER</p>
      </div>

      <div className="curtain-bottom-bar">
        <div className="curtain-progress-track">
          <div className="curtain-progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <button type="button" onClick={finishIntro} className="curtain-skip">
          SKIP INTRO →
        </button>
      </div>
    </div>
  );
}
