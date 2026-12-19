import React, { useEffect, useState } from "react";
import { IDENTITY, FALLBACK_REPOS } from "../data/portfolioData";

export default function GitHubShowcase() {
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${IDENTITY.githubUsername}/repos?sort=updated&per_page=6`)
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API limit");
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setRepos(data.slice(0, 6));
          setStatus("live");
        }
      })
      .catch(() => {
        if (active) setStatus("fallback");
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="github" className="chapter-section github-section">
      <div className="section-container">
        <div className="chapter-header">
          <span className="chapter-index">CHAPTER 06</span>
          <span className="chapter-divider" aria-hidden="true" />
          <span className="chapter-label">GITHUB EXPERIENCE // @{IDENTITY.githubUsername}</span>
        </div>

        <div className="github-top-bar">
          <h2 className="section-title">
            OPEN <span className="text-electric">REPOSITORIES</span>
          </h2>
          <a
            href={IDENTITY.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            VISIT GITHUB PROFILE ↗
          </a>
        </div>

        <div className="github-repo-grid">
          {repos.map((repo) => (
            <a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="repo-panel"
            >
              <div className="repo-panel-top">
                <span className="repo-lang">{repo.language || "Code"}</span>
                <span className="repo-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <h3 className="repo-name">{repo.name}</h3>
              <p className="repo-desc">
                {repo.description || "Repository engineered by Mitesh Yadav."}
              </p>
            </a>
          ))}
        </div>

        <p className="github-status-note">
          {status === "live"
            ? `LIVE_SYNC // FETCHED FROM GITHUB.COM/${IDENTITY.githubUsername.toUpperCase()}`
            : `VERIFIED_ARCHIVE // GITHUB.COM/${IDENTITY.githubUsername.toUpperCase()}`}
        </p>
      </div>
    </section>
  );
}
