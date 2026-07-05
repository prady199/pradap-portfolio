import Reveal from "./Reveal";
import AnimatedCounter from "./AnimatedCounter";
import { bio, stats } from "../data/content";

export default function About() {
  const paragraphs = bio.split("\n\n");

  return (
    <section id="about" className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">About</p>
        </Reveal>

        <div className="grid md:grid-cols-[0.85fr_1.15fr] gap-14 md:gap-20 items-start">
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass max-w-sm">
              <img
                src="/portrait.jpg"
                alt="Pradap S"
                className="w-full h-full object-cover"
              />
            </div>
          </Reveal>

          <div>
            <Reveal delay={0.15}>
              <h2 className="font-display font-bold text-3xl md:text-4xl mb-8 tracking-tight">
                A builder who likes systems that{" "}
                <span className="text-gradient">hold up</span>.
              </h2>
            </Reveal>

            {paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.2 + i * 0.08}>
                <p className="text-ink-muted leading-relaxed mb-5">{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.5}>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10 pt-8 border-t border-line">
                {stats.map((s) => (
                  <div key={s.label}>
                    <div className="font-display font-bold text-3xl md:text-4xl text-gradient">
                      <AnimatedCounter value={s.value} suffix={s.suffix} />
                    </div>
                    <p className="text-xs text-ink-faint font-heading mt-1">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
