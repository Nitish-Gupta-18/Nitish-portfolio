import SectionHeader from '../components/SectionHeader.jsx';
import { timeline } from '../data/portfolio.js';

export default function Timeline() {
  return (
    <section id="timeline" className="section-shell">
      <SectionHeader eyebrow="Journey" title="Education & responsibility">
        A compact timeline of academic progress, community involvement, and leadership experience.
      </SectionHeader>

      <div className="relative border-l border-white/10 pl-6 sm:pl-10">
        <span className="absolute -left-px top-0 h-full w-px bg-gradient-to-b from-electric via-violet to-cyan" />
        {timeline.map(([year, title, subtitle]) => (
          <article key={`${year}-${title}`} className="relative mb-9 glass-panel p-5" data-reveal>
            <span className="absolute -left-[2.15rem] top-7 h-4 w-4 rounded-full border-4 border-night bg-cyan shadow-glow sm:-left-[3.15rem]" />
            <p className="text-xs font-black uppercase tracking-[0.3em] text-cyan">{year}</p>
            <h3 className="mt-2 font-display text-2xl font-black">{title}</h3>
            <p className="mt-2 text-slate-400">{subtitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
