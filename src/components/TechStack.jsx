import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { useReveal } from '../hooks/useReveal';
import { techStack } from '../data/content';

export default function TechStack() {
  return (
    <section id="stack" className="py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Tech Stack"
          title="One tree,"
          accent="every layer."
          subtitle="Structured the way a Flutter widget inspector shows an app: the mobile layer is the root, everything else composes around it."
        />

        <div className="mt-16 relative">
          {/* vertical trunk line — widget-tree motif */}
          <div className="hidden md:block absolute left-[27px] top-2 bottom-2 w-px bg-gradient-to-b from-flutter-sky via-border to-transparent" />

          <div className="space-y-6 md:space-y-8">
            {techStack.map((cat, i) => (
              <StackNode key={cat.id} category={cat} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StackNode({ category, index }) {
  const [ref, visible] = useReveal();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -16 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative md:pl-16"
    >
      <div
        className={`hidden md:flex absolute left-0 top-6 w-14 h-14 rounded-2xl items-center justify-center font-mono text-[10px] border ${
          category.primary
            ? 'bg-flutter-gradient border-transparent text-white'
            : 'bg-white/[0.03] border-border text-ash'
        }`}
      >
        {category.id === 'mobile' && '📱'}
        {category.id === 'frontend' && '🖥️'}
        {category.id === 'backend' && '⚙️'}
        {category.id === 'database' && '🗄️'}
        {category.id === 'tools' && '🛠️'}
      </div>

      <div
        className={`glass-card p-6 md:p-7 ${
          category.primary ? 'border-flutter-sky/40 shadow-glass' : ''
        }`}
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="font-display font-bold text-xl text-paper">
            {category.title}
            {category.primary && (
              <span className="ml-3 align-middle font-mono text-[10px] px-2 py-1 rounded-full bg-flutter-sky/15 text-flutter-sky">
                primary
              </span>
            )}
          </h3>
        </div>
        <p className="text-ash text-sm mt-1.5 mb-5">{category.description}</p>
        <div className="flex flex-wrap gap-2.5">
          {category.items.map((item) => (
            <span
              key={item}
              className={`chip ${category.primary ? 'border-flutter-sky/30 text-flutter-sky bg-flutter-sky/[0.06]' : ''}`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
