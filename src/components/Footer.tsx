import React from "react";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-section">
          <h4>Resources</h4>
          <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer">Hugging Face</a>
          <a href="https://civitai.com" target="_blank" rel="noopener noreferrer">Civitai</a>
          <a href="https://stable-diffusion-art.com" target="_blank" rel="noopener noreferrer">Stable Diffusion Art</a>
          <a href="https://prompthero.com" target="_blank" rel="noopener noreferrer">PromptHero</a>
        </div>
        <div className="footer-section">
          <h4>Tools</h4>
          <a href="https://github.com/AUTOMATIC1111/stable-diffusion-webui" target="_blank" rel="noopener noreferrer">Stable Diffusion WebUI</a>
          <a href="https://github.com/comfyanonymous/ComfyUI" target="_blank" rel="noopener noreferrer">ComfyUI</a>
          <a href="https://github.com/invoke-ai/InvokeAI" target="_blank" rel="noopener noreferrer">InvokeAI</a>
          <a href="https://github.com/xinntao/Real-ESRGAN" target="_blank" rel="noopener noreferrer">Real-ESRGAN</a>
        </div>
        <div className="footer-section">
          <h4>Community</h4>
          <a href="https://lexica.art" target="_blank" rel="noopener noreferrer">Lexica.art</a>
          <a href="https://openart.ai" target="_blank" rel="noopener noreferrer">OpenArt.ai</a>
          <a href="https://huggingface.co/spaces" target="_blank" rel="noopener noreferrer">Hugging Face Spaces</a>
          <a href="https://github.com/aishwaryanr/awesome-generative-ai-guide" target="_blank" rel="noopener noreferrer">Awesome Generative AI Guide</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>This is an educational prompt and workflow resource. For real generation, editing, and model access, explore the open-source tools and communities linked above.</p>
      </div>
    </footer>
  );
}
