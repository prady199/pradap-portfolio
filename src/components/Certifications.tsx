import { FiAward } from "react-icons/fi";
import Reveal from "./Reveal";
import { certifications } from "../data/content";

export default function Certifications() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Credentials</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-14 tracking-tight max-w-lg">
            Certifications & <span className="text-gradient">continuous learning</span>.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <div className="glass rounded-2xl p-6 h-full hover:border-purple-glow/40 transition-colors group">
                <FiAward className="text-cyan-glow mb-4" size={22} />
                <h3 className="font-heading font-semibold leading-snug mb-1.5">
                  {c.name}
                </h3>
                <p className="text-sm text-ink-faint font-mono">{c.issuer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
