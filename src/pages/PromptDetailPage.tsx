import React from "react";
import { useRouter } from "../context/RouterContext";
import { CodeBlock } from "../components/CodeBlock";
import { Tag } from "../components/Tag";
import { LinkGrid } from "../components/LinkGrid";
import { promptLibrary } from "../data/content";

export function PromptDetailPage() {
  const { params, navigate } = useRouter();
  const prompt = promptLibrary.find((p) => p.id === params.id);

  if (!prompt) {
    return (
      <div className="page">
        <h1>Prompt Not Found</h1>
        <p>The prompt you are looking for does not exist.</p>
        <button className="btn btn-primary" onClick={() => navigate("/prompts")}>
          Back to Prompts
        </button>
      </div>
    );
  }

  return (
    <div className="page prompt-detail-page">
      <button className="btn btn-ghost back-btn" onClick={() => navigate("/prompts")}>
        &larr; Back to Prompts
      </button>

      <h1 className="page-title">{prompt.title}</h1>

      <section className="section">
        <h2>Prompt</h2>
        <CodeBlock code={prompt.prompt} />
      </section>

      <section className="section">
        <h2>Best For</h2>
        <div className="tags-row">
          {prompt.bestFor.map((tag) => (
            <Tag key={tag} label={tag} variant="primary" />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Related Resources</h2>
        <LinkGrid items={prompt.relatedResources} columns={2} />
      </section>
    </div>
  );
}
