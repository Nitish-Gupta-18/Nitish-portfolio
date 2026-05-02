import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useEffect, useRef } from 'react';
import HeroScene from '../components/HeroScene.jsx';
import MagneticButton from '../components/MagneticButton.jsx';
import { profile, typewriterWords } from '../data/portfolio.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';
import { useTypewriter } from '../hooks/useTypewriter.js';
import profileImage from '../assets/profile.jpg';

const actionCards = [
  { title: 'Build', detail: 'Frontend projects', icon: '</>', href: '#projects' },
  { title: 'Learn', detail: 'AI/ML + DS', icon: '[]', href: '#skills' },
  { title: 'Solve', detail: 'DSA practice', icon: '*', href: '#journey' },
];

export default function Hero() {
  const typedWord = useTypewriter(typewriterWords, 55, 900);
  const prefersReducedMotion = usePrefersReducedMotion();
  const word = prefersReducedMotion ? typewriterWords[0] : typedWord;
  const root = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 120, damping: 18 });
  const smoothY = useSpring(my, { stiffness: 120, damping: 18 });
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    const element = root.current;
    if (!element || prefersReducedMotion) return undefined;
    const move = (event) => {
      const box = element.getBoundingClientRect();
      mx.set((event.clientX - box.left) / box.width - 0.5);
      my.set((event.clientY - box.top) / box.height - 0.5);
    };
    element.addEventListener('mousemove', move, { passive: true });
    return () => element.removeEventListener('mousemove', move);
  }, [mx, my, prefersReducedMotion]);

  return (
    <section
      id="hero"
      ref={root}
      className="relative isolate min-h-[100svh] overflow-hidden px-4 pb-12 pt-24 sm:px-6 sm:pb-16 lg:pt-28"
      style={{
        background:
          'radial-gradient(circle at 70% 40%, rgba(56,189,248,.2), transparent 24rem), radial-gradient(circle at 90% 34%, rgba(168,85,247,.24), transparent 24rem), radial-gradient(circle at 13% 76%, rgba(14,165,233,.25), transparent 28rem), linear-gradient(120deg, #02040b 0%, #020817 38%, #0b0623 72%, #03040a 100%)',
      }}
    >
      <HeroScene />
      <div className="ambient-haze" aria-hidden="true" />
      <div className="hero-grid-scan" aria-hidden="true" />
      <div className="hero-data-wave" aria-hidden="true" />
      <div className="hero-purple-field" aria-hidden="true" />
      <div className="hero-page-mark" aria-hidden="true">
        01
      </div>

      <nav className="hero-social-rail" aria-label="Social links">
        <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
          gh
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
          in
        </a>
        <a href={`mailto:${profile.email}`} aria-label="Email">
          @
        </a>
      </nav>

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-7rem)] max-w-7xl items-center gap-10 lg:grid-cols-[.84fr_1.16fr]">
        <div className="max-w-xl lg:pl-14">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="hero-kicker"
          >
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            style={
              prefersReducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 900 }
            }
            className="hero-name-title"
            data-text={'Nitish\nGupta'}
          >
            Nitish
            <br />
            Gupta<span>.</span>
          </motion.h1>
          <div className="mt-5 min-h-8 text-lg font-black text-slate-200 sm:min-h-10 sm:text-2xl">
            <span className="bg-accent-gradient bg-clip-text text-transparent">{word}</span>
            {!prefersReducedMotion ? (
              <span className="ml-1 inline-block h-6 w-0.5 translate-y-1 animate-pulse bg-cyan" />
            ) : null}
          </div>
          <p className="mt-5 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
            {profile.subtitle}. I build polished software experiences with Python, DSA, AI/ML
            curiosity, and modern web technologies.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <MagneticButton
              href="#projects"
              className="inline-flex items-center justify-center rounded-full border border-cyan/40 bg-cyan/10 px-6 py-3 font-black text-cyan shadow-glow"
            >
              &lt;/&gt; Let&apos;s Build Together
            </MagneticButton>
            <MagneticButton
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.08] px-6 py-3 font-black text-white"
            >
              Contact
            </MagneticButton>
          </div>
        </div>

        <motion.div
          style={
            prefersReducedMotion ? undefined : { rotateX, rotateY, transformPerspective: 1100 }
          }
          className="hero-visual relative mx-auto w-full max-w-[22rem] transform-gpu p-2 sm:max-w-[29rem] lg:max-w-[36rem]"
          data-cursor
        >
          <div className="profile-orbit">
            <div className="profile-ring profile-ring-one" aria-hidden="true" />
            <div className="profile-ring profile-ring-two" aria-hidden="true" />
            <div className="profile-ring profile-ring-three" aria-hidden="true" />

            <div className="orbit-node orbit-node-one" aria-hidden="true" />
            <div className="orbit-node orbit-node-two" aria-hidden="true" />
            <div className="orbit-node orbit-node-three" aria-hidden="true" />

            <div className="profile-dock profile-dock-top">Python</div>
            <div className="profile-dock profile-dock-right">AI/ML</div>
            <div className="profile-dock profile-dock-left">DSA</div>

            <div className="profile-photo-shell">
              <img
                src={profileImage}
                alt="Nitish Gupta"
                className="profile-photo"
                fetchPriority="high"
                decoding="async"
              />
              <div className="profile-photo-shade" aria-hidden="true" />
              <div className="profile-scan" aria-hidden="true" />
            </div>

            <div className="profile-console" aria-hidden="true">
              <span>model.fit()</span>
              <span>ship()</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="hero-action-row relative z-10 mx-auto mt-8 grid max-w-5xl gap-4 sm:grid-cols-3 lg:-mt-4">
        {actionCards.map((card) => (
          <a key={card.title} href={card.href} className="hero-action-card" data-reveal>
            <span className="hero-action-icon">{card.icon}</span>
            <span>
              <strong>{card.title}</strong>
              <small>{card.detail}</small>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
