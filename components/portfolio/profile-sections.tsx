"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Asterisk,
  Check,
  Copy,
  MapPin,
  Minus,
  Plus,
} from "lucide-react";
import {
  achievementItems,
  educationItems,
  experienceItems,
  skillGroups,
  socialLinks,
} from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";

export function AboutProfile() {
  return (
    <section
      id="about"
      className="about-section container-wide section-spacing"
    >
      <Reveal>
        <div className="section-kicker mono">
          <span>02 / THE PERSON BEHIND THE CODE</span>
          <Asterisk size={21} />
        </div>
      </Reveal>
      <div className="about-grid">
        <Reveal className="about-photo-column">
          <div className="about-photo">
            <Image
              src="/me.jpeg"
              alt="Nishang exploring the snow-covered mountains of Spiti Valley, India"
              fill
              sizes="(max-width: 700px) 90vw, 40vw"
              className="mountain-image"
            />
            <div className="photo-location mono">
              <MapPin size={13} /> SPITI VALLEY, INDIA
            </div>
            <span className="photo-index mono">FIELD NOTES / 01</span>
          </div>
          <p className="photo-note">
            Sometimes the best way to untangle a problem
            <br />
            is to get a little further from the screen.
          </p>
        </Reveal>
        <Reveal className="about-copy" delay={0.1}>
          <h2>
            Curiosity takes me
            <br />
            <em>interesting places.</em>
          </h2>
          <p className="about-lead">
            From engineering in Nagpur to building AI systems in Dublin. I’ve
            always liked figuring out how things work — then making them work
            better.
          </p>
          <p>
            I’m an AI and data engineer with a completed MSc in Data Analytics
            from the National College of Ireland. My work spans data pipelines,
            document automation, machine learning, and the APIs that connect
            them.
          </p>
          <p>
            I care about the whole thing: understanding the problem, building
            something reliable, and making it useful for the person on the other
            side.
          </p>
          <div className="about-facts mono">
            <span>
              <span className="status-dot" /> DUBLIN, IRELAND
            </span>
            <span>STAMP 1G HOLDER</span>
          </div>
          <div id="education" className="education-list">
            <div className="mono small-label">THE FOUNDATION</div>
            {educationItems.map((item, i) => (
              <div className="education-row" key={item.degree}>
                <span className="mono">{item.period}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.institution}</p>
                  <small>
                    {i === 0
                      ? "Completed · National College of Ireland"
                      : "First Class Honors · Minor in AI & ML"}
                  </small>
                </div>
                <ArrowUpRight size={17} />
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function CareerSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      id="experience"
      className="career-section container-wide section-spacing"
    >
      <Reveal>
        <div className="section-kicker mono">
          <span>03 / ALONG THE WAY</span>
          <ArrowDownRight size={20} />
        </div>
        <div className="split-heading">
          <h2>
            Good work.
            <br />
            <em>Better with people.</em>
          </h2>
          <p>
            Teams I’ve built with, problems I’ve worked on, and a few things
            I’ve learned along the way.
          </p>
        </div>
      </Reveal>
      <div className="career-list">
        {experienceItems.map((item, index) => (
          <Reveal key={item.company}>
            <article
              className={`career-item ${open === index ? "career-open" : ""}`}
            >
              <h3>
                <button
                  className="career-trigger"
                  aria-expanded={open === index}
                  aria-controls={`career-panel-${index}`}
                  id={`career-trigger-${index}`}
                  onClick={() => setOpen(open === index ? null : index)}
                >
                  <span className="career-index mono">0{index + 1}</span>
                  <span className="career-name">
                    {item.company}
                    <span>{item.role}</span>
                  </span>
                  <span className="career-period mono">{item.period}</span>
                  <span className="career-toggle">
                    {open === index ? <Minus size={19} /> : <Plus size={19} />}
                  </span>
                </button>
              </h3>
              <div
                className="career-panel"
                id={`career-panel-${index}`}
                role="region"
                aria-labelledby={`career-trigger-${index}`}
                hidden={open !== index}
              >
                <div className="career-detail">
                  <p className="career-summary">{item.summary}</p>
                  <ul>
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>
                        <ArrowRight size={14} />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="career-tech mono">
                    {item.techUsed?.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                    {item.location && (
                      <span className="career-location">
                        <MapPin size={12} />
                        {item.location}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <div className="impact-strip">
          <div>
            <strong>€34M+</strong>
            <span>sales data in Databricks ETL</span>
          </div>
          <div>
            <strong>5 min → 18 sec</strong>
            <span>manual workflow automated</span>
          </div>
          <div>
            <strong>150+</strong>
            <span>VestPal waitlist sign-ups</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function ToolkitSection() {
  const [active, setActive] = useState(0);
  const tabsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const group = skillGroups[active];
  const labels = [
    "Machine learning",
    "LLMs & retrieval",
    "Data engineering",
    "Backend systems",
    "How I work",
  ];
  return (
    <section id="skills" className="toolkit-section">
      <div className="container-wide section-spacing">
        <Reveal>
          <div className="section-kicker mono">
            <span>04 / THE TOOLKIT</span>
            <span>ALWAYS EVOLVING</span>
          </div>
          <div className="split-heading">
            <h2>
              The right tools.
              <br />
              <em>For the actual job.</em>
            </h2>
            <p>
              Python at the core. A broader toolkit for everything around it.
            </p>
          </div>
        </Reveal>
        <div className="toolkit-grid">
          <div
            className="toolkit-tabs"
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
          >
            {skillGroups.map((item, index) => (
              <button
                role="tab"
                id={`skill-tab-${index}`}
                aria-controls="skill-panel"
                aria-selected={active === index}
                tabIndex={active === index ? 0 : -1}
                ref={(el) => {
                  tabsRef.current[index] = el;
                }}
                key={item.title}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  let next = index;
                  if (event.key === "ArrowDown")
                    next = (index + 1) % skillGroups.length;
                  else if (event.key === "ArrowUp")
                    next =
                      (index + skillGroups.length - 1) % skillGroups.length;
                  else if (event.key === "Home") next = 0;
                  else if (event.key === "End") next = skillGroups.length - 1;
                  else return;
                  event.preventDefault();
                  setActive(next);
                  tabsRef.current[next]?.focus();
                }}
              >
                <span className="mono">0{index + 1}</span>
                {labels[index]}
                <ArrowUpRight size={20} />
              </button>
            ))}
          </div>
          <div
            className="skill-panel"
            role="tabpanel"
            id="skill-panel"
            aria-labelledby={`skill-tab-${active}`}
            tabIndex={0}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                <span className="mono small-label">TOOLS I REACH FOR</span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            <Asterisk
              className="toolkit-asterisk"
              size={120}
              strokeWidth={0.6}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function RecognitionSection() {
  return (
    <section
      id="achievements"
      className="recognition-section container-wide section-spacing"
    >
      <Reveal>
        <div className="section-kicker mono">
          <span>05 / A FEW MILESTONES</span>
          <Asterisk size={21} />
        </div>
        <div className="recognition-layout">
          <h2>
            Outside the
            <br />
            <em>ordinary.</em>
          </h2>
          <div className="recognition-list">
            {achievementItems.map((item, i) => (
              <div className="recognition-row" key={item.title}>
                <span className="mono">{item.year}</span>
                <div>
                  <h3>
                    {i === 0
                      ? "An idea, officially registered."
                      : i === 1
                        ? "First place. World stage."
                        : "Among India’s top 15."}
                  </h3>
                  <p>
                    {i === 0
                      ? "Registered Design Patent · Tooth Analyzer Device"
                      : i === 1
                        ? "RC Aircraft Challenge · Technoxian World Robotics Championship"
                        : "SAE INDIA E-BAJA · CAE Event"}
                  </p>
                </div>
                <ArrowUpRight size={19} />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function DublinTime() {
  const [time, setTime] = useState("DUBLIN, IRELAND");
  useEffect(() => {
    const update = () =>
      setTime(
        `${new Intl.DateTimeFormat("en-IE", { timeZone: "Europe/Dublin", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date())} IN DUBLIN`,
      );
    update();
    const timer = setInterval(update, 30000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="mono footer-time">
      <span className="status-dot" />
      {time}
    </span>
  );
}

export function ConnectSection() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  useEffect(() => {
    if (copyState === "idle") return;
    const timer = setTimeout(() => setCopyState("idle"), 3000);
    return () => clearTimeout(timer);
  }, [copyState]);
  const email = socialLinks.find((link) => link.icon === "mail");
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="container-wide section-spacing">
          <Reveal>
            <div className="section-kicker mono">
              <span>06 / WHAT’S NEXT?</span>
              <span className="contact-status">
                <span className="status-dot" /> OPEN TO OPPORTUNITIES
              </span>
            </div>
            <div className="contact-main">
              <h2>
                Something
                <br />
                in mind<span>?</span>
                <br />
                <a href={email?.href ?? "mailto:nishang786@gmail.com"}>
                  <em>Let’s build it.</em>
                  <ArrowUpRight />
                </a>
              </h2>
              <div className="contact-aside">
                <Asterisk size={65} strokeWidth={1} />
                <p>
                  I’m looking for my next opportunity in AI, data engineering,
                  or applied ML. Have a role, a project, or a good question? I’d
                  love to hear it.
                </p>
                <span className="mono">DUBLIN, IRELAND · STAMP 1G</span>
              </div>
            </div>
            <div className="contact-bottom">
              <div className="email-line">
                <a href={email?.href}>{email?.value}</a>
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(
                        email?.value ?? "nishang786@gmail.com",
                      );
                      setCopyState("copied");
                    } catch {
                      setCopyState("error");
                    }
                  }}
                  aria-label="Copy email address"
                >
                  {copyState === "copied" ? (
                    <Check size={18} />
                  ) : (
                    <Copy size={18} />
                  )}
                </button>
                <span className="copy-feedback mono" role="status">
                  {copyState === "copied"
                    ? "COPIED!"
                    : copyState === "error"
                      ? "SELECT EMAIL TO COPY"
                      : ""}
                </span>
              </div>
              <div className="contact-socials">
                {socialLinks
                  .filter((link) => link.icon !== "mail")
                  .map((link) => (
                    <a
                      href={link.href}
                      key={link.label}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.label}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <footer className="site-footer container-wide">
        <a href="#home" className="footer-signature">
          Nishang Lingalwar<span>© {new Date().getUTCFullYear()}</span>
        </a>
        <DublinTime />
        <a href="#home" className="back-top mono">
          BACK TO TOP <ArrowUp size={15} />
        </a>
      </footer>
    </>
  );
}
