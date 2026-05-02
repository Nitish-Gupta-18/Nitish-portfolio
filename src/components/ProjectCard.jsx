import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      layout
      data-reveal
      whileHover={{ y: -8, rotateX: 2, rotateY: index % 2 ? -2 : 2 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24 }}
      className="glass-panel group relative flex min-h-[26rem] flex-col overflow-hidden p-0"
    >
      <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute -inset-20 rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-500 group-hover:translate-x-32" />
      </div>
      <div className="relative h-36 overflow-hidden border-b border-white/10 bg-night/50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(96,165,250,.42),transparent_28%),radial-gradient(circle_at_76%_38%,rgba(34,211,238,.28),transparent_24%),linear-gradient(135deg,rgba(168,85,247,.3),rgba(2,6,23,.7))]" />
        <div className="absolute inset-0 grid grid-cols-9 gap-1 p-4 opacity-75">
          {Array.from({ length: 45 }, (_, cellIndex) => (
            <span
              // eslint-disable-next-line react/no-array-index-key
              key={cellIndex}
              className={`rounded-[3px] ${
                (cellIndex + index) % 8 === 0
                  ? 'bg-cyan/70'
                  : (cellIndex + index) % 5 === 0
                    ? 'bg-violet/60'
                    : 'bg-white/10'
              }`}
            />
          ))}
        </div>
        <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-night/70 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-cyan backdrop-blur">
          {project.metric}
        </div>
        <span className="absolute right-4 top-3 font-display text-6xl text-white/15">
          0{index + 1}
        </span>
      </div>
      <div className="relative z-10 flex flex-1 flex-col p-5">
        <div className="mb-5 flex items-center justify-between">
          <span className="rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-cyan">
            {project.category}
          </span>
        </div>
        <h3 className="font-display text-3xl font-black">{project.title}</h3>
        <p className="mt-4 leading-7 text-slate-300">{project.description}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="rounded-full bg-white/[0.08] px-3 py-1 text-xs font-bold text-slate-200"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-3 pt-6">
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} source code`}
            className="text-sm font-black text-cyan hover:text-electric"
          >
            View Code
          </a>
          <button
            type="button"
            onClick={() => setExpanded((current) => !current)}
            aria-expanded={expanded}
            className="text-sm font-black text-slate-400 hover:text-white"
          >
            {expanded ? 'Collapse' : 'Preview'}
          </button>
        </div>
        <AnimatePresence>
          {expanded ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-5 overflow-hidden rounded-lg border border-white/10 bg-night/60 p-4 text-sm text-slate-300"
            >
              {project.impact}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
