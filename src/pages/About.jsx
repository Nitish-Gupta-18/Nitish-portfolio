import SectionHeader from '../components/SectionHeader.jsx';
import { profile, leetcode } from '../data/portfolio.js';

export default function About() {
  return (
    <section id="about" className="section-shell">
      <SectionHeader eyebrow="About" title="Builder in progress">
        {profile.subtitle}. I care about clean interfaces, practical systems, and turning learning
        into shipped projects.
      </SectionHeader>

      <div className="grid gap-6 lg:grid-cols-[1.08fr_.92fr]">
        <div className="glass-panel p-6 sm:p-8" data-reveal>
          <div className="mb-6 inline-flex rounded-full border border-cyan/25 bg-cyan/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-cyan">
            Profile Snapshot
          </div>
          <p className="text-lg leading-9 text-slate-300">{profile.summary}</p>
          <div className="mt-8 grid gap-4">
            {profile.focusAreas.map((item, index) => (
              <div key={item} className="flex gap-4 border-t border-white/10 pt-4">
                <span className="font-display text-3xl font-black text-white/15">0{index + 1}</span>
                <p className="m-0 text-base font-bold leading-7 text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <div className="glass-panel p-5 sm:p-6" data-reveal>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan">Current Mode</p>
            <h3 className="mt-3 font-display text-3xl font-black text-white">
              Learning by building
            </h3>
            <p className="mt-4 leading-7 text-slate-300">
              I am combining classroom fundamentals, online DS coursework, and project work into a
              portfolio that proves momentum.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {[
              'The NorthCap University',
              'IIT Madras (Online)',
              'Open to Internships',
              'Gurugram, India',
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/10 bg-white/5 p-4 font-bold text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {leetcode.map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/10 bg-night/40 p-4 text-center"
              >
                <p className="font-display text-3xl font-black text-cyan">{item.value}</p>
                <p className="mt-1 text-xs font-black uppercase tracking-[0.2em] text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
