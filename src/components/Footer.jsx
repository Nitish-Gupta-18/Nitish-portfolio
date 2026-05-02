import { profile } from '../data/portfolio.js';
import SocialIcon from './SocialIcon.jsx';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-4 py-14 sm:px-6">
      <div className="pointer-events-none absolute inset-x-0 top-0 font-display text-[18vw] font-black leading-none text-transparent opacity-20 [-webkit-text-stroke:1px_rgba(255,255,255,0.22)]">
        NITISH
      </div>
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl font-black">Nitish Gupta</p>
          <p className="mt-2 max-w-xl text-slate-400">
            Building useful software, learning fast, and looking for internship opportunities in
            AI/ML and software development.
          </p>
        </div>
        <div className="flex gap-3">
          <a
            className="social-link"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <SocialIcon name="linkedin" />
          </a>
          <a
            className="social-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <SocialIcon name="github" />
          </a>
          <a className="social-link" href={`mailto:${profile.email}`} aria-label="Email">
            <SocialIcon name="mail" />
          </a>
        </div>
      </div>
    </footer>
  );
}
