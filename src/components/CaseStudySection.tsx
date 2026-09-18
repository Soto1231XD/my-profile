import { FlowDiagram } from '@/components/FlowDiagram'
import { Reveal } from '@/components/Reveal'
import { ScreenshotFrame } from '@/components/ScreenshotFrame'
import { Tag } from '@/components/Tag'
import { useMagnetic } from '@/hooks/useMagnetic'
import type { CaseStudy } from '@/data/projects'

interface CaseStudySectionProps {
  project: CaseStudy
}

export function CaseStudySection({ project }: CaseStudySectionProps) {
  const linkRef = useMagnetic<HTMLAnchorElement>(0.2)
  const [hero, listing, detail, admin, form] = project.screenshots

  return (
    <div>
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-text-muted">
          {project.role}
        </p>
        <h3 className="mt-3 font-display text-4xl text-text sm:text-6xl">{project.name}</h3>
        <p className="prose-edit mt-4 font-sans text-lg text-text-muted">{project.tagline}</p>
      </Reveal>

      <Reveal delay={100}>
        <dl className="mt-8 grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-3 border-y border-border py-6">
          {project.layers.map((layer) => (
            <div key={layer.label} className="contents">
              <dt className="font-mono text-xs text-text-muted">{layer.label}</dt>
              <dd className="flex flex-wrap gap-2">
                {layer.stack.map((tech) => (
                  <Tag key={tech}>{tech}</Tag>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {hero && (
        <Reveal delay={150}>
          <ScreenshotFrame
            src={hero.src}
            alt={hero.alt}
            label={project.url ?? hero.label}
            placeholderNote={hero.label}
            aspect="aspect-[16/9]"
            className="mt-10"
          />
        </Reveal>
      )}

      <div className="mt-12 flex flex-col gap-10">
        <Reveal delay={0}>
          <CaseStudyBlock heading="El problema" content={project.problem} />
        </Reveal>

        {(listing || detail) && (
          <Reveal delay={0}>
            <div className="grid gap-4 sm:grid-cols-2">
              {listing && (
                <ScreenshotFrame
                  src={listing.src}
                  alt={listing.alt}
                  label={listing.label}
                  placeholderNote={listing.label}
                  aspect="aspect-[4/3]"
                />
              )}
              {detail && (
                <ScreenshotFrame
                  src={detail.src}
                  alt={detail.alt}
                  label={detail.label}
                  placeholderNote={detail.label}
                  aspect="aspect-[4/3]"
                  focus="top"
                />
              )}
            </div>
          </Reveal>
        )}

        <Reveal delay={0}>
          <CaseStudyBlock heading="Mi participación" content={project.contribution} />
        </Reveal>

        <Reveal delay={0}>
          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              Sistema
            </h4>
            <div className="mt-4">
              <FlowDiagram nodes={project.system.map((label) => ({ label }))} />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0}>
          <CaseStudyList heading="Decisiones de UI/UX" items={project.decisions} />
        </Reveal>

        {(admin || form) && (
          <Reveal delay={0}>
            <div className="grid gap-4 sm:grid-cols-2">
              {admin && (
                <ScreenshotFrame
                  src={admin.src}
                  alt={admin.alt}
                  label={admin.label}
                  placeholderNote={admin.label}
                  aspect="aspect-[4/3]"
                  focus="top"
                />
              )}
              {form && (
                <ScreenshotFrame
                  src={form.src}
                  alt={form.alt}
                  label={form.label}
                  placeholderNote={form.label}
                  aspect="aspect-[4/3]"
                  focus="top"
                />
              )}
            </div>
          </Reveal>
        )}

        <Reveal delay={0}>
          <CaseStudyBlock heading="Resultado" content={project.result} />
        </Reveal>
      </div>

      {project.url && (
        <a
          ref={linkRef}
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block font-mono text-sm text-accent underline decoration-border underline-offset-4 transition-colors duration-150 hover:decoration-accent"
        >
          Ver sitio en producción ↗
        </a>
      )}
    </div>
  )
}

function CaseStudyBlock({ heading, content }: { heading: string; content: string }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-widest text-text-muted">{heading}</h4>
      <p className="prose-edit mt-3 font-sans text-base text-text">{content}</p>
    </div>
  )
}

function CaseStudyList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-widest text-text-muted">{heading}</h4>
      <ul className="prose-edit mt-3 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 font-sans text-base text-text">
            <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
            <span className="text-left">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
