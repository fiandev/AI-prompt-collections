import React, { useEffect, useState } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import { useRouter } from "../context/RouterContext";
import { relatedGitHubResources } from "../data/content";

export function MarkdownViewerPage() {
  const { params, navigate } = useRouter();
  const [html, setHtml] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const resource = relatedGitHubResources.find((r) => r.id === params.id);

  useEffect(() => {
    const res = relatedGitHubResources.find((r) => r.id === params.id);
    if (!res) {
      setError("Resource not found.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchMarkdown() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(res!.rawUrl);
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status} ${response.statusText}`);
        }
        const text = await response.text();
        const rendered = await marked(text);
        const sanitized = DOMPurify.sanitize(rendered);
        if (!cancelled) {
          setHtml(sanitized);
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(err.message || "Failed to load markdown content.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchMarkdown();
    return () => {
      cancelled = true;
    };
  }, [params.id]);

  return (
    <div className="page markdown-viewer">
      <button className="btn btn-secondary markdown-back-btn" onClick={() => navigate("/")}>
        &larr; Back
      </button>

      {resource && <h1 className="markdown-viewer-title">{resource.title}</h1>}

      {loading && (
        <div className="markdown-loading">
          <div className="spinner"></div>
          <p>Loading content...</p>
        </div>
      )}

      {error && (
        <div className="markdown-error">
          <p>{error}</p>
          {resource && (
            <a href={resource.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              View on GitHub
            </a>
          )}
        </div>
      )}

      {!loading && !error && (
        <div className="markdown-content" dangerouslySetInnerHTML={{ __html: html }} />
      )}
    </div>
  );
}
