import { useState } from "react";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend } from "react-icons/fi";
import Reveal from "./Reveal";
import { profile } from "../data/content";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Wire this up to your endpoint of choice (Formspree, EmailJS, or a
    // custom backend). Left intentionally simple for now.
    setSent(true);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-surface/40">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="eyebrow mb-4">Get In Touch</p>
          <h2 className="font-display font-bold text-3xl md:text-5xl mb-6 tracking-tight max-w-xl">
            Let's build something{" "}
            <span className="text-gradient">worth shipping</span>.
          </h2>
          <p className="text-ink-muted max-w-lg mb-14">
            Open to internships, freelance work, and collaborations. Reach out
            directly or drop a message below.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-[1fr_1.2fr] gap-8">
          <Reveal delay={0.1}>
            <div className="glass rounded-2xl p-8 h-full flex flex-col gap-6">
              <a
                href={`mailto:${profile.email}`}
                data-cursor-hover
                className="flex items-center gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-elevated flex items-center justify-center text-blue-light group-hover:bg-blue-light group-hover:text-void transition-colors">
                  <FiMail />
                </span>
                <div>
                  <p className="text-xs text-ink-faint font-mono">Email</p>
                  <p className="font-heading">{profile.email}</p>
                </div>
              </a>

              <a
                href={`tel:${profile.phone}`}
                data-cursor-hover
                className="flex items-center gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-elevated flex items-center justify-center text-blue-light group-hover:bg-blue-light group-hover:text-void transition-colors">
                  <FiPhone />
                </span>
                <div>
                  <p className="text-xs text-ink-faint font-mono">Phone</p>
                  <p className="font-heading">{profile.phone}</p>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="flex items-center gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-elevated flex items-center justify-center text-blue-light group-hover:bg-blue-light group-hover:text-void transition-colors">
                  <FiLinkedin />
                </span>
                <div>
                  <p className="text-xs text-ink-faint font-mono">LinkedIn</p>
                  <p className="font-heading">Pradap Sathiyanarayanan</p>
                </div>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                data-cursor-hover
                className="flex items-center gap-4 group"
              >
                <span className="w-11 h-11 rounded-full bg-elevated flex items-center justify-center text-blue-light group-hover:bg-blue-light group-hover:text-void transition-colors">
                  <FiGithub />
                </span>
                <div>
                  <p className="text-xs text-ink-faint font-mono">GitHub</p>
                  <p className="font-heading">@prady199</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl p-8 h-full flex flex-col gap-5"
            >
              <div>
                <label className="text-xs font-mono text-ink-faint block mb-2">
                  Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  className="w-full bg-elevated/60 border border-line rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-light transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-ink-faint block mb-2">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full bg-elevated/60 border border-line rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-light transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-ink-faint block mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full bg-elevated/60 border border-line rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-light transition-colors resize-none"
                  placeholder="What are you looking to build?"
                />
              </div>
              <button
                type="submit"
                data-cursor-hover
                className="mt-2 flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-blue hover:bg-blue-light transition-colors font-heading font-medium text-sm"
              >
                {sent ? "Message noted — thanks!" : "Send Message"}
                {!sent && <FiSend />}
              </button>
              {sent && (
                <p className="text-xs text-ink-faint">
                  This form isn't wired to a backend yet — connect it to
                  Formspree, EmailJS, or your own API endpoint.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
