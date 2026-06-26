import React from "react";
import { useRouter } from "../context/RouterContext";
import { Card } from "../components/Card";
import { LinkGrid } from "../components/LinkGrid";
import {
  siteTitle,
  siteDescription,
  disclaimer,
  clipriseUrl,
  quickLinks,
  relatedGitHubResources,
  whatThisRepositoryIs,
  promptLibrary,
} from "../data/content";

export function HomePage() {
  const { navigate } = useRouter();

  return (
    <div className="page home-page">
      <section className="hero">
        <h1 className="hero-title">{siteTitle}</h1>
        <div className="hero-description">
          <p>{siteDescription.split("\n\n")[0]}</p>
          <p>{siteDescription.split("\n\n")[1]}</p>
        </div>
        <div className="hero-disclaimer">
          <p>{disclaimer} <a href={clipriseUrl} target="_blank" rel="noopener noreferrer">Visit Cliprise</a></p>
        </div>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => navigate("/prompts")}>
            Browse Prompts
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/guides")}>
            Learn the Formula
          </button>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Quick Links</h2>
        <div className="quick-links-grid">
          {quickLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="quick-link-card"
            >
              <span className="quick-link-goal">{link.goal}</span>
              <span className="quick-link-label">{link.label} &rarr;</span>
            </a>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Featured Prompts</h2>
        <div className="card-grid">
          {promptLibrary.map((prompt) => (
            <Card
              key={prompt.id}
              title={prompt.title}
              description={prompt.prompt.slice(0, 120) + "..."}
              tags={prompt.bestFor.slice(0, 3)}
              onClick={() => navigate(`/prompts/${prompt.id}`)}
            />
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">What This Collection Is</h2>
        <div className="content-block">
          {whatThisRepositoryIs.split("\n").map((line, i) => {
            if (line.startsWith("- ")) {
              return <li key={i}>{line.slice(2)}</li>;
            }
            if (line.trim() === "") return null;
            return <p key={i}>{line}</p>;
          })}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Related GitHub Resources</h2>
        <LinkGrid
          items={relatedGitHubResources.map((r) => ({
            id: r.id,
            title: r.title,
            url: r.url,
            description: r.description,
          }))}
          columns={2}
          onItemClick={(item) => navigate(`/markdown/${item.id}`)}
        />
      </section>
    </div>
  );
}
