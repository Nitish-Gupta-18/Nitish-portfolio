import { useEffect, useRef, useState } from 'react';
import MagneticButton from './MagneticButton.jsx';

export default function Navbar({ currentPath, navItems, theme, onNavigate, onThemeToggle }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const indicatorRef = useRef(null);

  useEffect(() => {
    const moveIndicator = () => {
      const container = navRef.current;
      const indicator = indicatorRef.current;
      const current = container?.querySelector(`[data-route-path="${currentPath}"]`);
      if (!container || !indicator || !current) return;

      const box = current.getBoundingClientRect();
      const parent = container.getBoundingClientRect();
      indicator.style.width = `${box.width}px`;
      indicator.style.transform = `translateX(${box.left - parent.left}px)`;
    };

    moveIndicator();
    window.addEventListener('resize', moveIndicator);
    return () => window.removeEventListener('resize', moveIndicator);
  }, [currentPath]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const openPage = (event, path) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    onNavigate(path);
    setOpen(false);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 py-3 md:px-6">
      <div className="pointer-events-auto relative z-50 mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-night/60 px-4 py-3 shadow-glass backdrop-blur-md">
        <a
          href="#home"
          onClick={(event) => openPage(event, '/')}
          className="group font-display text-xl font-black tracking-wide"
        >
          {'Nitish Gupta'.split('').map((letter, index) => (
            <span
              // eslint-disable-next-line react/no-array-index-key
              key={`${letter}-${index}`}
              className="inline-block transition duration-200 group-hover:-translate-y-1 group-hover:text-cyan"
              style={{ transitionDelay: `${index * 16}ms` }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </span>
          ))}
        </a>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 lg:flex"
        >
          <span ref={indicatorRef} className="nav-indicator" />
          {navItems.map(([label, path, href]) => (
            <a
              key={path}
              href={href}
              data-route-path={path}
              onClick={(event) => openPage(event, path)}
              className={`relative z-10 rounded-full px-4 py-2 text-sm font-bold transition ${
                currentPath === path ? 'text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onThemeToggle}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-black uppercase tracking-[0.2em] text-cyan transition hover:bg-white/10"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <MagneticButton
            href="#contact"
            onClick={(event) => openPage(event, '/contact')}
            className="hidden rounded-full bg-accent-gradient px-4 py-2 text-sm font-black text-night shadow-glow sm:inline-flex"
          >
            Hire Me
          </MagneticButton>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className={`hamburger ${open ? 'hamburger-open' : ''}`} />
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-40 grid place-items-center bg-night/95 backdrop-blur-md transition duration-300 lg:hidden ${
          open
            ? 'pointer-events-auto translate-x-0 opacity-100'
            : 'pointer-events-none translate-x-full opacity-0'
        }`}
      >
        <div className="grid gap-5 text-center font-display text-5xl font-black">
          {navItems.map(([label, path, href]) => (
            <a key={path} href={href} onClick={(event) => openPage(event, path)}>
              {label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
