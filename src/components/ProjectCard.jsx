import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import PhoneMockup from './PhoneMockup';
import { useReveal } from '../hooks/useReveal';

export default function ProjectCard({ project, index, featured = false }) {
  const [ref, visible] = useReveal();

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      className={`glass-card overflow-hidden group ${featured ? 'md:grid md:grid-cols-[280px_1fr]' : 'flex flex-col'}`}
    >
      <div className={`flex items-center justify-center p-8 bg-gradient-to-br from-flutter/10 to-transparent ${featured ? '' : 'py-10'}`}>
        <div className="scale-[0.62] origin-center -my-24 md:-my-20 group-hover:scale-[0.66] transition-transform duration-500">
          <PhoneMockup variant={project.screen} tilt={index % 2 === 0 ? -4 : 4} />
        </div>
      </div>

      <div className="p-7 md:p-8 flex flex-col flex-1">
        <span className="project-tag font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-flutter-sky/10 text-flutter-sky w-fit mb-4">
          {project.tag}
        </span>
        <h3 className="font-display font-bold text-2xl text-paper mb-3">{project.title}</h3>
        <p className="text-ash text-sm leading-relaxed mb-5">{project.description}</p>

        {project.features && (
          <ul className="space-y-2 mb-5">
            {project.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-ash">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-flutter-sky shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mb-5">
          {project.stack.map((s) => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>

        {project.architecture && (
          <p className="text-xs font-mono text-ash/80 leading-relaxed mb-3">
            <span className="text-flutter-sky">architecture()</span> — {project.architecture}
          </p>
        )}
        {project.contribution && (
          <p className="text-xs font-mono text-ash/80 leading-relaxed">
            <span className="text-amber">myContribution()</span> — {project.contribution}
          </p>
        )}
      </div>
    </motion.article>
  );
}

export function SimpleProjectCard({ project, index }) {
  const [ref, visible] = useReveal();
  return (
    <motion.a
      ref={ref}
      href={project.link}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="glass-card p-7 flex flex-col hover:border-flutter-sky/30 hover:-translate-y-1.5 transition-all duration-300"
    >
      <span className="font-mono text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 text-ash w-fit mb-4">
        {project.tag}
      </span>
      <h3 className="font-display font-bold text-lg text-paper mb-2">{project.title}</h3>
      <p className="text-ash text-sm leading-relaxed mb-5 flex-1">{project.description}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        {project.stack.map((s) => (
          <span key={s} className="chip">{s}</span>
        ))}
      </div>
      <span className="font-mono text-xs text-flutter-sky flex items-center gap-1.5">
        {project.linkLabel} <FiArrowUpRight size={13} />
      </span>
    </motion.a>
  );
}
