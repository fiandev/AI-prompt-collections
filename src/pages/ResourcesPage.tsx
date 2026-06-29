import React, { useState, useCallback, useMemo } from "react";
import { LinkGrid } from "../components/LinkGrid";
import { useSearch } from "../context/SearchContext";
import { useDebounce } from "../hooks/useDebounce";
import { recommendedResources, type ResourceLink } from "../data/content";

interface ResourceSection {
  id: string;
  title: string;
  items: ResourceLink[];
}

export function ResourcesPage() {
  const [openSections, setOpenSections] = useState<Set<string>>(
    new Set(["coreFeatures", "startingGuides", "bestPractices", "modelGuides", "comparisons", "workflowGuides"])
  );

  const { query } = useSearch();
  const debouncedQuery = useDebounce(query, 200);

  const sections: ResourceSection[] = useMemo(() => [
    { id: "coreFeatures", title: "Core Feature Pages", items: recommendedResources.coreFeatures },
    { id: "startingGuides", title: "Best Starting Guides", items: recommendedResources.startingGuides },
    { id: "bestPractices", title: "Best Practice Guides", items: recommendedResources.bestPractices },
    { id: "modelGuides", title: "Model Guides for AI Image Creation", items: recommendedResources.modelGuides },
    { id: "comparisons", title: "Comparisons for Model Selection", items: recommendedResources.comparisons },
    { id: "workflowGuides", title: "Workflow Guides", items: recommendedResources.workflowGuides },
  ], []);

  const filteredSections = useMemo(() => {
    if (!debouncedQuery.trim()) return sections;
    const lowerQuery = debouncedQuery.toLowerCase();
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          item.title.toLowerCase().includes(lowerQuery)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, debouncedQuery]);

  const toggleSection = useCallback((id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <div className="page resources-page">
      <h1 className="page-title">Recommended Resources</h1>
      <p className="page-subtitle">
        Curated open-source and community resources organized by category. Click sections to expand or collapse.
      </p>

      <div className="resource-sections">
        {filteredSections.map((section) => (
          <div key={section.id} className="resource-section">
            <button
              className="resource-section-header"
              onClick={() => toggleSection(section.id)}
              aria-expanded={openSections.has(section.id)}
            >
              <span className="resource-section-title">
                {section.title} ({section.items.length})
              </span>
              <span className={`chevron ${openSections.has(section.id) ? "open" : ""}`}>
                &#9660;
              </span>
            </button>

            {openSections.has(section.id) && (
              <div className="resource-section-body">
                <LinkGrid items={section.items} columns={2} />
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredSections.length === 0 && (
        <div className="empty-state">
          <p>No resources match your search.</p>
        </div>
      )}
    </div>
  );
}
