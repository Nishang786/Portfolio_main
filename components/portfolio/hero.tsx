"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Asterisk,
} from "lucide-react";
import { useRef } from "react";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(x, { stiffness: 120, damping: 20 });

  return (
    <section id="home" className="hero container-wide" ref={ref}>
      <div className="hero-topline mono">
        <span>AI & DATA ENGINEER</span>
        <span className="hero-location">
          DUBLIN, IRELAND <span className="tiny-cross">+</span> 53.35° N, 6.26°
          W
        </span>
      </div>
      <div className="hero-main">
        <div className="hero-copy">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="availability"
          >
            <span className="status-dot" /> Open to opportunities
          </motion.div>
          <h1>
            <span className="title-line">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                A little curiosity.
              </motion.span>
            </span>
            <span className="title-line">
              <motion.span
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.85,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                A lot of <em>building.</em>
              </motion.span>
            </span>
          </h1>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            <p className="hero-intro">
              I’m Nishang. I turn messy data and ambitious ideas into software
              people can actually use.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work <ArrowDownRight size={19} />
              </a>
              <a href="#about" className="text-link">
                A bit about me <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
          <div className="hero-credentials mono">
            <span>MSc Data Analytics</span>
            <span className="credential-divider" />
            <span>Stamp 1G</span>
          </div>
        </div>
        <motion.div
          className="hero-photo-wrap"
          style={reduced ? undefined : { y: photoY }}
        >
          <div className="photo-offset" />
          <motion.div
            className="hero-photo"
            style={
              reduced
                ? undefined
                : { rotateX, rotateY, transformPerspective: 1200 }
            }
            onPointerMove={(event) => {
              if (reduced || event.pointerType !== "mouse") return;
              const rect = event.currentTarget.getBoundingClientRect();
              x.set(((event.clientX - rect.left) / rect.width - 0.5) * 7);
              y.set((0.5 - (event.clientY - rect.top) / rect.height) * 7);
            }}
            onPointerLeave={() => {
              x.set(0);
              y.set(0);
            }}
          >
            <Image
              src="/photo.jfif"
              alt="Nishang Lingalwar"
              fill
              priority
              sizes="(max-width: 700px) 85vw, 36vw"
              className="portrait-image"
            />
            <span className="photo-corner corner-tl" />
            <span className="photo-corner corner-br" />
            <div className="photo-caption mono">
              <span>NISHANG LINGALWAR</span>
              <span>01 / IN PERSON</span>
            </div>
          </motion.div>
          <div className="orbit-badge" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path
                  id="orbit-text"
                  d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text>
                <textPath href="#orbit-text" textLength="274">
                  ALWAYS CURIOUS · ALWAYS BUILDING ·{" "}
                </textPath>
              </text>
            </svg>
            <Asterisk size={38} strokeWidth={1.4} />
          </div>
          <span className="portrait-note">
            Engineer by training.
            <br />
            Builder by instinct.
          </span>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <a href="#projects" className="scroll-cue mono">
          <span className="scroll-cue-icon">
            <ArrowDown size={16} />
          </span>{" "}
          SCROLL TO EXPLORE
        </a>
        <span className="mono hero-bottom-note">
          GOOD QUESTIONS. USEFUL SYSTEMS.
        </span>
      </div>
      <div
        className="ticker"
        role="img"
        aria-label="Python, SQL, FastAPI, machine learning, data engineering, RAG systems"
      >
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((n) => (
            <div className="ticker-set" key={n}>
              {[
                "PYTHON",
                "DATA ENGINEERING",
                "FASTAPI",
                "MACHINE LEARNING",
                "RAG SYSTEMS",
                "SQL",
              ].map((item) => (
                <span key={item}>
                  {item}
                  <Asterisk size={19} />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
