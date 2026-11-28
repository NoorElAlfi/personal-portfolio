import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const contacts = [
  { label: 'GitHub', href: 'https://github.com/NoorElAlfi', external: true },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/noor-el-alfi-527a1a20a/', external: true },
  { label: 'Email', href: 'mailto:noor.alfi@gmail.com', external: false },
];

function SunIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function MenuIcon({ open, ...props }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" {...props}>
      {open ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
    </svg>
  );
}

const desktopLink = 'nav-link';
const activeDesktopLink = 'nav-link-active';

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const location = useLocation();

  const closeMobileMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const sectionLink = (to, label) => (
    <Link key={to} to={to} className={desktopLink}>{label}</Link>
  );

  return (
    <nav aria-label="Main" className="relative mx-auto flex h-header max-w-[80rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
      <Link to="/" onClick={menuOpen ? closeMobileMenu : undefined} className="group flex min-w-0 items-center gap-3" aria-label="Noor El Alfi — home">
        <span className="flex h-10 w-10 flex-none items-center justify-center overflow-hidden rounded-lg bg-[#111711] shadow-sm ring-1 ring-white/10 transition-transform duration-200 group-hover:-rotate-3">
          <img src={logo} alt="" width="40" height="40" className="h-full w-full object-cover" />
        </span>
        <span className="min-w-0 leading-none">
          <span className="block truncate font-display text-[0.95rem] font-bold tracking-tight text-ink">Noor El Alfi</span>
          <span className="mt-1 hidden font-mono text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-faint min-[400px]:block">AI / Security / Research</span>
        </span>
      </Link>

      <div className="hidden items-center gap-0.5 md:flex">
        <NavLink to="/" end className={({ isActive }) => `${desktopLink} ${isActive ? activeDesktopLink : ''}`}>Home</NavLink>
        {sectionLink('/#projects', 'Projects')}
        {sectionLink('/#experience', 'Experience')}
        <NavLink to="/blog" className={({ isActive }) => `${desktopLink} ${isActive ? activeDesktopLink : ''}`}>Blog</NavLink>
      </div>

      <div className="flex flex-none items-center gap-2">
        <a href="mailto:noor.alfi@gmail.com" className="button-secondary min-h-10 px-4 py-2 max-lg:hidden">Email</a>
        <button
          type="button"
          onClick={() => setDarkMode(!darkMode)}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={darkMode}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          className="icon-button"
        >
          {darkMode ? <SunIcon className="h-[1.1rem] w-[1.1rem]" /> : <MoonIcon className="h-[1.1rem] w-[1.1rem]" />}
        </button>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="icon-button md:hidden"
        >
          <MenuIcon open={menuOpen} className="h-5 w-5" />
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="mobile-menu absolute inset-x-4 top-[calc(100%_+_0.55rem)] z-50 max-h-[calc(100dvh_-_var(--spacing-header)_-_1.5rem)] overflow-y-auto overscroll-contain rounded-2xl border border-line bg-surface-raised p-3 shadow-lift md:hidden">
          <div className="grid gap-1">
            <NavLink to="/" end onClick={closeMobileMenu} className={({ isActive }) => `rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-brand-50 text-brand-800 dark:bg-brand-900/40 dark:text-brand-200' : 'text-ink hover:bg-slate-100 dark:hover:bg-slate-800'}`}>Home</NavLink>
            <Link to="/#projects" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-ink hover:bg-slate-100 dark:hover:bg-slate-800">Projects</Link>
            <Link to="/#experience" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-ink hover:bg-slate-100 dark:hover:bg-slate-800">Experience</Link>
            <Link to="/#faq" onClick={closeMobileMenu} className="rounded-xl px-4 py-3 text-sm font-semibold text-ink hover:bg-slate-100 dark:hover:bg-slate-800">Hiring FAQ</Link>
            <NavLink to="/blog" onClick={closeMobileMenu} className={({ isActive }) => `rounded-xl px-4 py-3 text-sm font-semibold ${isActive ? 'bg-brand-50 text-brand-800 dark:bg-brand-900/40 dark:text-brand-200' : 'text-ink hover:bg-slate-100 dark:hover:bg-slate-800'}`}>Blog</NavLink>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3">
            {contacts.map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                onClick={closeMobileMenu}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="rounded-xl border border-line px-2 py-2.5 text-center text-xs font-semibold text-muted hover:border-brand-400 hover:text-ink"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
