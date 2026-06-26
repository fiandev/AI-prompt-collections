import React from "react";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-section">
          <h4>Resources</h4>
          <a href="https://www.cliprise.app/" target="_blank" rel="noopener noreferrer">Cliprise</a>
          <a href="https://www.cliprise.app/learn" target="_blank" rel="noopener noreferrer">Learn</a>
          <a href="https://www.cliprise.app/models" target="_blank" rel="noopener noreferrer">Models</a>
          <a href="https://www.cliprise.app/pricing" target="_blank" rel="noopener noreferrer">Pricing</a>
        </div>
        <div className="footer-section">
          <h4>Features</h4>
          <a href="https://www.cliprise.app/features/ai-image-generator" target="_blank" rel="noopener noreferrer">AI Image Generator</a>
          <a href="https://www.cliprise.app/features/ai-art-generator" target="_blank" rel="noopener noreferrer">AI Art Generator</a>
          <a href="https://www.cliprise.app/features/pro-image-editor" target="_blank" rel="noopener noreferrer">Pro Image Editor</a>
          <a href="https://www.cliprise.app/features/ai-logo-generator" target="_blank" rel="noopener noreferrer">AI Logo Generator</a>
        </div>
        <div className="footer-section">
          <h4>GitHub</h4>
          <a href="https://github.com/cliprise/best-ai-image-generator-resources" target="_blank" rel="noopener noreferrer">Best AI Image Generator Resources</a>
          <a href="https://github.com/cliprise/awesome-gpt-image-2-prompts" target="_blank" rel="noopener noreferrer">GPT Image Prompts</a>
          <a href="https://github.com/cliprise/awesome-text-to-image-ai-prompts" target="_blank" rel="noopener noreferrer">Text-to-Image Prompts</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>This is an educational prompt and workflow resource. For real generation, editing, model access, and production workflows, visit <a href="https://www.cliprise.app/" target="_blank" rel="noopener noreferrer">Cliprise</a>.</p>
      </div>
    </footer>
  );
}
