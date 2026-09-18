import { FlowDiagram } from '@/components/FlowDiagram'
import { Reveal } from '@/components/Reveal'
import { SectionLabel } from '@/components/SectionLabel'

const PROCESS_STEPS = ['Entender', 'Diseñar', 'Construir', 'Conectar', 'Probar', 'Mejorar']

const LOVE_ITEMS = [
  {
    title: 'Diseño',
    body: 'Cuido cada detalle de una interfaz antes de tocar código: jerarquía, espaciado, qué necesita el usuario en ese momento. Un sistema puede funcionar perfecto y aun así sentirse mal si nadie pensó en cómo se usa.',
  },
  {
    title: 'Desarrollo',
    body: 'Aquí es donde el diseño se vuelve real. Construyo el frontend, el backend y la base de datos como una sola pieza, no como capas separadas que alguien más tiene que conectar después.',
  },
  {
    title: 'Impacto',
    body: 'Un negocio con un sitio y un sistema reales se ve distinto al que no los tiene —más serio, más fácil de encontrar, más fácil de confiar. No es solo código: para una inmobiliaria o una rentadora, es la primera impresión que un cliente se lleva.',
  },
]

const SYSTEM_NODES = [
  { label: 'Usuario' },
  { label: 'Frontend', highlighted: true },
  { label: 'API' },
  { label: 'Base de datos' },
  { label: 'Panel administrativo' },
]

export function ComoPienso() {
  return (
    <section className="section-y">
      <Reveal>
        <SectionLabel index={3} total={5}>
          Cómo pienso
        </SectionLabel>
      </Reveal>

      <Reveal delay={100}>
        <div className="prose-edit mt-8 flex flex-col gap-6 font-sans text-lg text-text">
          <p>
            En los proyectos en los que he trabajado me encargué del ciclo completo: el
            sitio que ve el cliente final, el panel desde donde el negocio administra su
            información, y la API que conecta ambos.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0}>
        <h3 className="mt-14 font-mono text-xs uppercase tracking-widest text-text-muted">
          Lo que me encanta
        </h3>
      </Reveal>
      <div className="mt-4 grid gap-10 sm:grid-cols-3">
        {LOVE_ITEMS.map((item, i) => (
          <Reveal key={item.title} delay={i * 80}>
            <div className="border-t border-border pt-4">
              <span className="font-mono text-xs text-text-muted">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h4 className="mt-2 font-display text-2xl text-text">{item.title}</h4>
              <p className="mt-3 font-sans text-sm leading-relaxed text-text-muted">
                {item.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-14">
        <ol className="flex flex-col">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step}>
              <Reveal delay={i * 90}>
                <div className="flex items-baseline gap-4 border-l-2 border-border py-2 pl-6">
                  <span className="font-mono text-xs text-text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-3xl text-text sm:text-4xl">{step}</span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      <Reveal delay={100}>
        <div className="prose-edit mt-14 font-sans text-lg text-text">
          <p>
            Eso cambia cómo pienso una interfaz. No diseño una pantalla aislada — pienso en
            quién carga esa información del otro lado, qué pasa cuando algo falla, y cómo se
            refleja el cambio sin que nadie tenga que intervenir a mano.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0}>
        <div className="mt-10">
          <FlowDiagram nodes={SYSTEM_NODES} />
        </div>
      </Reveal>

      <Reveal delay={0}>
        <p className="prose-edit mt-14 font-display text-2xl italic leading-snug text-text-muted">
          Prefiero un sistema que funcione solo a una pantalla bonita que dependa de que
          alguien la actualice a mano.
        </p>
      </Reveal>
    </section>
  )
}
