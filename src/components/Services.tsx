import Reveal from "./Reveal";
import { services } from "../data/content";

export default function Services() {
  return (
    <section className="relative py-28 md:py-36 bg-surface/40">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">What I Do</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-14 tracking-tight max-w-lg">
            Where I can <span className="text-gradient">help</span>.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line rounded-2xl overflow-hidden">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06} className="bg-void">
              <div className="p-8 h-full hover:bg-elevated/40 transition-colors">
                <span className="font-mono text-xs text-blue-light">
                  0{i + 1}
                </span>
                <h3 className="font-heading font-semibold text-lg mt-3 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-ink-muted leading-relaxed">
                  {s.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
