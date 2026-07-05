import { FiSearch, FiCode, FiUploadCloud } from "react-icons/fi";
import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    icon: FiSearch,
    title: "Discover",
    description:
      "Understand the problem, the users, and the constraints before writing a single line of code.",
  },
  {
    number: "02",
    icon: FiCode,
    title: "Build",
    description:
      "Architect clean, scalable systems — from database schema to API to interface — with security built in from the start.",
  },
  {
    number: "03",
    icon: FiUploadCloud,
    title: "Deliver",
    description:
      "Test, deploy to the cloud, and iterate based on how the product actually gets used.",
  },
];

export default function Process() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">The Process</p>
          <h2 className="font-display font-bold text-3xl md:text-4xl mb-16 tracking-tight max-w-md">
            Here's how it{" "}
            <span className="font-serif italic font-medium text-blue">
              works
            </span>
            .
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <Reveal key={step.number} delay={i * 0.12} y={30}>
              <div
                className={`glass rounded-3xl p-8 h-full relative ${
                  i === 1 ? "md:-translate-y-4" : ""
                }`}
              >
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-xs text-ink-faint">
                    {step.number}
                  </span>
                  <span className="w-11 h-11 rounded-full bg-blue/10 flex items-center justify-center text-blue">
                    <step.icon size={18} />
                  </span>
                </div>
                <h3 className="font-heading font-semibold text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-ink-muted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
