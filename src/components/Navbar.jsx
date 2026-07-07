import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

const links = [
  { href: '#about', label: 'About' },
  { href: '#stack', label: 'Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#services', label: 'Services' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink/80 backdrop-blur-lg border-b border-border' : 'bg-transparent'
      }`}
    >
      <nav className="section-shell flex items-center justify-between h-20">
        <a href="#hero" className="font-display font-bold text-lg tracking-tight text-paper flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-flutter-sky animate-pulseDot" />
          musraf<span className="text-flutter-sky">.dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <button
                onClick={() => handleNavClick(l.href)}
                className="font-mono text-xs tracking-wider uppercase text-ash hover:text-flutter-sky transition"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle dark and light mode"
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ash hover:text-flutter-sky hover:border-flutter-sky transition"
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>
          <button onClick={() => handleNavClick('#contact')} className="btn-primary">
            Hire Me
          </button>
        </div>

        <button
          className="md:hidden w-11 h-11 rounded-lg border border-border flex items-center justify-center text-paper"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-ink/95 backdrop-blur-lg border-b border-border overflow-hidden"
          >
            <ul className="section-shell py-4 flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href} className="border-b border-white/5 last:border-0">
                  <button
                    onClick={() => handleNavClick(l.href)}
                    className="w-full text-left py-3 font-mono text-sm text-paper"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
              <li className="pt-3 flex items-center gap-3">
                <button onClick={() => handleNavClick('#contact')} className="btn-primary flex-1 justify-center">
                  Hire Me
                </button>
                <button
                  onClick={toggleTheme}
                  className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-ash"
                >
                  {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
