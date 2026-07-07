import { motion } from 'framer-motion';
import { useReveal } from '../hooks/useReveal';

export default function SectionHeading({ eyebrow, title, accent, subtitle, align = 'left' }) {
  const [ref, visible] = useReveal();
  return (
    <div ref={ref} className={align === 'center' ? 'text-center mx-auto max-w-2xl' : ''}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}
      >
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.05 }}
        className="mt-4 font-display font-bold text-4xl md:text-5xl leading-[1.05] text-paper dark:text-paper"
      >
        {title} <span className="text-flutter-sky">{accent}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 text-ash text-base leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
