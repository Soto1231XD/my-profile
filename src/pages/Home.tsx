import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/Reveal'
import { TechIcon } from '@/components/TechIcon'
import { SITE } from '@/data/site'

const STACK_HIGHLIGHT = ['React', 'TypeScript', 'NestJS', 'PostgreSQL']

export function Home() {
  const [roleMain, roleRest] = SITE.role.split(' con ')

  return (
    <section className="relative flex min-h-[85vh] flex-col justify-center overflow-hidden py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-accent-strong/25 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full bg-accent-strong/15 blur-[120px]"
      />

      <div className="relative z-10">
        <Reveal>
          <p className="font-mono text-sm text-accent">{SITE.name}</p>
        </Reveal>
        <h1 className="mt-3 font-display text-[clamp(2.75rem,4vw+1.5rem,5.5rem)] leading-[1.05] text-text">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            {roleMain}
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="block"
          >
            con {roleRest}.
          </motion.span>
        </h1>
        <Reveal delay={180}>
          <p className="prose-edit mt-7 font-sans text-xl text-text-muted">
            Construyo sistemas completos —sitios, paneles administrativos y las APIs que
            los sostienen— de principio a fin.
          </p>
        </Reveal>
        <Reveal delay={240}>
          <div className="mt-8 flex flex-wrap gap-2">
            {STACK_HIGHLIGHT.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface px-2 py-1 font-mono text-xs text-text-muted"
              >
                <TechIcon name={name} className="h-3.5 w-3.5" />
                {name}
              </span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={300}>
          <Link
            to="/trabajo"
            className="group mt-10 inline-flex w-fit items-center gap-2 font-mono text-sm uppercase tracking-widest text-accent"
          >
            Ver trabajo
            <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
