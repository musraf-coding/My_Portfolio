import SectionHeading from './SectionHeading';
import ProjectCard, { SimpleProjectCard } from './ProjectCard';
import { flutterProjects, fullStackProjects } from '../data/content';

export default function Projects() {
  return (
    <section id="projects" className="py-28 border-y border-border bg-surface/40">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured Work"
          title="Flutter apps,"
          accent="shipped and running."
          subtitle="Mobile-first, always. The full-stack work below exists to support these apps end-to-end."
        />

        <div className="mt-16 space-y-8">
          {flutterProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} featured />
          ))}
        </div>

        <div className="mt-24">
          <p className="eyebrow mb-8">Full Stack Support Work</p>
          <div className="grid md:grid-cols-3 gap-6">
            {fullStackProjects.map((project, i) => (
              <SimpleProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
