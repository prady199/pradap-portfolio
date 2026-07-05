import { motion } from "framer-motion";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import Reveal from "./Reveal";
import { projects } from "../data/content";

const gradients = [
  "from-blue-light to-cyan-glow",
  "from-purple-glow to-blue-light",
  "from-cyan-glow to-blue",
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32 bg-surface/60">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Portfolio</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-14 tracking-tight max-w-lg">
            Selected{" "}
            <span className="font-serif italic font-medium text-blue">
              Works
            </span>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className={i === 2 ? "sm:col-span-2" : ""}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group glass rounded-3xl overflow-hidden h-full flex flex-col"
              >
                <div
                  className={`relative h-48 md:h-56 bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center overflow-hidden`}
                >
                  <span className="font-display font-bold text-white/25 text-6xl select-none">
                    0{i + 1}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href="#"
                      data-cursor-hover
                      className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-ink hover:bg-white"
                      aria-label="Live demo"
                    >
                      <FiArrowUpRight size={14} />
                    </a>
                    <a
                      href="https://github.com/prady199"
                      target="_blank"
                      rel="noreferrer"
                      data-cursor-hover
                      className="w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-ink hover:bg-white"
                      aria-label="View code"
                    >
                      <FiGithub size={14} />
                    </a>
                  </div>
                </div>

                <div className="p-7 flex-1 flex flex-col">
                  <h3 className="font-heading font-semibold text-xl mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed mb-4 flex-1">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono px-3 py-1 rounded-full border border-line text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
