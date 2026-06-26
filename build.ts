import { $ } from "bun";
import { copyFileSync, mkdirSync, existsSync } from "fs";

// Ensure dist directory exists
if (!existsSync("dist")) {
  mkdirSync("dist", { recursive: true });
}

// Copy static files to dist
copyFileSync("public/index.html", "dist/index.html");
copyFileSync("src/styles.css", "dist/styles.css");

// Run bun build for the bundle
const result = await $`bun build src/main.tsx --external react --external react-dom --external "react-dom/client" --external "react/jsx-runtime" --external "react/jsx-dev-runtime" --external marked --external dompurify --format=esm --outfile=dist/bundle.js`.quiet();

if (result.exitCode !== 0) {
  console.error("Build failed:");
  console.error(result.stderr.toString());
  process.exit(1);
}

console.log("Build successful!");
console.log("  dist/index.html");
console.log("  dist/styles.css");
console.log("  dist/bundle.js");
