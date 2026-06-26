import React, { useMemo, useCallback } from "react";
import { useSearch } from "../context/SearchContext";
import { useDebounce } from "../hooks/useDebounce";
import { useCases, useCaseIntro } from "../data/content";

const useCaseIcons: Record<string, string> = {
  "AI product images": "&#128722;",
  "AI e-commerce photos": "&#128717;",
  "AI art generation": "&#127912;",
  "AI profile pictures": "&#128100;",
  "AI avatars": "&#129489;",
  "AI YouTube thumbnails": "&#127909;",
  "AI podcast cover art": "&#127911;",
  "AI album art": "&#127926;",
  "AI social media images": "&#128247;",
  "AI ad creatives": "&#128226;",
  "AI logo concepts": "&#127752;",
  "AI fashion photography": "&#128087;",
  "AI real estate visuals": "&#127968;",
  "AI interior design concepts": "&#128715;",
  "AI architecture visualization": "&#127959;",
  "AI background replacement": "&#127749;",
  "AI image editing": "&#9999;",
  "AI photo enhancement": "&#10024;",
  "AI image upscaling": "&#128200;",
  "AI print-on-demand designs": "&#128084;",
  "AI images for video references": "&#127902;",
  "AI image-to-video source frames": "&#127916;",
};

export function UseCasesPage() {
  const { query } = useSearch();
  const debouncedQuery = useDebounce(query, 200);

  const filteredUseCases = useMemo(() => {
    if (!debouncedQuery.trim()) return useCases;
    const lower = debouncedQuery.toLowerCase();
    return useCases.filter((uc) => uc.toLowerCase().includes(lower));
  }, [debouncedQuery]);

  return (
    <div className="page use-cases-page">
      <h1 className="page-title">Best Use Cases for AI Image Generation</h1>
      <p className="page-subtitle">{useCaseIntro}</p>

      <div className="use-cases-grid">
        {filteredUseCases.map((useCase) => (
          <div key={useCase} className="use-case-card">
            <span
              className="use-case-icon"
              dangerouslySetInnerHTML={{ __html: useCaseIcons[useCase] || "&#128640;" }}
            />
            <span className="use-case-label">{useCase}</span>
          </div>
        ))}
      </div>

      {filteredUseCases.length === 0 && (
        <div className="empty-state">
          <p>No use cases match your search.</p>
        </div>
      )}
    </div>
  );
}
