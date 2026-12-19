import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

function PathfindingMiniLab() {
  const ROWS = 7;
  const COLS = 12;
  const start = "3-1";
  const end = "3-10";
  const walls = new Set(["1-4", "2-4", "3-4", "4-4", "5-4", "2-7", "3-7", "4-7"]);
  const [visited, setVisited] = useState(new Set());
  const [path, setPath] = useState(new Set());
  const [running, setRunning] = useState(false);

  const runBFS = () => {
    if (running) return;
    setRunning(true);
    setVisited(new Set());
    setPath(new Set());

    const queue = [[3, 1]];
    const seen = new Set([start]);
    const parent = {};
    const order = [];
    const dirs = [
      [0, 1],
      [1, 0],
      [0, -1],
      [-1, 0],
    ];

    let found = false;
    while (queue.length > 0 && !found) {
      const [r, c] = queue.shift();
      const key = `${r}-${c}`;
      if (key !== start && key !== end) order.push(key);
      if (key === end) {
        found = true;
        break;
      }
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        const nKey = `${nr}-${nc}`;
        if (
          nr >= 0 &&
          nr < ROWS &&
          nc >= 0 &&
          nc < COLS &&
          !walls.has(nKey) &&
          !seen.has(nKey)
        ) {
          seen.add(nKey);
          parent[nKey] = key;
          queue.push([nr, nc]);
        }
      }
    }

    order.forEach((k, idx) => {
      setTimeout(() => {
        setVisited((prev) => new Set(prev).add(k));
        if (idx === order.length - 1) {
          const finalPath = new Set();
          let curr = end;
          while (curr && parent[curr]) {
            if (curr !== end && curr !== start) finalPath.add(curr);
            curr = parent[curr];
          }
          setPath(finalPath);
          setRunning(false);
        }
      }, idx * 18);
    });
  };

  return (
    <div className="pf-mini-lab">
      <div className="pf-mini-header">
        <span className="pf-mini-label">LIVE BFS SANDBOX</span>
        <button type="button" onClick={runBFS} className="pf-run-btn" disabled={running}>
          {running ? "TRACING..." : "RUN BFS"}
        </button>
      </div>
      <div className="pf-grid" role="img" aria-label="Interactive pathfinding grid">
        {Array.from({ length: ROWS }).map((_, r) =>
          Array.from({ length: COLS }).map((__, c) => {
            const key = `${r}-${c}`;
            const isStart = key === start;
            const isEnd = key === end;
            const isWall = walls.has(key);
            const isPath = path.has(key);
            const isVisited = visited.has(key);
            let cls = "pf-cell";
            if (isStart) cls += " is-start";
            else if (isEnd) cls += " is-end";
            else if (isWall) cls += " is-wall";
            else if (isPath) cls += " is-path";
            else if (isVisited) cls += " is-visited";
            return <div key={key} className={cls} />;
          })
        )}
      </div>
    </div>
  );
}

export default function ProjectsLab() {
  const sectionRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".lab-panel").forEach((panel) => {
        const visual = panel.querySelector(".lab-panel-visual");
        const info = panel.querySelector(".lab-panel-info");
        if (visual) {
          gsap.fromTo(
            visual,
            { clipPath: "inset(18% 0 18% 0)", scale: 1.05, opacity: 0.4 },
            {
              clipPath: "inset(0% 0 0% 0)",
              scale: 1,
              opacity: 1,
              duration: 1.0,
              ease: "power3.out",
              scrollTrigger: {
                trigger: panel,
                start: "top 80%",
                once: true,
              },
            }
          );
        }
        if (info) {
          gsap.from(info, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 80%",
              once: true,
            },
          });
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="chapter-section projects-section">
      <div className="section-container">
        <div className="chapter-header">
          <span className="chapter-index">CHAPTER 03</span>
          <span className="chapter-divider" aria-hidden="true" />
          <span className="chapter-label">THE DIGITAL LAB // SELECTED WORKS</span>
        </div>

        <h2 className="section-title">
          ENGINEERED <span className="text-electric">SYSTEMS</span>
        </h2>

        <div className="lab-showcase-list">
          {PROJECTS.map((project, idx) => (
            <article
              key={project.id}
              className={`lab-panel ${idx % 2 === 1 ? "is-reversed" : ""}`}
            >
              <div className="lab-panel-meta">
                <span className="lab-index">{project.index}</span>
                <span className="lab-cat">{project.category}</span>
                <span className="lab-year">{project.year}</span>
              </div>

              <div className="lab-panel-grid">
                <div className="lab-panel-info">
                  <h3 className="lab-title">{project.title}</h3>
                  <p className="lab-desc">{project.shortDesc}</p>

                  <div className="lab-tech-row">
                    {project.tech.map((t) => (
                      <span key={t} className="lab-tech-tag">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="lab-actions">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="btn-electric"
                    >
                      <span>EXPLORE CASE STUDY</span>
                      <span aria-hidden="true">↗</span>
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-outline"
                    >
                      GITHUB
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline"
                      >
                        LIVE DEMO
                      </a>
                    )}
                  </div>
                </div>

                <div className="lab-panel-visual">
                  {project.isInteractivePathfinding ? (
                    <PathfindingMiniLab />
                  ) : project.image ? (
                    <div className="lab-image-mask">
                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <div className="lab-blueprint-preview">
                      <div className="blueprint-grid-bg" aria-hidden="true" />
                      <span className="blueprint-code">{`// ${project.id.toUpperCase()}`}</span>
                      <span className="blueprint-title">{project.title}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeProject && (
        <div
          className="case-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div className="case-modal" onClick={(e) => e.stopPropagation()}>
            <div className="case-modal-top">
              <span className="lab-index">
                {activeProject.index} // {activeProject.category}
              </span>
              <button
                type="button"
                className="case-close-btn"
                onClick={() => setActiveProject(null)}
                aria-label="Close case study"
              >
                ESC / CLOSE
              </button>
            </div>

            <h3 id="case-modal-title" className="case-modal-title">
              {activeProject.title}
            </h3>
            <p className="case-modal-desc">{activeProject.fullDesc}</p>

            <div className="lab-tech-row">
              {activeProject.tech.map((t) => (
                <span key={t} className="lab-tech-tag">
                  {t}
                </span>
              ))}
            </div>

            <div className="lab-actions" style={{ marginTop: "2rem" }}>
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-electric"
              >
                VIEW REPOSITORY ↗
              </a>
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  LAUNCH LIVE DEMO ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
