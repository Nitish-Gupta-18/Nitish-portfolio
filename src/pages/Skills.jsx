import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader.jsx';
import { skills } from '../data/portfolio.js';

export default function Skills() {
  return (
    <section id="skills" className="section-shell">
      <SectionHeader eyebrow="Skills" title="Technical toolkit">
        A focused stack across programming fundamentals, frontend craft, databases, and
        problem-solving.
      </SectionHeader>

      <div className="grid auto-rows-fr gap-5 md:grid-cols-2">
        {skills.map((skill, index) => (
          <motion.article
            key={skill.title}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="glass-panel group relative h-full overflow-hidden p-6"
            data-reveal
          >
            <span
              className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${
                index % 3 === 0
                  ? 'from-electric to-cyan'
                  : index % 3 === 1
                    ? 'from-violet to-electric'
                    : 'from-cyan to-violet'
              }`}
            />
            <div className="flex items-center justify-between">
              <h3 className="font-display text-2xl font-black">{skill.title}</h3>
              <span className="text-sm font-black text-cyan">{skill.level}%</span>
            </div>
            <p className="mt-4 min-h-14 text-sm leading-6 text-slate-400">{skill.note}</p>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.span
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.level}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="block h-full rounded-full bg-accent-gradient group-hover:shadow-glow"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {skill.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.08] px-3 py-1 text-sm font-bold text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
