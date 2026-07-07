import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useReveal } from '../hooks/useReveal';
import { services } from '../data/content';

export default function Services() {
  return (
    <section id="services" className="py-28 border-y border-border bg-surface/40">
      <div className="section-shell">
        <SectionHeading eyebrow="Services" title="What I can" accent="build for you." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ service, index }) {
  const [ref, visible] = useReveal();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="glass-card p-6 hover:border-flutter-sky/30 hover:-translate-y-1 transition-all duration-300"
    >
      <span className="font-mono text-xs text-flutter-sky">0{index + 1}</span>
      <h3 className="font-display font-bold text-lg text-paper mt-3 mb-2">{service.title}</h3>
      <p className="text-ash text-sm leading-relaxed">{service.description}</p>
    </motion.div>
  );
}
