// ALL content from the Awesome AI Image Generator Prompts collection
// This file preserves every link, prompt, model, resource, and piece of text

export const siteTitle = "Awesome AI Image Generator Prompts, Text-to-Image Workflows and AI Image Editing Guide";

export const siteDescription = `A practical, SEO-friendly and creator-focused collection of **AI image generator prompts**, **text-to-image workflows**, **AI photo editor ideas**, **AI art prompts**, **AI logo generator workflows**, **AI profile picture prompts**, **AI product image prompts**, and **image editing checklists** for creators, marketers, designers, e-commerce sellers and agencies.

This repository is designed for people searching for better ways to create, edit and polish images with AI using terms like **creating AI images**, **AI image generator from text**, **text to image AI**, **AI photo editor**, **AI image editor**, **AI picture editor**, **free AI image editor**, **AI art generator**, **AI logo maker**, **AI realistic image generator**, **AI character image generator**, **AI profile picture generator**, and **AI image generation workflows**.`;

export const disclaimer = `This is an educational prompt and workflow resource. It is not an official page of any third-party model provider. For real generation, editing, model access, credits, templates and production workflows, visit Cliprise.`;

export const clipriseUrl = "https://www.cliprise.app/";

export interface QuickLink {
  goal: string;
  label: string;
  url: string;
}

export const quickLinks: QuickLink[] = [
  { goal: "Generate images with AI", label: "AI Image Generator", url: "https://www.cliprise.app/features/ai-image-generator" },
  { goal: "Create AI art", label: "AI Art Generator", url: "https://www.cliprise.app/features/ai-art-generator" },
  { goal: "Edit photos and generated images", label: "Pro Image Editor", url: "https://www.cliprise.app/features/pro-image-editor" },
  { goal: "Remove backgrounds", label: "AI Background Remover", url: "https://www.cliprise.app/features/ai-background-remover" },
  { goal: "Create logos and brand concepts", label: "AI Logo Generator", url: "https://www.cliprise.app/features/ai-logo-generator" },
  { goal: "Upscale images", label: "Universal Upscaler", url: "https://www.cliprise.app/features/universal-upscaler" },
  { goal: "Explore visual styles", label: "Styles", url: "https://www.cliprise.app/features/styles" },
  { goal: "Compare models", label: "Cliprise Models", url: "https://www.cliprise.app/models" },
  { goal: "Learn AI image workflows", label: "Cliprise Learn", url: "https://www.cliprise.app/learn" },
  { goal: "Try free creative utilities", label: "Cliprise Free Tools", url: "https://www.cliprise.app/free-tools" },
  { goal: "Check plans and credits", label: "Cliprise Pricing", url: "https://www.cliprise.app/pricing" },
];

export interface RelatedResource {
  id: string;
  title: string;
  url: string;
  rawUrl: string;
  description: string;
}

export const relatedGitHubResources: RelatedResource[] = [
  { id: "best-ai-image-generator-resources", title: "Best AI image generator resources", url: "https://github.com/cliprise/best-ai-image-generator-resources", rawUrl: "https://raw.githubusercontent.com/cliprise/best-ai-image-generator-resources/main/README.md", description: "tested rankings, use-case fit, and editing paths for AI image generation." },
  { id: "awesome-gpt-image-2-prompts", title: "Awesome GPT Image 2 prompts", url: "https://github.com/cliprise/awesome-gpt-image-2-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-gpt-image-2-prompts/main/README.md", description: "OpenAI GPT Image style prompts, text, and layout-sensitive ideas." },
  { id: "awesome-nano-banana-pro-prompts", title: "Awesome Nano Banana Pro prompts", url: "https://github.com/cliprise/awesome-nano-banana-pro-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-nano-banana-pro-prompts/main/README.md", description: "Gemini 3 Pro Image class prompts, text, and layout-heavy use cases." },
  { id: "awesome-text-to-image-ai-prompts", title: "Awesome text-to-image AI prompts", url: "https://github.com/cliprise/awesome-text-to-image-ai-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-text-to-image-ai-prompts/main/README.md", description: "structured text-to-image briefs and SEO-aware prompt patterns." },
  { id: "awesome-ai-product-photography-prompts", title: "Awesome AI product photography prompts", url: "https://github.com/cliprise/awesome-ai-product-photography-prompts", rawUrl: "https://raw.githubusercontent.com/cliprise/awesome-ai-product-photography-prompts/main/README.md", description: "catalog, PDP, and marketplace still image prompt paths." },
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
- links to relevant Cliprise feature, model, learn and workflow pages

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
    { title: "AI Image Generator", url: "https://www.cliprise.app/features/ai-image-generator" },
    { title: "AI Art Generator", url: "https://www.cliprise.app/features/ai-art-generator" },
    { title: "Pro Image Editor", url: "https://www.cliprise.app/features/pro-image-editor" },
    { title: "AI Background Remover", url: "https://www.cliprise.app/features/ai-background-remover" },
    { title: "AI Logo Generator", url: "https://www.cliprise.app/features/ai-logo-generator" },
    { title: "Universal Upscaler", url: "https://www.cliprise.app/features/universal-upscaler" },
    { title: "AI Video Generator", url: "https://www.cliprise.app/features/ai-video-generator" },
    { title: "Styles", url: "https://www.cliprise.app/features/styles" },
  ],
  startingGuides: [
    { title: "AI Image Generation 2026: 14+ Models, Photorealism, and Pro Workflows", url: "https://www.cliprise.app/learn/guides/getting-started/ai-image-generation-complete-guide-2026" },
    { title: "How to Create AI Images in 2026: Step-by-Step Guide for Beginners", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-create-ai-images-complete-guide" },
    { title: "How to Make AI Art in 2026: Models, Styles, and What Works on Cliprise", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-make-ai-art-complete-guide" },
    { title: "AI Art Maker 2026: Create Original AI Art on Cliprise", url: "https://www.cliprise.app/learn/guides/getting-started/ai-art-maker-complete-guide-2026" },
    { title: "AI Portrait & Headshot Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-portrait-headshot-generator-complete-guide-2026" },
    { title: "AI Background Remover 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-background-remover-complete-guide-2026" },
    { title: "AI Logo Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-logo-generator-complete-guide-2026" },
    { title: "AI Thumbnail Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-thumbnail-generator-complete-guide-2026" },
    { title: "AI YouTube Thumbnail Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-youtube-thumbnail-generator-guide-2026" },
    { title: "How to Upscale AI Images", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-upscale-image-ai-guide" },
  ],
  bestPractices: [
    { title: "AI Prompt Engineering 2026: Prompts That Actually Work", url: "https://www.cliprise.app/learn/guides/best-practices/ai-prompt-engineering-complete-guide-2026" },
    { title: "Advanced Prompt Engineering for Multi-Model Workflows", url: "https://www.cliprise.app/learn/guides/best-practices/advanced-prompt-engineering-for-multi-model-workflows" },
    { title: "Prompt Length Optimization", url: "https://www.cliprise.app/learn/guides/best-practices/prompt-length-optimization-short-vs-long-prompts" },
    { title: "Negative Prompts Guide", url: "https://www.cliprise.app/learn/guides/best-practices/negative-prompts-guide-fixing-common-ai-generation-mistakes" },
    { title: "Lighting Techniques", url: "https://www.cliprise.app/learn/guides/best-practices/lighting-prompt-engineering-techniques" },
    { title: "CFG Scale Guide", url: "https://www.cliprise.app/learn/guides/best-practices/cfg-scale-guide-control-ai-image-video-style" },
    { title: "Seed Values Explained", url: "https://www.cliprise.app/learn/guides/best-practices/seed-values-explained-reproducible-generation-brands" },
    { title: "Seeds & Consistency", url: "https://www.cliprise.app/learn/guides/best-practices/seeds-consistency" },
    { title: "Safety & Copyright Essentials", url: "https://www.cliprise.app/learn/guides/best-practices/safety-copyright" },
  ],
  modelGuides: [
    { title: "GPT Image 1.5 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/gpt-image-1-5-complete-guide" },
    { title: "Google Imagen 4 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/google-imagen-4-complete-guide-ultra-realistic-image-generation" },
    { title: "Nano Banana Pro Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/nano-banana-pro-complete-guide" },
    { title: "Nano Banana 2 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/nano-banana-2-complete-guide-2026" },
    { title: "Seedream 5.0 Lite Tutorial", url: "https://www.cliprise.app/learn/guides/model-guides/seedream-5-0-lite-tutorial" },
    { title: "Seedream 4.5 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/seedream-4-5-complete-guide" },
    { title: "Seedream 4.0 Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/seedream-4-0-complete-guide" },
    { title: "Flux Kontext Guide", url: "https://www.cliprise.app/learn/guides/model-guides/flux-kontext-complete-guide-image-editing-2026" },
    { title: "Qwen Image Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/qwen-image-complete-guide" },
    { title: "Qwen Image Edit Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/qwen-image-edit-complete-guide" },
    { title: "Ideogram Character Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/ideogram-character-complete-guide" },
    { title: "Ideogram Reframe Complete Guide", url: "https://www.cliprise.app/learn/guides/model-guides/ideogram-reframe-complete-guide" },
    { title: "Recraft Remove Background Guide", url: "https://www.cliprise.app/learn/guides/model-guides/recraft-remove-background-complete-guide" },
    { title: "Recraft Crisp Upscale Guide", url: "https://www.cliprise.app/learn/guides/model-guides/recraft-crisp-upscale-complete-guide" },
    { title: "Topaz Image Upscale Guide", url: "https://www.cliprise.app/learn/guides/advanced/topaz-image-upscale-guide" },
  ],
  comparisons: [
    { title: "Best AI Image Generator 2026", url: "https://www.cliprise.app/learn/comparisons/features/best-ai-image-generator-2026-tested-ranked" },
    { title: "Best AI Video Generator 2026", url: "https://www.cliprise.app/learn/comparisons/features/best-ai-video-generator-2026-complete-comparison" },
    { title: "Flux 2 vs Midjourney vs Imagen 4", url: "https://www.cliprise.app/learn/comparisons/models/flux-2-vs-midjourney-vs-imagen-4-comparison-2026" },
    { title: "Nano Banana 2 vs Imagen 4 vs Flux 2", url: "https://www.cliprise.app/learn/comparisons/models/nano-banana-2-vs-imagen-4-vs-flux-2-image-model-comparison-2026" },
    { title: "Gemini 3 Pro vs Imagen 4", url: "https://www.cliprise.app/learn/comparisons/models/gemini-3-pro-vs-imagen-4" },
    { title: "Flux 2 Pro vs Midjourney", url: "https://www.cliprise.app/learn/comparisons/models/flux-2-pro-vs-midjourney-photorealism-battle-2026" },
    { title: "Seedream vs Midjourney", url: "https://www.cliprise.app/learn/comparisons/models/seedream-vs-midjourney-budget-ai-image-generator-showdown" },
    { title: "Qwen vs Nano Banana", url: "https://www.cliprise.app/learn/comparisons/models/qwen-vs-nano-banana-budget-image-generation-models-on-cliprise" },
    { title: "Topaz Image Upscale vs Recraft Crisp Upscale", url: "https://www.cliprise.app/learn/comparisons/models/topaz-image-vs-recraft-crisp-upscale" },
  ],
  workflowGuides: [
    { title: "AI E-commerce Product Photos", url: "https://www.cliprise.app/learn/guides/getting-started/ai-ecommerce-photos-complete-guide-2026" },
    { title: "AI Product Photos for E-commerce", url: "https://www.cliprise.app/learn/guides/getting-started/ai-product-photos-ecommerce-complete-guide" },
    { title: "AI Product Photography Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-product-photography-complete-guide" },
    { title: "Restaurant Menu Photography", url: "https://www.cliprise.app/learn/workflows/ecommerce/restaurant-menu-photography-ai-generated-food-images-sell" },
    { title: "AI Fashion Photography Workflows", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-fashion-photography-workflows" },
    { title: "AI T-Shirt Design Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-tshirt-design-workflow-upload-ready-file" },
    { title: "AI Art for Print-on-Demand", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-art-print-on-demand-etsy-redbubble-workflow" },
    { title: "Seasonal POD Design Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/seasonal-pod-design-workflow-50-designs-weekend" },
    { title: "AI Album Art Workflow", url: "https://www.cliprise.app/learn/workflows/marketing/ai-album-art-midjourney-flux-ideogram-workflow" },
    { title: "Podcast Creators: AI Thumbnail Generation Strategy", url: "https://www.cliprise.app/learn/workflows/marketing/podcast-creators-ai-thumbnail-generation-strategy" },
    { title: "YouTube Thumbnail Workflow", url: "https://www.cliprise.app/learn/workflows/marketing/youtube-thumbnail-workflow" },
    { title: "Architecture AI Workflow", url: "https://www.cliprise.app/learn/workflows/professional/architecture-visualization-ai-sketch-photorealistic-render" },
    { title: "Interior Design AI Workflow", url: "https://www.cliprise.app/learn/workflows/professional/interior-design-ai-workflow-transform-spaces-minutes" },
  ],
};

export interface ModelInfo {
  name: string;
  url: string;
}

export const imageModels: ModelInfo[] = [
  { name: "GPT Image 1.5", url: "https://www.cliprise.app/models/gpt-image-1-5" },
  { name: "4o Image", url: "https://www.cliprise.app/models/4o-image" },
  { name: "Google Imagen 4", url: "https://www.cliprise.app/models/google-imagen-4" },
  { name: "Nano Banana", url: "https://www.cliprise.app/models/nano-banana" },
  { name: "Nano Banana 2", url: "https://www.cliprise.app/models/nano-banana-2" },
  { name: "Nano Banana Pro", url: "https://www.cliprise.app/models/nano-banana-pro" },
  { name: "Seedream 3.0", url: "https://www.cliprise.app/models/seedream-3-0" },
  { name: "Seedream 4.0", url: "https://www.cliprise.app/models/seedream-4-0" },
  { name: "Seedream 4.5", url: "https://www.cliprise.app/models/seedream-4-5" },
  { name: "Seedream 5.0 Lite", url: "https://www.cliprise.app/models/seedream-5-0-lite" },
  { name: "Flux 2", url: "https://www.cliprise.app/models/flux-2" },
  { name: "Flux Kontext", url: "https://www.cliprise.app/models/flux-kontext" },
  { name: "Midjourney", url: "https://www.cliprise.app/models/midjourney" },
  { name: "Qwen Image", url: "https://www.cliprise.app/models/qwen-image" },
  { name: "Qwen Image Edit", url: "https://www.cliprise.app/models/qwen-image-edit" },
  { name: "Ideogram v3", url: "https://www.cliprise.app/models/ideogram-v3" },
  { name: "Ideogram Character", url: "https://www.cliprise.app/models/ideogram-character" },
  { name: "Ideogram Reframe", url: "https://www.cliprise.app/models/ideogram-reframe" },
  { name: "Recraft Remove BG", url: "https://www.cliprise.app/models/recraft-remove-bg" },
  { name: "Recraft Crisp Upscale", url: "https://www.cliprise.app/models/recraft-crisp-upscale" },
  { name: "Topaz Image Upscale", url: "https://www.cliprise.app/models/topaz-image-upscale" },
  { name: "Grok Imagine", url: "https://www.cliprise.app/models/grok-imagine" },
  { name: "Luma Modify", url: "https://www.cliprise.app/models/luma-modify" },
];

export const videoModels: ModelInfo[] = [
  { name: "AI Video Generator", url: "https://www.cliprise.app/features/ai-video-generator" },
  { name: "Seedance 2.0", url: "https://www.cliprise.app/models/seedance-2-0" },
  { name: "Sora 2", url: "https://www.cliprise.app/models/sora-2" },
  { name: "Veo 3.1 Fast", url: "https://www.cliprise.app/models/veo-3-1-fast" },
  { name: "Veo 3.1 Quality", url: "https://www.cliprise.app/models/veo-3-1-quality" },
  { name: "Kling 3.0", url: "https://www.cliprise.app/models/kling-3-0" },
  { name: "Runway Gen-4 Turbo", url: "https://www.cliprise.app/models/runway-gen4-turbo" },
  { name: "Wan 2.6", url: "https://www.cliprise.app/models/wan-2-6" },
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
      { title: "AI Product Photos 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-product-photos-ecommerce-complete-guide" },
      { title: "AI E-commerce Product Photos", url: "https://www.cliprise.app/learn/guides/getting-started/ai-ecommerce-photos-complete-guide-2026" },
      { title: "AI Product Photography Workflow", url: "https://www.cliprise.app/learn/workflows/ecommerce/ai-product-photography-complete-guide" },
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
      { title: "AI Portrait & Headshot Generator", url: "https://www.cliprise.app/learn/guides/getting-started/ai-portrait-headshot-generator-complete-guide-2026" },
      { title: "AI Avatar Generator", url: "https://www.cliprise.app/learn/guides/getting-started/ai-avatar-generator-complete-guide-2026" },
      { title: "Ideogram Character", url: "https://www.cliprise.app/models/ideogram-character" },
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
      { title: "AI Art Generator", url: "https://www.cliprise.app/features/ai-art-generator" },
      { title: "AI Art Maker 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-art-maker-complete-guide-2026" },
      { title: "How to Make AI Art", url: "https://www.cliprise.app/learn/guides/getting-started/how-to-make-ai-art-complete-guide" },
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
      { title: "AI Logo Generator", url: "https://www.cliprise.app/features/ai-logo-generator" },
      { title: "AI Logo Generator 2026", url: "https://www.cliprise.app/learn/guides/getting-started/ai-logo-generator-complete-guide-2026" },
    ],
  },
];

export const useCaseIntro = `AI image generation is useful when you need visual ideas, fast iterations, creative assets, campaign concepts or production-ready images.`;
