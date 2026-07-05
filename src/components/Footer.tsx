import { FiArrowUp } from "react-icons/fi";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-10">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <a
          href="#top"
          data-cursor-hover
          className="font-display font-bold tracking-tight"
        >
          Pradap<span className="text-blue-light">.</span>
        </a>

        <p className="text-xs text-ink-faint font-mono text-center">
          © {new Date().getFullYear()} {profile.name}. Built with React,
          TypeScript & a lot of coffee.
        </p>

        <a
          href="#top"
          data-cursor-hover
          className="w-10 h-10 rounded-full glass flex items-center justify-center hover:border-blue-light/50 transition-colors"
          aria-label="Back to top"
        >
          <FiArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
