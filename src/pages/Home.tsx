import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/Reveal'
import { TechIcon } from '@/components/TechIcon'
import { SITE } from '@/data/site'

const STACK_HIGHLIGHT = ['React', 'TypeScript', 'NestJS', 'PostgreSQL']

export function Home() {
  const [roleMain, roleRest] = SITE.role.split(' con ')

  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center py-16 text-center">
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
        <p className="mx-auto mt-7 max-w-xl text-center font-sans text-xl text-text-muted">
          Diseño interfaces, construyo productos y conecto cada pieza para convertir una
          idea en una experiencia funcional.
        </p>
      </Reveal>
      <Reveal delay={240}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {STACK_HIGHLIGHT.map((name) => (
            <span
              key={name}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-2 font-mono text-sm text-text-muted"
            >
              <TechIcon name={name} className="h-4.5 w-4.5" />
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
    </section>
  )
}
