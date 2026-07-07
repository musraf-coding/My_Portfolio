import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useReveal } from '../hooks/useReveal';
import { experience } from '../data/content';

export default function Experience() {
  return (
    <section id="experience" className="py-28">
      <div className="section-shell">
        <SectionHeading eyebrow="Experience" title="Where the" accent="code shipped." />

        <div className="mt-16 relative max-w-3xl">
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-gradient-to-b from-flutter-sky via-border to-transparent" />
          <div className="space-y-12">
            {experience.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index }) {
  const [ref, visible] = useReveal();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-9"
    >
      <span className="absolute left-0 top-1.5 w-[19px] h-[19px] rounded-full bg-ink border-2 border-flutter-sky flex items-center justify-center">
        <span className="w-2 h-2 rounded-full bg-flutter-sky" />
      </span>
      <p className="font-mono text-xs uppercase tracking-wider text-flutter-sky mb-2">{item.date}</p>
      <h3 className="font-display font-bold text-2xl text-paper mb-1">{item.role}</h3>
      <p className="font-mono text-xs text-ash mb-4">{item.org}</p>
      <p className="text-ash text-sm leading-relaxed max-w-2xl mb-4">{item.description}</p>
      <div className="flex flex-wrap gap-2">
        {item.tags.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>
    </motion.div>
  );
}
