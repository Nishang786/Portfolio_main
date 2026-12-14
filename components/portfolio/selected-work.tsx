"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight, Minus, Plus } from "lucide-react";
import { projectItems, hackathonItems } from "@/data/portfolio";
import { WorkVisual } from "@/components/portfolio/work-visual";
import { Reveal } from "@/components/ui/reveal";

const projects = [
  {
    ...projectItems[0],
    name: "From raw data to real answers.",
    category: "AI & Data",
    kind: "pipeline" as const,
    description:
      "Upload a dataset. Understand what’s in it. Ask better questions. A FastAPI and Streamlit platform that brings data profiling and conversational analysis into one workflow.",
  },
  {
    ...projectItems[1],
    name: "Finding the right price.",
    category: "Machine Learning",
    kind: "model" as const,
    description:
      "Used-car pricing with a little more context. Structured vehicle data meets NLP, clustering, and ensemble learning across 400,000 records.",
  },
  {
    ...projectItems[2],
    name: "Making sense of the elements.",
    category: "AI & Data",
    kind: "weather" as const,
    description:
      "An interactive look at weather and renewable energy. Geographic views, time-series trends, and statistical diagnostics built with Python and Streamlit.",
  },
];
const filters = ["All work", "AI & Data", "Machine Learning"];

export function SelectedWork() {
  const [filter, setFilter] = useState("All work");
  const [expanded, setExpanded] = useState<string | null>(null);
  const visible = projects.filter(
    (item) => filter === "All work" || item.category === filter,
  );

  return (
    <section id="projects" className="work-section section-dark">
      <div className="container-wide section-spacing">
        <Reveal>
          <div className="section-kicker mono">
            <span>01 / SELECTED WORK</span>
            <ArrowDownRight size={20} />
          </div>
          <div className="work-heading">
            <h2>
              Less theory.
              <br />
              <em>More things built.</em>
            </h2>
            <p>
              A few projects I’ve taken from
              <br className="desktop-break" /> “what if” to working software.
            </p>
          </div>
        </Reveal>
        <div className="work-filters" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
            >
              {item}
              <span>
                {item === "All work"
                  ? "03"
                  : item === "AI & Data"
                    ? "02"
                    : "01"}
              </span>
            </button>
          ))}
        </div>
        <div className="project-list" aria-live="polite" aria-atomic="false">
          {visible.map((project) => {
            const index = projects.indexOf(project);
            const isExpanded = expanded === project.title;
            return (
              <Reveal key={project.title}>
                <article className="project-row">
                  <div className="project-art">
                    <WorkVisual kind={project.kind} />
                  </div>
                  <div className="project-copy">
                    <div className="project-label mono">
                      <span>0{index + 1}</span>
                      <span>{project.category}</span>
                    </div>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-technologies mono">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-link"
                      >
                        View source <ArrowUpRight size={17} />
                      </a>
                      {project.embedUrl && (
                        <a
                          href={project.embedUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-link"
                        >
                          Live dashboard <ArrowUpRight size={17} />
                        </a>
                      )}
                      <button
                        className="project-detail-toggle"
                        aria-label={`${isExpanded ? "Hide" : "Show"} details for ${project.name}`}
                        aria-expanded={isExpanded}
                        aria-controls={`project-details-${index}`}
                        onClick={() =>
                          setExpanded(isExpanded ? null : project.title)
                        }
                      >
                        {isExpanded ? <Minus size={17} /> : <Plus size={17} />}
                      </button>
                    </div>
                    <div
                      id={`project-details-${index}`}
                      className="project-details"
                      hidden={!isExpanded}
                    >
                      <p>{project.impact}</p>
                      <ul>
                        {project.preview.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
        <div id="hackathons" className="hackathon-heading">
          <span className="mono">BUILT UNDER PRESSURE</span>
          <p>Short timelines. Real teamwork.</p>
        </div>
        <div className="hackathon-grid">
          {hackathonItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="hackathon-card">
                <div className="mono hackathon-label">
                  <span>
                    {index === 0 ? "CITI UPSTART" : "LAYA HEALTHCARE"}
                  </span>
                  <span>HACKATHON / 0{index + 1}</span>
                </div>
                <h3>
                  {index === 0
                    ? "Financial intelligence, full stack."
                    : "The right answer. While you’re talking."}
                </h3>
                <p>
                  {index === 0
                    ? "Tech lead on a Next.js and FastAPI platform combining LSTM predictions, GenAI reasoning, and live market news."
                    : "A speech-to-text and RAG assistant that brings relevant policy information to customer agents in 2–4 seconds."}
                </p>
                <div className="hackathon-bottom">
                  <span className="mono">
                    {index === 0
                      ? "NEXT.JS / FASTAPI / LSTM"
                      : "DEEPGRAM / PINECONE / RAG"}
                  </span>
                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${item.host} source code`}
                  >
                    <ArrowUpRight size={25} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
