export default function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mb-10 max-w-3xl" data-reveal>
      <p className="mb-3 text-xs font-black uppercase tracking-[0.35em] text-cyan">{eyebrow}</p>
      <h2 className="font-display text-4xl font-black leading-none text-white sm:text-5xl lg:text-7xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">{children}</p>
      ) : null}
    </div>
  );
}
