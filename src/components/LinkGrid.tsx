import React from "react";

interface LinkItem {
  title: string;
  url: string;
  description?: string;
  id?: string;
}

interface LinkGridProps {
  items: LinkItem[];
  columns?: 2 | 3 | 4;
  onItemClick?: (item: LinkItem) => void;
}

export function LinkGrid({ items, columns = 3, onItemClick }: LinkGridProps) {
  return (
    <div className={`link-grid link-grid-${columns}`}>
      {items.map((item) =>
        onItemClick ? (
          <button
            key={item.id || item.url}
            className="link-grid-item"
            onClick={() => onItemClick(item)}
            type="button"
            role="link"
          >
            <span className="link-grid-title">{item.title}</span>
            {item.description && (
              <span className="link-grid-desc">{item.description}</span>
            )}
            <span className="link-grid-arrow">&rarr;</span>
          </button>
        ) : (
          <a
            key={item.url}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="link-grid-item"
          >
            <span className="link-grid-title">{item.title}</span>
            {item.description && (
              <span className="link-grid-desc">{item.description}</span>
            )}
            <span className="link-grid-arrow">&rarr;</span>
          </a>
        )
      )}
    </div>
  );
}
