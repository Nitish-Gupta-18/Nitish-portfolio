import { useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { projects } from '../data/portfolio.js';

const filters = ['All', 'Web', 'C++'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const visibleProjects = projects.filter((project) => {
    if (filter === 'All') return true;
    if (filter === 'Web')
      return project.category.includes('Web') || project.category.includes('Frontend');
    return project.category.includes('C++');
  });

  return (
    <section id="projects" className="section-shell">
      <SectionHeader eyebrow="Projects" title="Selected builds">
        Interactive cards with quick previews, focused implementation notes, and direct GitHub
        links.
      </SectionHeader>

      <div
        className="mb-8 inline-flex rounded-full border border-white/10 bg-white/5 p-1"
        data-reveal
      >
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full px-5 py-2 text-sm font-black transition ${
              filter === item ? 'bg-accent-gradient text-night' : 'text-slate-300 hover:text-white'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>

      <div className="mt-10 hidden grid-cols-14 gap-1 opacity-80 sm:grid" aria-hidden="true">
        {Array.from({ length: 112 }, (_, index) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            className={`aspect-square rounded-[3px] ${
              index % 11 === 0
                ? 'bg-violet/60'
                : index % 7 === 0
                  ? 'bg-cyan/60'
                  : index % 4 === 0
                    ? 'bg-electric/45'
                    : 'bg-white/10'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
