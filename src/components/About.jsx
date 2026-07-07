import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useReveal } from '../hooks/useReveal';
import { aboutParagraphs, aboutHighlights, profile } from '../data/content';

export default function About() {
  const [ref, visible] = useReveal();

  return (
    <section id="about" className="py-28 border-y border-border bg-surface/40">
      <div className="section-shell">
        <SectionHeading eyebrow="About Me" title="Not just building apps —" accent="shipping them." />

        <div ref={ref} className="mt-14 grid md:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {aboutHighlights.map((h, i) => (
              <div key={i} className="glass-card p-5 flex items-center justify-between">
                <span className="font-display font-bold text-2xl text-flutter-sky">{h.label}</span>
                <span className="font-mono text-xs text-ash text-right max-w-[140px]">{h.detail}</span>
              </div>
            ))}
            <div className="glass-card p-5 text-sm text-ash space-y-2">
              <div className="flex justify-between">
                <span className="font-mono text-xs">Education</span>
                <span className="text-paper">{profile.education}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-xs">Location</span>
                <span className="text-paper">{profile.location}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-5"
          >
            {aboutParagraphs.map((p, i) => (
              <p key={i} className="text-ash leading-relaxed text-[15px]">
                {p}
              </p>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
