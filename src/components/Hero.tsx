import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";
import {
  SiOpenjdk,
  SiSpringboot,
  SiReact,
  SiMysql,
  SiPython,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { profile, stats } from "../data/content";

function useTypewriter(words: string[]) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = deleting ? 40 : 80;
    const pause = 1400;

    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (text.length < current.length) {
            setText(current.slice(0, text.length + 1));
          } else {
            setTimeout(() => setDeleting(true), pause);
          }
        } else {
          if (text.length > 0) {
            setText(current.slice(0, text.length - 1));
          } else {
            setDeleting(false);
            setWordIndex((i) => i + 1);
          }
        }
      },
      text.length === current.length && !deleting ? pause : speed
    );

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words]);

  return text;
}

const tools = [
  { icon: SiOpenjdk, label: "Java" },
  { icon: SiSpringboot, label: "Spring Boot" },
  { icon: SiReact, label: "React" },
  { icon: FaAws, label: "AWS" },
  { icon: VscAzure, label: "Azure" },
  { icon: SiMysql, label: "MySQL" },
  { icon: SiPython, label: "Python" },
];

export default function Hero() {
  const typed = useTypewriter(profile.roles);

  return (
    <section id="top" className="relative pt-36 md:pt-44 pb-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          {/* Left column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass rounded-full pl-2 pr-4 py-1.5 mb-8"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-light opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue" />
              </span>
              <span className="text-sm font-heading text-ink-muted">
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display font-bold leading-[1.03] text-5xl sm:text-6xl lg:text-7xl tracking-tight"
            >
              Hi, I'm{" "}
              <span className="text-gradient">{profile.name.split(" ")[0]}</span>
              <br />
              <span className="font-serif italic font-medium text-ink-muted">
                {typed}
                <span className="inline-block w-[2px] h-[0.9em] bg-blue-light ml-1 align-middle animate-pulse" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-6 max-w-md text-ink-muted leading-relaxed"
            >
              {profile.tagline} Based in {profile.location}, building
              full-stack products end to end.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <a
                href="#contact"
                data-cursor-hover
                className="inline-flex items-center gap-2 bg-ink text-void px-6 py-3.5 rounded-full font-heading font-medium text-sm hover:bg-blue transition-colors"
              >
                Get in Touch <FiArrowUpRight />
              </a>

              <div className="flex items-center gap-3">
                <div className="flex -space-x-3">
                  {stats.slice(0, 4).map((s, i) => (
                    <div
                      key={s.label}
                      className="w-9 h-9 rounded-full border-2 border-void glass flex items-center justify-center text-[10px] font-mono text-blue"
                      style={{ zIndex: 4 - i }}
                    >
                      {s.value}
                      {s.suffix}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-ink-faint font-heading leading-tight">
                  Certifications, projects
                  <br />& internships, shipped
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3"
            >
              {tools.map((t) => (
                <div
                  key={t.label}
                  className="flex items-center gap-2 text-ink-faint"
                  title={t.label}
                >
                  <t.icon size={18} />
                  <span className="text-xs font-mono hidden sm:inline">
                    {t.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column - portrait with gradient blob */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] max-w-sm mx-auto md:mx-0"
          >
            <div className="absolute -inset-6 hero-blob opacity-80" />
            <div className="relative w-full h-full rounded-[2.5rem] overflow-hidden glass">
              <img
                src="/portrait.jpg"
                alt="Pradap S"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
