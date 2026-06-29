// ALL content from the Awesome AI Image Generator Prompts collection
// This file preserves every link, prompt, model, resource, and piece of text

export const siteTitle = "Awesome AI Image Generator Prompts, Text-to-Image Workflows and AI Image Editing Guide";

export const siteDescription = `A practical, SEO-friendly and creator-focused collection of AI image generator prompts, text-to-image workflows, AI photo editor ideas, AI art prompts, AI logo generator workflows, AI profile picture prompts, AI product image prompts, and image editing checklists for creators, marketers, designers, e-commerce sellers and agencies.

This repository is designed for people searching for better ways to create, edit and polish images with AI using terms like creating AI images, AI image generator from text, text to image AI, AI photo editor, AI image editor, AI picture editor, free AI image editor, AI art generator, AI logo maker, AI realistic image generator, AI character image generator, AI profile picture generator, and AI image generation workflows.`;

export const disclaimer = `This is an educational prompt and workflow resource. It is not an official page of any third-party model provider. For real generation and model access, explore the open-source tools and communities linked below.`;

export interface QuickLink {
  goal: string;
  label: string;
  url: string;
}

export const quickLinks: QuickLink[] = [
  { goal: "Generate images with Stable Diffusion", label: "Stable Diffusion WebUI", url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui" },
  { goal: "Node-based AI image workflows", label: "ComfyUI", url: "https://github.com/comfyanonymous/ComfyUI" },
  { goal: "Creative AI toolkit", label: "InvokeAI", url: "https://github.com/invoke-ai/InvokeAI" },
  { goal: "Browse community models and prompts", label: "Civitai", url: "https://civitai.com" },
  { goal: "Explore AI models and spaces", label: "Hugging Face", url: "https://huggingface.co" },
  { goal: "Search AI-generated images for inspiration", label: "Lexica.art", url: "https://lexica.art" },
  { goal: "Discover prompts and creators", label: "PromptHero", url: "https://prompthero.com" },
  { goal: "AI art and prompt discovery", label: "OpenArt.ai", url: "https://openart.ai" },
  { goal: "Upscale images with AI", label: "Real-ESRGAN", url: "https://github.com/xinntao/Real-ESRGAN" },
];

export interface RelatedResource {
  id: string;
  title: string;
  url: string;
  rawUrl: string;
  description: string;
}

export const relatedGitHubResources: RelatedResource[] = [
  { id: "stable-diffusion-webui", title: "Stable Diffusion WebUI", url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui", rawUrl: "https://raw.githubusercontent.com/AUTOMATIC1111/stable-diffusion-webui/master/README.md", description: "The most popular open-source UI for Stable Diffusion with extensive features and extensions." },
  { id: "comfyui", title: "ComfyUI", url: "https://github.com/comfyanonymous/ComfyUI", rawUrl: "https://raw.githubusercontent.com/comfyanonymous/ComfyUI/master/README.md", description: "A powerful node-based UI for Stable Diffusion with advanced workflow capabilities." },
  { id: "invokeai", title: "InvokeAI", url: "https://github.com/invoke-ai/InvokeAI", rawUrl: "https://raw.githubusercontent.com/invoke-ai/InvokeAI/main/README.md", description: "A creative engine for Stable Diffusion models with a professional-grade UI." },
  { id: "awesome-stable-diffusion-webui", title: "Awesome Stable Diffusion WebUI", url: "https://github.com/camenduru/stable-diffusion-webui-colab", rawUrl: "https://raw.githubusercontent.com/camenduru/stable-diffusion-webui-colab/main/README.md", description: "Curated collection of Stable Diffusion WebUI resources and Colab notebooks." },
  { id: "awesome-generative-ai-guide", title: "Awesome Generative AI Guide", url: "https://github.com/aishwaryanr/awesome-generative-ai-guide", rawUrl: "https://raw.githubusercontent.com/aishwaryanr/awesome-generative-ai-guide/main/README.md", description: "A comprehensive guide to generative AI research, tools, and applications." },
];

export const whatThisRepositoryIs = `This repository is a curated guide for people who want to create better images with AI.

It includes:

- text-to-image prompt formulas
- AI image generator prompt examples
- realistic image prompts
- AI art prompts
- product photo prompts
- e-commerce image workflows
- AI logo generator prompts
- profile picture and avatar prompts
- YouTube thumbnail prompt ideas
- background removal and editing workflows
- image upscaling checklists
- model selection notes
- responsible AI image generation guidelines
- links to open-source tools, community models, and educational resources

The goal is not to collect random prompts. The goal is to help creators understand **why prompts work**, how to adapt them, and how to turn a single generated image into a usable creative asset.`;

export const whyMoreThanPrompt = `Many beginners think AI image generation is simple:

\`\`\`
Make a beautiful image.
\`\`\`

That usually produces random results.

A stronger prompt gives the model a complete visual brief:

\`\`\`
A realistic product photo of a matte black ceramic coffee mug on a warm wooden table beside a window, soft morning light, shallow depth of field, subtle steam, natural shadows, premium lifestyle photography, clean background, no text, no logo, high detail.
\`\`\`

This works better because it defines:

- subject
- material
- environment
- lighting
- camera feel
- style
- composition
- restrictions
- intended use

A strong AI image workflow is not just "image making AI". It is a repeatable system for turning ideas into useful assets.`;

export const promptFormula = `[Subject] in [environment], [composition], [lighting], [style], [camera/lens feel], [mood], [quality details], [restrictions].`;

export const promptFormulaExample = `A realistic portrait of a startup founder working at a clean desk in a modern office, medium close-up composition, soft window light, natural skin tones, shallow depth of field, editorial business photography style, calm confident mood, high detail, no text, no extra fingers, no distorted face.`;

export const visualBriefFormula = `Purpose: What is this image for?
Subject: What should be in the image?
Audience: Who will see it?
Format: Square, vertical, horizontal or wide?
Style: Realistic, cinematic, editorial, 3D, illustration, anime, flat design?
Lighting: Soft daylight, studio lighting, dramatic rim light, neon, golden hour?
Camera: Macro, close-up, wide angle, product shot, portrait, overhead?
Composition: Centered, rule of thirds, negative space, hero object, symmetrical?
Restrictions: No text, no logos, no extra people, no distorted hands, no warped geometry?
Next step: Use as final image, thumbnail, ad, product photo, video reference or design base?`;

export const useCases: string[] = [
  "AI product images",
  "AI e-commerce photos",
  "AI art generation",
  "AI profile pictures",
  "AI avatars",
  "AI YouTube thumbnails",
  "AI podcast cover art",
  "AI album art",
  "AI social media images",
  "AI ad creatives",
  "AI logo concepts",
  "AI fashion photography",
  "AI real estate visuals",
  "AI interior design concepts",
  "AI architecture visualization",
  "AI background replacement",
  "AI image editing",
  "AI photo enhancement",
  "AI image upscaling",
  "AI print-on-demand designs",
  "AI images for video references",
  "AI image-to-video source frames",
];

export interface ResourceLink {
  title: string;
  url: string;
}

export interface RecommendedResources {
  coreFeatures: ResourceLink[];
  startingGuides: ResourceLink[];
  bestPractices: ResourceLink[];
  modelGuides: ResourceLink[];
  comparisons: ResourceLink[];
  workflowGuides: ResourceLink[];
}

export const recommendedResources: RecommendedResources = {
  coreFeatures: [
    { title: "Stable Diffusion WebUI", url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki" },
    { title: "ComfyUI Documentation", url: "https://docs.comfy.org/" },
    { title: "InvokeAI Documentation", url: "https://invoke-ai.github.io/InvokeAI/" },
    { title: "Hugging Face Diffusers", url: "https://huggingface.co/docs/diffusers" },
    { title: "Civitai Resources", url: "https://civitai.com/articles" },
    { title: "Real-ESRGAN Upscaler", url: "https://github.com/xinntao/Real-ESRGAN" },
    { title: "Rembg Background Removal", url: "https://github.com/danielgatis/rembg" },
    { title: "OpenArt AI", url: "https://openart.ai" },
  ],
  startingGuides: [
    { title: "Stable Diffusion WebUI Installation Guide", url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui/wiki/Install-and-Run-on-NVidia-GPUs" },
    { title: "ComfyUI Getting Started", url: "https://docs.comfy.org/get_started/introduction" },
    { title: "InvokeAI Getting Started", url: "https://invoke-ai.github.io/InvokeAI/installation/INSTALLATION/" },
    { title: "Hugging Face Diffusers Quickstart", url: "https://huggingface.co/docs/diffusers/quicktour" },
    { title: "Stable Diffusion Art - Beginner Guide", url: "https://stable-diffusion-art.com/beginners-guide/" },
    { title: "Civitai Beginner Guide", url: "https://education.civitai.com/civitais-guide-to-installing-stable-diffusion/" },
    { title: "How to Use ControlNet", url: "https://stable-diffusion-art.com/controlnet/" },
    { title: "Image Upscaling with Real-ESRGAN", url: "https://github.com/xinntao/Real-ESRGAN#quick-inference" },
    { title: "LoRA Training Guide", url: "https://stable-diffusion-art.com/lora/" },
    { title: "Understanding AI Image Models", url: "https://huggingface.co/docs/diffusers/conceptual/overview" },
  ],
  bestPractices: [
    { title: "Prompt Engineering for Stable Diffusion", url: "https://stable-diffusion-art.com/prompt-guide/" },
    { title: "Advanced Prompt Techniques", url: "https://stable-diffusion-art.com/how-to-come-up-with-good-prompts/" },
    { title: "Negative Prompts Guide", url: "https://stable-diffusion-art.com/how-to-use-negative-prompts/" },
    { title: "CFG Scale Explained", url: "https://stable-diffusion-art.com/cfg-scale/" },
    { title: "Sampling Methods Guide", url: "https://stable-diffusion-art.com/samplers/" },
    { title: "Seed Values and Reproducibility", url: "https://stable-diffusion-art.com/seed/" },
    { title: "Inpainting Techniques", url: "https://stable-diffusion-art.com/inpainting_basics/" },
    { title: "Lighting Techniques in Prompts", url: "https://civitai.com/articles/132/lighting-in-stable-diffusion" },
    { title: "Composition and Framing Tips", url: "https://stable-diffusion-art.com/composition/" },
  ],
  modelGuides: [
    { title: "Stable Diffusion XL Guide", url: "https://huggingface.co/docs/diffusers/using-diffusers/sdxl" },
    { title: "FLUX.1 Model Guide", url: "https://huggingface.co/black-forest-labs/FLUX.1-dev" },
    { title: "Stable Diffusion 3 Medium", url: "https://huggingface.co/stabilityai/stable-diffusion-3-medium" },
    { title: "Midjourney Documentation", url: "https://docs.midjourney.com/" },
    { title: "DALL-E 3 Guide", url: "https://platform.openai.com/docs/guides/images" },
    { title: "Ideogram Documentation", url: "https://ideogram.ai/about" },
    { title: "Civitai Model Browser", url: "https://civitai.com/models" },
    { title: "Hugging Face Model Hub - Diffusion", url: "https://huggingface.co/models?pipeline_tag=text-to-image" },
    { title: "ControlNet Models Guide", url: "https://stable-diffusion-art.com/controlnet/" },
    { title: "IP-Adapter Guide", url: "https://huggingface.co/docs/diffusers/using-diffusers/ip_adapter" },
  ],
  comparisons: [
    { title: "SDXL vs SD 1.5 Comparison", url: "https://stable-diffusion-art.com/sdxl-vs-sd-1-5/" },
    { title: "FLUX vs Stable Diffusion", url: "https://huggingface.co/blog/flux-comparison" },
    { title: "AI Image Generator Comparison 2024", url: "https://stable-diffusion-art.com/best-ai-image-generator/" },
    { title: "Midjourney vs DALL-E vs Stable Diffusion", url: "https://stable-diffusion-art.com/midjourney-vs-dall-e-vs-stable-diffusion/" },
    { title: "Sampler Comparison Guide", url: "https://stable-diffusion-art.com/samplers/" },
    { title: "Upscaler Comparison", url: "https://stable-diffusion-art.com/ai-upscaler/" },
    { title: "LoRA vs Dreambooth vs Textual Inversion", url: "https://stable-diffusion-art.com/dreambooth-vs-textual-inversion-vs-lora/" },
    { title: "Local vs Cloud AI Generation", url: "https://stable-diffusion-art.com/local-vs-cloud/" },
    { title: "ComfyUI vs AUTOMATIC1111 WebUI", url: "https://stable-diffusion-art.com/comfyui-vs-automatic1111/" },
  ],
  workflowGuides: [
    { title: "Product Photography with AI", url: "https://stable-diffusion-art.com/product-photography/" },
    { title: "AI Fashion Photography Workflow", url: "https://civitai.com/articles/3105/ai-fashion-photography" },
    { title: "ComfyUI Workflow Examples", url: "https://comfyanonymous.github.io/ComfyUI_examples/" },
    { title: "AI Logo Design Workflow", url: "https://stable-diffusion-art.com/logo/" },
    { title: "Print-on-Demand with AI Art", url: "https://stable-diffusion-art.com/print-on-demand/" },
    { title: "AI Architecture Visualization", url: "https://stable-diffusion-art.com/architecture/" },
    { title: "AI Interior Design Workflow", url: "https://stable-diffusion-art.com/interior-design/" },
    { title: "YouTube Thumbnail with AI", url: "https://stable-diffusion-art.com/youtube-thumbnail/" },
    { title: "Batch Processing with ComfyUI", url: "https://docs.comfy.org/essentials/comfyui-workflow" },
    { title: "ControlNet Workflow Guide", url: "https://stable-diffusion-art.com/controlnet/" },
    { title: "Image-to-Image Workflows", url: "https://stable-diffusion-art.com/img2img/" },
    { title: "Inpainting Workflow Guide", url: "https://stable-diffusion-art.com/inpainting_basics/" },
    { title: "AI Headshot Generation", url: "https://stable-diffusion-art.com/ai-headshot/" },
  ],
};

export interface ModelInfo {
  name: string;
  url: string;
}

export const imageModels: ModelInfo[] = [
  { name: "Stable Diffusion XL", url: "https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0" },
  { name: "Stable Diffusion 3 Medium", url: "https://huggingface.co/stabilityai/stable-diffusion-3-medium" },
  { name: "FLUX.1-dev", url: "https://huggingface.co/black-forest-labs/FLUX.1-dev" },
  { name: "FLUX.1-schnell", url: "https://huggingface.co/black-forest-labs/FLUX.1-schnell" },
  { name: "Google Imagen 3", url: "https://deepmind.google/technologies/imagen-3/" },
  { name: "DALL-E 3", url: "https://platform.openai.com/docs/guides/images" },
  { name: "Midjourney v6", url: "https://docs.midjourney.com/" },
  { name: "Ideogram v2", url: "https://ideogram.ai/about" },
  { name: "Playground v3", url: "https://huggingface.co/playgroundai/playground-v2.5-1024px-aesthetic" },
  { name: "Kandinsky 3", url: "https://huggingface.co/ai-forever/Kandinsky-3" },
  { name: "PixArt-Sigma", url: "https://huggingface.co/PixArt-alpha/PixArt-Sigma-XL-2-1024-MS" },
  { name: "Kolors", url: "https://huggingface.co/Kwai-Kolors/Kolors" },
  { name: "Real-ESRGAN (Upscaler)", url: "https://github.com/xinntao/Real-ESRGAN" },
  { name: "ControlNet", url: "https://huggingface.co/lllyasviel/ControlNet" },
  { name: "IP-Adapter", url: "https://huggingface.co/h94/IP-Adapter" },
  { name: "InstantID", url: "https://huggingface.co/InstantX/InstantID" },
  { name: "Rembg (Background Removal)", url: "https://github.com/danielgatis/rembg" },
];

export const videoModels: ModelInfo[] = [
  { name: "Stable Video Diffusion", url: "https://huggingface.co/stabilityai/stable-video-diffusion-img2vid-xt" },
  { name: "AnimateDiff", url: "https://huggingface.co/guoyww/animatediff-motion-adapter-v1-5-3" },
  { name: "CogVideoX", url: "https://huggingface.co/THUDM/CogVideoX-5b" },
  { name: "Open-Sora", url: "https://github.com/hpcaitech/Open-Sora" },
  { name: "Runway Gen-3 Alpha", url: "https://runwayml.com/research/gen-3-alpha" },
  { name: "Kling AI", url: "https://klingai.com/" },
  { name: "Pika Labs", url: "https://pika.art/" },
  { name: "Luma Dream Machine", url: "https://lumalabs.ai/dream-machine" },
];

export interface PromptEntry {
  id: string;
  title: string;
  prompt: string;
  bestFor: string[];
  relatedResources: ResourceLink[];
}

export const promptLibrary: PromptEntry[] = [
  {
    id: "realistic-product-photo",
    title: "Realistic product photo prompt",
    prompt: "A realistic studio product photo of a matte black wireless headphone case standing upright on a dark reflective surface, soft rim lighting, subtle blue highlights, shallow depth of field, premium technology commercial style, clean background, high detail, no text, no extra objects, no distorted logo.",
    bestFor: [
      "e-commerce product images",
      "product launch graphics",
      "social ad creatives",
      "landing page visuals",
    ],
    relatedResources: [
      { title: "AI Product Photography Workflow", url: "https://stable-diffusion-art.com/product-photography/" },
      { title: "ComfyUI Product Photo Workflows", url: "https://comfyanonymous.github.io/ComfyUI_examples/" },
      { title: "Civitai Product Photography Models", url: "https://civitai.com/models?tags=product+photography" },
    ],
  },
  {
    id: "text-to-image-portrait",
    title: "Text to image AI portrait prompt",
    prompt: "A realistic editorial portrait of a confident creative professional in a modern studio, medium close-up composition, soft daylight, natural skin texture, shallow depth of field, clean neutral background, premium magazine photography style, calm expression, high detail, no text, no extra fingers, no face distortion.",
    bestFor: [
      "profile pictures",
      "founder images",
      "creative portfolio visuals",
      "professional portraits",
    ],
    relatedResources: [
      { title: "AI Headshot Generation Guide", url: "https://stable-diffusion-art.com/ai-headshot/" },
      { title: "InstantID for Portraits", url: "https://huggingface.co/InstantX/InstantID" },
      { title: "IP-Adapter Face Models", url: "https://huggingface.co/h94/IP-Adapter" },
    ],
  },
  {
    id: "fantasy-scene",
    title: "AI art generator fantasy scene prompt",
    prompt: "A detailed fantasy landscape with a glowing ancient tree in the center of a misty valley, soft moonlight, floating particles, cinematic composition, rich atmospheric depth, painterly realism, elegant color palette, magical but grounded mood, high detail, no text, no modern objects, no characters.",
    bestFor: [
      "concept art",
      "book covers",
      "game moodboards",
      "fantasy worldbuilding",
    ],
    relatedResources: [
      { title: "Civitai Fantasy Art Models", url: "https://civitai.com/models?tags=fantasy" },
      { title: "Stable Diffusion Art - Art Styles", url: "https://stable-diffusion-art.com/art-styles/" },
      { title: "PromptHero Fantasy Prompts", url: "https://prompthero.com/stable-diffusion-prompts?q=fantasy" },
    ],
  },
  {
    id: "logo-concept",
    title: "AI logo generator concept prompt",
    prompt: "A clean modern logo concept for a sustainable coffee brand, simple geometric icon combining a coffee bean and a leaf, flat vector style, balanced negative space, premium minimal design, black and warm green color palette, centered composition, no gradients, no photorealistic elements, no background scene.",
    bestFor: [
      "brand identity brainstorming",
      "logo concept exploration",
      "startup visual identity",
      "agency pitches",
    ],
    relatedResources: [
      { title: "AI Logo Design Workflow", url: "https://stable-diffusion-art.com/logo/" },
      { title: "Ideogram for Text and Logos", url: "https://ideogram.ai/about" },
    ],
  },
];

export const useCaseIntro = `AI image generation is useful when you need visual ideas, fast iterations, creative assets, campaign concepts or production-ready images.`;
