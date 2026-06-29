import React, { useState, useCallback } from "react";
import { Card } from "../components/Card";
import { useFilteredContent } from "../hooks/useFilteredContent";
import { imageModels, videoModels, type ModelInfo } from "../data/content";

type TabId = "image" | "video";

export function ModelsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("image");

  const searchFields = useCallback(
    (item: ModelInfo) => [item.name],
    []
  );

  const filteredImageModels = useFilteredContent(imageModels, searchFields);
  const filteredVideoModels = useFilteredContent(videoModels, searchFields);

  const models = activeTab === "image" ? filteredImageModels : filteredVideoModels;

  return (
    <div className="page models-page">
      <h1 className="page-title">AI Models</h1>
      <p className="page-subtitle">
        Explore image generation, editing, and video models from the open-source AI community.
      </p>

      <div className="tabs">
        <button
          className={`tab ${activeTab === "image" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("image")}
        >
          Image Models ({filteredImageModels.length})
        </button>
        <button
          className={`tab ${activeTab === "video" ? "tab-active" : ""}`}
          onClick={() => setActiveTab("video")}
        >
          Video Models ({filteredVideoModels.length})
        </button>
      </div>

      <div className="card-grid">
        {models.map((model) => (
          <Card
            key={model.url}
            title={model.name}
            href={model.url}
            className="model-card"
          >
            <span className="card-link-text">View Model &rarr;</span>
          </Card>
        ))}
      </div>

      {models.length === 0 && (
        <div className="empty-state">
          <p>No models match your search.</p>
        </div>
      )}
    </div>
  );
}
