import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import PhoneMockup from './PhoneMockup';
import { profile, heroWords } from '../data/content';

function useTypewriter(words, typeSpeed = 70, deleteSpeed = 40, pause = 1400) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((wordIndex + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(heroWords);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-radial-glow">
      {/* Grid + widget-tree style faint background lines */}
      <div className="absolute inset-0 opacity-[0.35] pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(19,185,253,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(19,185,253,0.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      <div className="section-shell relative z-10 grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            Available for Freelance &amp; Full-time
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display font-bold text-5xl md:text-7xl leading-[0.98] tracking-tight text-paper"
          >
            {profile.name.split(' ')[0]}{' '}
            <span className="bg-flutter-gradient bg-clip-text text-transparent">Ali.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 font-mono text-flutter-sky text-lg h-8"
          >
            {typed}
            <span className="text-amber animate-blink">|</span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-6 text-ash text-base md:text-lg leading-relaxed max-w-xl"
          >
            Building scalable cross-platform mobile applications using Flutter — with
            full-stack range across React, Node.js, and Laravel when a project needs it.
            One codebase, production quality, on Android and iOS.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href={profile.resumeUrl} download className="btn-primary">
              Download Resume <FiDownload size={15} />
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-ghost"
            >
              View Projects <FiArrowRight size={15} />
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="font-mono text-xs uppercase tracking-wider text-ash hover:text-flutter-sky transition"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-8 flex items-center gap-4"
          >
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-ash hover:text-flutter-sky transition">
              <FiGithub size={20} />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="text-ash hover:text-flutter-sky transition">
              <FiLinkedin size={20} />
            </a>
            <span className="text-ash/40">·</span>
            <span className="font-mono text-xs text-ash">{profile.location}</span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:flex justify-center"
        >
          <div className="animate-floaty">
            <PhoneMockup variant="hero" tilt={-6} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
