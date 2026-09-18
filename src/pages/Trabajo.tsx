import { Link } from 'react-router-dom'
import { Reveal } from '@/components/Reveal'
import { ScreenshotFrame } from '@/components/ScreenshotFrame'
import { SectionLabel } from '@/components/SectionLabel'
import { Tag } from '@/components/Tag'
import { useMagnetic } from '@/hooks/useMagnetic'
import { projects, type CaseStudy } from '@/data/projects'

export function Trabajo() {
  return (
    <section className="section-y">
      <Reveal>
        <SectionLabel index={2} total={5}>
          Trabajo
        </SectionLabel>
      </Reveal>

      <div className="mt-4 divide-y divide-border">
        {projects.map((project, i) => (
          <ProjectRow key={project.slug} project={project} index={i} reversed={i % 2 === 1} />
        ))}
      </div>
    </section>
  )
}

function ProjectRow({
  project,
  index,
  reversed,
}: {
  project: CaseStudy
  index: number
  reversed: boolean
}) {
  const thumbRef = useMagnetic<HTMLDivElement>(0.03)
  const primaryStack = project.layers.flatMap((layer) => layer.stack).slice(0, 4)

  return (
    <Reveal delay={index * 100} className="py-16 first:pt-0">
      <div className="grid items-center gap-8 sm:grid-cols-2 sm:gap-12">
        <div className={reversed ? 'sm:order-2' : 'sm:order-1'}>
          <div ref={thumbRef} className="relative">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-3 -top-10 select-none font-display text-[6.5rem] leading-none text-border sm:-left-6 sm:-top-14 sm:text-[8.5rem]"
            >
              {project.index}
            </span>
            <div className="relative z-10">
              <ScreenshotFrame
                src={project.screenshots[0]?.src}
                alt={`Home de ${project.name}`}
                label={project.url ?? project.name}
                aspect="aspect-[4/3]"
                placeholderNote={project.screenshots[0]?.label}
              />
            </div>
          </div>
        </div>

        <div className={reversed ? 'sm:order-1' : 'sm:order-2'}>
          <h3 className="font-display text-4xl text-text sm:text-5xl">{project.name}</h3>
          <p className="prose-edit mt-3 font-sans text-base text-text-muted">
            {project.tagline}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {primaryStack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </div>
          <Link
            to={`/trabajo/${project.slug}`}
            className="group mt-6 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-accent"
          >
            Explorar proyecto
            <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </Reveal>
  )
}
