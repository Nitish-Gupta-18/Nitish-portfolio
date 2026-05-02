import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import EasterEgg from './components/EasterEgg.jsx';
import Footer from './components/Footer.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import { useTheme } from './hooks/useTheme.js';

const Hero = lazy(() => import('./pages/Hero.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Skills = lazy(() => import('./pages/Skills.jsx'));
const Projects = lazy(() => import('./pages/Projects.jsx'));
const Timeline = lazy(() => import('./pages/Timeline.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));

gsap.registerPlugin(ScrollTrigger);

const routes = [
  { label: 'Home', path: '/', component: Hero },
  { label: 'About', path: '/about', component: About },
  { label: 'Skills', path: '/skills', component: Skills },
  { label: 'Projects', path: '/projects', component: Projects },
  { label: 'Journey', path: '/journey', component: Timeline },
  { label: 'Contact', path: '/contact', component: Contact },
];

const routePaths = routes.map((route) => route.path);
const routeSlugs = routes
  .filter((route) => route.path !== '/')
  .map((route) => route.path.slice(1));

const cleanPath = (path) => path.replace(/\/+$/, '') || '/';

const pathFromSlug = (slug) => {
  const normalizedSlug = decodeURIComponent(slug || '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.html$/i, '');

  if (!normalizedSlug || normalizedSlug === 'home' || normalizedSlug === 'index') return '/';

  const routePath = `/${normalizedSlug}`;
  return routePaths.includes(routePath) ? routePath : null;
};

const pathFromHash = (hash) => {
  if (!hash) return null;
  return pathFromSlug(hash.replace(/^#\/?/, ''));
};

const pathFromPathname = (pathname) => {
  const cleanedPath = cleanPath(pathname);
  if (routePaths.includes(cleanedPath)) return cleanedPath;

  const slug = cleanedPath.split('/').filter(Boolean).at(-1);
  return pathFromSlug(slug);
};

const normalizePath = (target) => {
  if (!target) return '/';

  const hashPath = target.startsWith('#') ? pathFromHash(target) : null;
  if (hashPath) return hashPath;

  try {
    const url = new URL(target, window.location.href);
    return pathFromHash(url.hash) ?? pathFromPathname(url.pathname) ?? '/';
  } catch {
    return pathFromPathname(target) ?? '/';
  }
};

const currentPath = () => normalizePath(window.location.href);

const routeHref = (path) => (path === '/' ? '#home' : `#${path.slice(1)}`);

const appBasePath = () => {
  const { pathname } = window.location;
  const cleanedPath = cleanPath(pathname);
  const segments = cleanedPath.split('/').filter(Boolean);
  const slug = decodeURIComponent(segments.at(-1) || '').replace(/\.html$/i, '');

  if (slug === 'index') return pathname;
  if (routeSlugs.includes(slug)) {
    const baseSegments = segments.slice(0, -1);
    return `/${baseSegments.join('/')}${baseSegments.length ? '/' : ''}`;
  }

  return pathname.endsWith('/') || pathname.endsWith('.html') ? pathname : `${pathname}/`;
};

const routeUrl = (path) => `${appBasePath()}${routeHref(path)}`;

const isRoutePath = (path) => routePaths.includes(path);

const routeNavItems = routes.map(({ label, path }) => [label, path, routeHref(path)]);

const isPlainLeftClick = (event) =>
  !event.defaultPrevented &&
  event.button === 0 &&
  !event.metaKey &&
  !event.ctrlKey &&
  !event.shiftKey &&
  !event.altKey;

const shouldIgnoreLink = (link) =>
  !link ||
  link.target === '_blank' ||
  link.hasAttribute('download') ||
  link.getAttribute('href')?.startsWith('mailto:');

const isSameOriginUrl = (href) => {
  try {
    return new URL(href, window.location.href).origin === window.location.origin;
  } catch {
    return false;
  }
};

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [path, setPath] = useState(currentPath);
  const activeRoute = useMemo(
    () => routes.find((route) => route.path === path) ?? routes[0],
    [path],
  );
  const ActivePage = activeRoute.component;

  const navigate = useCallback((nextPath) => {
    const targetPath = normalizePath(nextPath);
    if (!isRoutePath(targetPath)) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetUrl = routeUrl(targetPath);

    if (window.location.href !== new URL(targetUrl, window.location.href).href) {
      window.history.pushState({}, '', targetUrl);
    }

    setPath(targetPath);
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  useEffect(() => {
    const onLocationChange = () => {
      setPath(currentPath());
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    window.addEventListener('hashchange', onLocationChange);
    window.addEventListener('popstate', onLocationChange);
    return () => {
      window.removeEventListener('hashchange', onLocationChange);
      window.removeEventListener('popstate', onLocationChange);
    };
  }, []);

  useEffect(() => {
    const onLinkClick = (event) => {
      if (!isPlainLeftClick(event)) return;

      const link = event.target.closest?.('a[href]');
      if (shouldIgnoreLink(link)) return;

      const href = link.getAttribute('href');
      if (!href?.startsWith('#') && (!isSameOriginUrl(link.href) || !href?.startsWith('/'))) {
        return;
      }

      const targetPath = normalizePath(link.href);
      if (!isRoutePath(targetPath)) return;

      event.preventDefault();
      navigate(targetPath);
    };

    window.addEventListener('click', onLinkClick);
    return () => window.removeEventListener('click', onLinkClick);
  }, [navigate]);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animations = [];

    const revealElement = (element) => {
      if (element.dataset.revealReady) return;
      element.dataset.revealReady = 'true';

      if (reduceMotion) {
        gsap.set(element, { autoAlpha: 1 });
        return;
      }

      const tween = gsap.fromTo(
        element,
        { autoAlpha: 0, y: 36, filter: 'blur(10px)' },
        {
          autoAlpha: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.72,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        },
      );
      animations.push(tween);
    };

    const scan = (root = document) => {
      if (root.matches?.('[data-reveal]')) revealElement(root);
      root.querySelectorAll?.('[data-reveal]').forEach(revealElement);
    };

    const observer = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) scan(node);
        });
      });
    });

    scan();
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      animations.forEach((animation) => {
        animation.scrollTrigger?.kill();
        animation.kill();
      });
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--page-bg)] text-[var(--text-strong)] selection:bg-cyan/30">
      <ScrollProgress />
      <CustomCursor />
      <EasterEgg />
      <Navbar
        currentPath={path}
        navItems={routeNavItems}
        theme={theme}
        onNavigate={navigate}
        onThemeToggle={toggleTheme}
      />
      <Suspense
        fallback={
          <div className="grid min-h-screen place-items-center">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-cyan/30 border-t-cyan" />
          </div>
        }
      >
        <main key={activeRoute.path}>
          <ActivePage />
        </main>
      </Suspense>
      <Footer />
    </div>
  );
}
