import { useState } from 'react'
import { Reveal } from '@/components/Reveal'
import { SectionLabel } from '@/components/SectionLabel'
import { TechIcon } from '@/components/TechIcon'

interface StackItem {
  name: string
  description: string
}

const STACK_GROUPS: { label: string; items: StackItem[] }[] = [
  {
    label: 'Frontend',
    items: [
      { name: 'React', description: 'Interfaces modulares por componentes, estado y ciclo de vida.' },
      { name: 'TypeScript', description: 'Tipado que atrapa errores antes de que lleguen a producción.' },
      { name: 'JavaScript', description: 'La base de todo lo anterior, dentro y fuera del navegador.' },
      { name: 'Tailwind CSS', description: 'Sistema de utilidades para construir UI sin salir del componente.' },
      { name: 'Vite', description: 'Entorno de desarrollo rápido para todo lo anterior.' },
      { name: 'Next.js', description: 'React con rutas, renderizado en servidor y app router.' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', description: 'JavaScript del lado del servidor.' },
      { name: 'NestJS', description: 'Estructura y arquitectura para APIs que van a crecer.' },
      { name: 'JWT', description: 'Sesiones y autenticación sin estado en el servidor.' },
    ],
  },
  {
    label: 'Database',
    items: [
      { name: 'PostgreSQL', description: 'La base de datos detrás de mis sistemas en producción.' },
      { name: 'MySQL', description: 'Otra base de datos relacional, según lo que pida el proyecto.' },
      { name: 'Prisma', description: 'ORM tipado para hablar con la base de datos sin SQL a mano.' },
      { name: 'TypeORM', description: 'ORM alternativo, usado según el stack del proyecto.' },
    ],
  },
  {
    label: 'Mobile',
    items: [
      { name: 'React Native', description: 'Apps móviles con el mismo modelo mental que React.' },
      { name: 'Expo', description: 'Flujo de desarrollo y build para React Native sin fricción.' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'Git', description: 'Control de versiones de todo lo anterior.' },
      { name: 'GitHub', description: 'Donde vive el código y su historial.' },
      { name: 'Docker', description: 'Empaquetar sitio, CRM y API para que corran igual en todos lados.' },
    ],
  },
]

const COMBOS = [
  { stack: 'React + TypeScript + Tailwind CSS', result: 'Stack principal de frontend.' },
  { stack: 'NestJS + Prisma + PostgreSQL', result: 'Backend y persistencia.' },
  { stack: 'React Native + Expo', result: 'El mismo criterio de UI, en móvil.' },
]

export function Stack() {
  const [active, setActive] = useState<StackItem | null>(null)

  return (
    <section className="section-y">
      <Reveal>
        <SectionLabel index={4} total={5}>
          Stack
        </SectionLabel>
      </Reveal>

      <div className="mt-8 flex flex-col gap-10">
        {STACK_GROUPS.map((group, gi) => (
          <Reveal key={group.label} delay={gi * 60}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-text-muted">
              {group.label}
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {group.items.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onMouseEnter={() => setActive(item)}
                  onFocus={() => setActive(item)}
                  onMouseLeave={() => setActive(null)}
                  onBlur={() => setActive(null)}
                  className="flex flex-col items-center gap-3 rounded-md border border-border bg-surface px-4 py-6 text-center text-text transition-colors duration-150 hover:border-accent focus-visible:border-accent"
                >
                  <TechIcon name={item.name} className="h-9 w-9" />
                  <span className="font-mono text-xs uppercase tracking-wide">{item.name}</span>
                </button>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 min-h-6">
        <p className="font-sans text-sm text-text-muted">
          {active ? active.description : ' '}
        </p>
      </div>

      <Reveal delay={150}>
        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-8">
          {COMBOS.map((combo) => (
            <p key={combo.stack} className="font-mono text-sm text-text-muted">
              <span className="text-text">{combo.stack}</span> → {combo.result}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
