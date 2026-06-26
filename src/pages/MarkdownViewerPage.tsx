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

        // Derive base URL from rawUrl by stripping the filename
        const baseUrl = res!.rawUrl.replace(/\/[^/]+$/, '/');

        // Custom renderer to rewrite relative URLs to absolute GitHub raw URLs
        const renderer = new marked.Renderer();
        renderer.image = ({ href, title, text }: { href: string; title: string | null; text: string }) => {
          const resolvedHref = (href && !href.match(/^(https?:)?\/\//) && !href.startsWith('#'))
            ? baseUrl + href.replace(/^\.\//, '')
            : href;
          const titleAttr = title ? ` title="${title}"` : '';
          return `<img src="${resolvedHref}" alt="${text || ''}"${titleAttr} />`;
        };
        renderer.link = ({ href, title, tokens }: { href: string; title: string | null; tokens: any[] }) => {
          const linkText = tokens?.map((t: any) => t.raw || t.text || '').join('') || '';
          const resolvedHref = (href && !href.match(/^(https?:)?\/\//) && !href.startsWith('#'))
            ? baseUrl + href.replace(/^\.\//, '')
            : href;
          const titleAttr = title ? ` title="${title}"` : '';
          return `<a href="${resolvedHref}"${titleAttr} target="_blank" rel="noopener noreferrer">${linkText}</a>`;
        };

        const rendered = await marked(text, { renderer });
        const sanitized = DOMPurify.sanitize(rendered, {
          ADD_TAGS: ['details', 'summary'],
          ALLOWED_ATTR: ['style', 'align', 'open', 'href', 'src', 'alt', 'title', 'target', 'rel', 'class', 'id'],
        });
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
