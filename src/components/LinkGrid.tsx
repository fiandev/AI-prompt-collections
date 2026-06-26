import React from "react";

interface LinkItem {
  title: string;
  url: string;
  description?: string;
}

interface LinkGridProps {
  items: LinkItem[];
  columns?: 2 | 3 | 4;
}

export function LinkGrid({ items, columns = 3 }: LinkGridProps) {
  return (
    <div className={`link-grid link-grid-${columns}`}>
      {items.map((item) => (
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
      ))}
    </div>
  );
}
