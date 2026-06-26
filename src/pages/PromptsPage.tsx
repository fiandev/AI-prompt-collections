import React, { useState, useCallback } from "react";
import { useRouter } from "../context/RouterContext";
import { Card } from "../components/Card";
import { CodeBlock } from "../components/CodeBlock";
import { Tag } from "../components/Tag";
import { Modal } from "../components/Modal";
import { useFilteredContent } from "../hooks/useFilteredContent";
import { promptLibrary, type PromptEntry } from "../data/content";

export function PromptsPage() {
  const { navigate } = useRouter();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [modalPrompt, setModalPrompt] = useState<PromptEntry | null>(null);

  const searchFields = useCallback(
    (item: PromptEntry) => [item.title, item.prompt, ...item.bestFor],
    []
  );

  const filteredPrompts = useFilteredContent(promptLibrary, searchFields);

  return (
    <div className="page prompts-page">
      <h1 className="page-title">Prompt Library</h1>
      <p className="page-subtitle">
        Curated AI image generation prompts. Click to expand, copy, or view details.
      </p>

      <div className="prompts-list">
        {filteredPrompts.map((prompt) => (
          <div key={prompt.id} className="prompt-card">
            <div className="prompt-card-header">
              <h3 className="prompt-card-title">{prompt.title}</h3>
              <div className="prompt-card-actions">
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() =>
                    setExpandedId(expandedId === prompt.id ? null : prompt.id)
                  }
                >
                  {expandedId === prompt.id ? "Collapse" : "Expand"}
                </button>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => setModalPrompt(prompt)}
                >
                  Quick View
                </button>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => navigate(`/prompts/${prompt.id}`)}
                >
                  Details
                </button>
              </div>
            </div>

            {expandedId === prompt.id && (
              <div className="prompt-card-body">
                <CodeBlock code={prompt.prompt} />
                <div className="prompt-card-tags">
                  <strong>Best for:</strong>
                  <div className="tags-row">
                    {prompt.bestFor.map((tag) => (
                      <Tag key={tag} label={tag} variant="primary" />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {expandedId !== prompt.id && (
              <p className="prompt-card-preview">
                {prompt.prompt.slice(0, 150)}...
              </p>
            )}
          </div>
        ))}
      </div>

      {filteredPrompts.length === 0 && (
        <div className="empty-state">
          <p>No prompts match your search. Try different keywords.</p>
        </div>
      )}

      <Modal
        isOpen={modalPrompt !== null}
        onClose={() => setModalPrompt(null)}
        title={modalPrompt?.title ?? ""}
      >
        {modalPrompt && (
          <div className="modal-prompt-detail">
            <CodeBlock code={modalPrompt.prompt} />
            <div className="prompt-card-tags" style={{ marginTop: "1rem" }}>
              <strong>Best for:</strong>
              <div className="tags-row">
                {modalPrompt.bestFor.map((tag) => (
                  <Tag key={tag} label={tag} variant="primary" />
                ))}
              </div>
            </div>
            <button
              className="btn btn-primary"
              style={{ marginTop: "1rem" }}
              onClick={() => {
                setModalPrompt(null);
                navigate(`/prompts/${modalPrompt.id}`);
              }}
            >
              View Full Details
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}
