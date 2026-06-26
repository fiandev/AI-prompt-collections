import React from "react";
import { Tag } from "./Tag";

interface CardProps {
  title: string;
  description?: string;
  tags?: string[];
  onClick?: () => void;
  href?: string;
  children?: React.ReactNode;
  className?: string;
}

export function Card({ title, description, tags, onClick, href, children, className = "" }: CardProps) {
  const content = (
    <>
      <h3 className="card-title">{title}</h3>
      {description && <p className="card-description">{description}</p>}
      {tags && tags.length > 0 && (
        <div className="card-tags">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>
      )}
      {children}
    </>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={`card card-link ${className}`}>
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button className={`card card-button ${className}`} onClick={onClick}>
        {content}
      </button>
    );
  }

  return (
    <div className={`card ${className}`}>
      {content}
    </div>
  );
}
