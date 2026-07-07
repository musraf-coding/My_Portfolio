import { FiGithub, FiLinkedin, FiInstagram, FiArrowUp } from 'react-icons/fi';
import { profile } from '../data/content';

const quickLinks = [
  { href: '#about', label: 'About' },
  { href: '#stack', label: 'Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export default function Footer() {
  const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="pt-16 pb-8">
      <div className="section-shell">
        <div className="grid md:grid-cols-3 gap-10 pb-10 border-b border-border">
          <div>
            <a href="#hero" className="font-display font-bold text-lg text-paper flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-flutter-sky animate-pulseDot" />
              musraf<span className="text-flutter-sky">.dev</span>
            </a>
            <p className="text-ash text-sm leading-relaxed max-w-xs">
              Flutter Developer building cross-platform mobile applications from Chennai, India.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ash mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <button onClick={() => scrollTo(l.href)} className="text-sm text-ash hover:text-flutter-sky transition">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ash mb-4">Connect</p>
            <div className="flex gap-3">
              <a href={profile.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ash hover:text-flutter-sky hover:border-flutter-sky transition">
                <FiGithub size={16} />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ash hover:text-flutter-sky hover:border-flutter-sky transition">
                <FiLinkedin size={16} />
              </a>
              <a href={profile.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ash hover:text-flutter-sky hover:border-flutter-sky transition">
                <FiInstagram size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono text-xs text-ash">© 2026 {profile.name}. Built with Flutter-first thinking.</span>
          <button onClick={() => scrollTo('#hero')} className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ash hover:text-flutter-sky transition">
            <FiArrowUp size={14} /> Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
