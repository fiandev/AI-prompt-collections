import React, { useState, useCallback, useReducer } from "react";
import { CodeBlock } from "../components/CodeBlock";
import {
  whyMoreThanPrompt,
  promptFormula,
  promptFormulaExample,
  visualBriefFormula,
} from "../data/content";

interface FormulaState {
  subject: string;
  environment: string;
  composition: string;
  lighting: string;
  style: string;
  camera: string;
  mood: string;
  quality: string;
  restrictions: string;
}

type FormulaAction = { type: "UPDATE_FIELD"; field: keyof FormulaState; value: string } | { type: "RESET" };

const initialFormulaState: FormulaState = {
  subject: "",
  environment: "",
  composition: "",
  lighting: "",
  style: "",
  camera: "",
  mood: "",
  quality: "",
  restrictions: "",
};

function formulaReducer(state: FormulaState, action: FormulaAction): FormulaState {
  switch (action.type) {
    case "UPDATE_FIELD":
      return { ...state, [action.field]: action.value };
    case "RESET":
      return initialFormulaState;
    default:
      return state;
  }
}

const formulaFields: { key: keyof FormulaState; label: string; placeholder: string }[] = [
  { key: "subject", label: "Subject", placeholder: "e.g., A realistic portrait of a creative professional" },
  { key: "environment", label: "Environment", placeholder: "e.g., in a modern office" },
  { key: "composition", label: "Composition", placeholder: "e.g., medium close-up composition" },
  { key: "lighting", label: "Lighting", placeholder: "e.g., soft window light" },
  { key: "style", label: "Style", placeholder: "e.g., editorial business photography style" },
  { key: "camera", label: "Camera/Lens Feel", placeholder: "e.g., shallow depth of field" },
  { key: "mood", label: "Mood", placeholder: "e.g., calm confident mood" },
  { key: "quality", label: "Quality Details", placeholder: "e.g., high detail, natural skin tones" },
  { key: "restrictions", label: "Restrictions", placeholder: "e.g., no text, no extra fingers, no distorted face" },
];

export function GuidesPage() {
  const [formulaState, dispatch] = useReducer(formulaReducer, initialFormulaState);
  const [showExplanation, setShowExplanation] = useState(true);

  const generatedPrompt = useCallback(() => {
    const parts = [
      formulaState.subject,
      formulaState.environment ? `in ${formulaState.environment}` : "",
      formulaState.composition,
      formulaState.lighting,
      formulaState.style,
      formulaState.camera,
      formulaState.mood,
      formulaState.quality,
      formulaState.restrictions,
    ].filter(Boolean);
    return parts.join(", ") + (parts.length > 0 ? "." : "");
  }, [formulaState]);

  return (
    <div className="page guides-page">
      <h1 className="page-title">Prompt Engineering Guides</h1>
      <p className="page-subtitle">
        Learn why prompts work, how to structure them, and build your own.
      </p>

      <section className="section">
        <button
          className="collapsible-header"
          onClick={() => setShowExplanation(!showExplanation)}
          aria-expanded={showExplanation}
        >
          <h2>Why AI Image Generation Is More Than a Prompt</h2>
          <span className={`chevron ${showExplanation ? "open" : ""}`}>&#9660;</span>
        </button>
        {showExplanation && (
          <div className="content-block guide-content">
            {whyMoreThanPrompt.split("\n\n").map((block, i) => {
              if (block.startsWith("```")) {
                const code = block.replace(/```\n?/g, "").trim();
                return <CodeBlock key={i} code={code} />;
              }
              if (block.startsWith("- ")) {
                return (
                  <ul key={i}>
                    {block.split("\n").map((line, j) => (
                      <li key={j}>{line.replace(/^- /, "")}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={i}>{block}</p>;
            })}
          </div>
        )}
      </section>

      <section className="section">
        <h2>The AI Image Prompt Formula</h2>
        <CodeBlock code={promptFormula} />
        <h3>Example</h3>
        <CodeBlock code={promptFormulaExample} />
      </section>

      <section className="section">
        <h2>The Visual Brief Formula</h2>
        <CodeBlock code={visualBriefFormula} />
      </section>

      <section className="section formula-builder">
        <h2>Interactive Prompt Builder</h2>
        <p>Fill in each slot below to build your own prompt using the formula.</p>

        <div className="formula-fields">
          {formulaFields.map((field) => (
            <div key={field.key} className="formula-field">
              <label htmlFor={`formula-${field.key}`}>{field.label}</label>
              <input
                id={`formula-${field.key}`}
                type="text"
                value={formulaState[field.key]}
                onChange={(e) =>
                  dispatch({ type: "UPDATE_FIELD", field: field.key, value: e.target.value })
                }
                placeholder={field.placeholder}
                className="formula-input"
              />
            </div>
          ))}
        </div>

        <div className="formula-actions">
          <button
            className="btn btn-secondary"
            onClick={() => dispatch({ type: "RESET" })}
          >
            Reset
          </button>
        </div>

        {generatedPrompt().length > 1 && (
          <div className="formula-result">
            <h3>Your Generated Prompt</h3>
            <CodeBlock code={generatedPrompt()} />
          </div>
        )}
      </section>
    </div>
  );
}
