import { Link, Navigate, useParams } from 'react-router-dom'
import { CaseStudySection } from '@/components/CaseStudySection'
import { projects } from '@/data/projects'

export function CaseStudy() {
  const { slug } = useParams()
  const index = projects.findIndex((project) => project.slug === slug)

  if (index === -1) {
    return <Navigate to="/trabajo" replace />
  }

  const project = projects[index]
  const next = projects[index + 1]

  return (
    <section className="section-y">
      <Link
        to="/trabajo"
        className="font-mono text-xs uppercase tracking-widest text-text-muted transition-colors duration-150 hover:text-accent"
      >
        ← Trabajo
      </Link>

      <div className="mt-8">
        <CaseStudySection project={project} />
      </div>

      {next && (
        <Link
          to={`/trabajo/${next.slug}`}
          className="mt-4 inline-flex items-center gap-2 font-mono text-sm uppercase tracking-widest text-text-muted transition-colors duration-150 hover:text-accent"
        >
          Siguiente: {next.name} →
        </Link>
      )}
    </section>
  )
}
