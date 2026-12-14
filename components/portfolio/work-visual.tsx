"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Database,
  FileJson2,
  Play,
  RotateCcw,
  ScanLine,
} from "lucide-react";

export function WorkVisual({
  kind,
}: {
  kind: "pipeline" | "model" | "weather";
}) {
  const [run, setRun] = useState(false);
  const [stage, setStage] = useState(0);

  if (kind === "pipeline")
    return (
      <div className={`work-visual pipeline-visual ${run ? "is-running" : ""}`}>
        <div className="visual-topline mono">
          <span>01 — DATA TO DECISIONS</span>
          <span className="visual-status">
            <span /> {run ? "ANALYSIS READY" : "PIPELINE SKETCH"}
          </span>
        </div>
        <div className="pipeline-nodes">
          <div className="pipeline-node">
            <FileJson2 size={26} strokeWidth={1.4} />
            <span>Raw data</span>
            <small>CSV / JSON</small>
          </div>
          <div className="pipeline-connector">
            <ArrowRight size={20} />
          </div>
          <div className="pipeline-node node-highlight">
            <ScanLine size={26} strokeWidth={1.4} />
            <span>Make sense</span>
            <small>PROFILE + ANALYSE</small>
          </div>
          <div className="pipeline-connector">
            <ArrowRight size={20} />
          </div>
          <div className="pipeline-node">
            <Database size={26} strokeWidth={1.4} />
            <span>Find answers</span>
            <small>LLM INSIGHTS</small>
          </div>
        </div>
        <div className="pipeline-terminal mono" aria-live="polite">
          <span className="terminal-chevron">›</span>{" "}
          {run
            ? "Schema checked. Patterns found. Ready to explore."
            : "A clearer path from upload to understanding."}
          {!run && <span className="terminal-caret" />}
        </div>
        <div className="visual-bottom">
          <span className="mono">INTERACTIVE SYSTEM ILLUSTRATION</span>
          <button onClick={() => setRun(!run)} className="visual-play">
            {run ? <RotateCcw size={14} /> : <Play size={14} />}{" "}
            {run ? "Reset" : "Run the flow"}
          </button>
        </div>
      </div>
    );

  if (kind === "model")
    return (
      <div className="work-visual model-visual">
        <div className="visual-topline mono">
          <span>02 — SIGNAL IN THE DETAILS</span>
          <span>MODEL STUDY</span>
        </div>
        <div className="model-layout">
          <div className="model-number">
            0.85<span>R² SCORE</span>
          </div>
          <svg
            className="model-chart"
            viewBox="0 0 300 170"
            role="img"
            aria-label="Illustration of regression: predictions against actual values"
          >
            <path d="M25 10V145H290" className="chart-axis" />
            <path d="M40 135L280 25" className="regression-line" />
            {Array.from({ length: 28 }, (_, i) => {
              const px = 40 + i * 8.5;
              const py = 135 - i * 4 + Math.sin(i * 2.4) * 16;
              return (
                <circle
                  key={i}
                  cx={px}
                  cy={py}
                  r={i % 3 === 0 ? 4 : 3}
                  className="regression-point"
                  style={{ animationDelay: `${i * 50}ms` }}
                />
              );
            })}
            <text x="110" y="167">
              ACTUAL / PREDICTED
            </text>
          </svg>
        </div>
        <div className="model-foot mono">
          <span>400K VEHICLE RECORDS</span>
          <span>NLP × ENSEMBLE LEARNING</span>
        </div>
      </div>
    );

  return (
    <div className="work-visual weather-visual">
      <div className="visual-topline mono">
        <span>03 — READING THE ELEMENTS</span>
        <span>TIME-SERIES STUDY</span>
      </div>
      <div className="wave-chart" aria-hidden="true">
        <svg viewBox="0 0 600 180" preserveAspectRatio="none">
          {[0, 1, 2, 3].map((n) => (
            <path
              key={n}
              className={`wave-path wave-${n}`}
              d={`M-20 ${90 + n * 12} Q35 ${5 + stage * 10} 90 90 T200 90 T310 90 T420 90 T530 90 T640 90`}
            />
          ))}
        </svg>
        <div className="wave-label mono">
          {["WEATHER PATTERNS", "ENERGY OUTPUT", "TREND ANALYSIS"][stage]}
        </div>
      </div>
      <div className="visual-bottom">
        <span className="mono">ILLUSTRATIVE SIGNALS</span>
        <div
          className="signal-tabs"
          role="group"
          aria-label="Explore signal types"
        >
          {["Weather", "Energy", "Trends"].map((label, i) => (
            <button
              key={label}
              aria-pressed={stage === i}
              onClick={() => setStage(i)}
            >
              {stage === i && <Check size={11} />}
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
