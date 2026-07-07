import { motion } from 'framer-motion';
import { FiCheck, FiClock } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { useReveal } from '../hooks/useReveal';
import { whyHireMe, certifications } from '../data/content';

export default function WhyHireMe() {
  return (
    <section id="why-hire-me" className="py-28">
      <div className="section-shell">
        <SectionHeading eyebrow="Why Hire Me" title="Beyond the" accent="widget tree." />

        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {whyHireMe.map((item, i) => (
            <ReasonCard key={item.title} item={item} index={i} />
          ))}
        </div>

        <div className="mt-20">
          <p className="eyebrow mb-8">Certifications</p>
          <div className="grid sm:grid-cols-2 gap-5 max-w-2xl">
            {certifications.map((c) => (
              <div key={c.title} className="glass-card p-5 flex items-center gap-4">
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    c.status === 'done' ? 'bg-flutter-sky/15 text-flutter-sky' : 'bg-amber/10 text-amber'
                  }`}
                >
                  {c.status === 'done' ? <FiCheck size={18} /> : <FiClock size={18} />}
                </span>
                <div>
                  <p className="font-display font-semibold text-paper">{c.title}</p>
                  <p className="font-mono text-xs text-ash">{c.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ReasonCard({ item, index }) {
  const [ref, visible] = useReveal();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="glass-card p-6 border-l-2 border-l-flutter-sky/50"
    >
      <h3 className="font-display font-bold text-lg text-paper mb-2">{item.title}</h3>
      <p className="text-ash text-sm leading-relaxed">{item.description}</p>
    </motion.div>
  );
}
