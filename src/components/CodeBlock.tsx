import React from "react";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = "text" }: CodeBlockProps) {
  const [copyState, copy] = useCopyToClipboard();

  return (
    <div className="code-block">
      <div className="code-block-header">
        <span className="code-block-lang">{language}</span>
        <button
          className="code-block-copy"
          onClick={() => copy(code)}
          aria-label="Copy to clipboard"
        >
          {copyState.copied ? (
            <span className="copy-success">Copied!</span>
          ) : (
            <span>Copy</span>
          )}
        </button>
      </div>
      <pre className="code-block-content">
        <code>{code}</code>
      </pre>
    </div>
  );
}
