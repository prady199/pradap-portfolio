import Reveal from "./Reveal";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Word of Mouth</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-4 tracking-tight max-w-lg">
            What people <span className="text-gradient">say</span>.
          </h2>
          <p className="text-ink-faint text-sm mb-14">
            Placeholders — replace with real quotes from mentors, professors, or collaborators.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="glass rounded-2xl p-7 h-full flex flex-col">
                <span className="font-display text-4xl text-blue-light/40 leading-none mb-3">
                  "
                </span>
                <p className="text-ink-muted leading-relaxed flex-1 mb-6 italic">
                  {t.quote}
                </p>
                <div>
                  <p className="font-heading font-medium text-sm">{t.name}</p>
                  <p className="text-xs text-ink-faint font-mono">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
