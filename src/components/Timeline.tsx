import Reveal from "./Reveal";
import { timeline } from "../data/content";

export default function Timeline() {
  return (
    <section id="journey" className="relative py-28 md:py-36">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Journey</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-16 tracking-tight">
            Education & <span className="text-gradient">Experience</span>
          </h2>
        </Reveal>

        <div className="relative pl-8 md:pl-10">
          <div className="absolute left-[3px] md:left-[5px] top-2 bottom-2 w-px bg-gradient-to-b from-blue-light via-cyan-glow/50 to-transparent" />

          <div className="space-y-14">
            {timeline.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <div className="relative">
                  <span className="absolute -left-8 md:-left-10 top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-glow shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
                  <p className="eyebrow mb-2">{item.year}</p>
                  <h3 className="font-heading font-semibold text-xl md:text-2xl mb-1">
                    {item.title}
                  </h3>
                  <p className="text-blue-light text-sm font-mono mb-3">
                    {item.org} · {item.type}
                  </p>
                  <p className="text-ink-muted leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
