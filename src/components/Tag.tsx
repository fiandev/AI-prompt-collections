import React from "react";

interface TagProps {
  label: string;
  variant?: "default" | "primary" | "success";
  onClick?: () => void;
}

export function Tag({ label, variant = "default", onClick }: TagProps) {
  if (onClick) {
    return (
      <button className={`tag tag-${variant} tag-clickable`} onClick={onClick}>
        {label}
      </button>
    );
  }

  return <span className={`tag tag-${variant}`}>{label}</span>;
}
