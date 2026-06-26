import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";

const container = document.getElementById("root");
if (!container) {
  throw new Error("Root element not found. Add a <div id='root'></div> to your HTML.");
}

const root = createRoot(container);
root.render(<App />);
