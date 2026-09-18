import { Reveal } from '@/components/Reveal'
import { SectionLabel } from '@/components/SectionLabel'
import { useMagnetic } from '@/hooks/useMagnetic'
import { SITE } from '@/data/site'

export function Contacto() {
  const linkRef = useMagnetic<HTMLAnchorElement>(0.25)
  const links = [
    SITE.github && { label: 'GitHub ↗', href: SITE.github },
    SITE.linkedin && { label: 'LinkedIn ↗', href: SITE.linkedin },
    SITE.cv && { label: 'CV ↓', href: SITE.cv },
  ].filter((link): link is { label: string; href: string } => Boolean(link))

  return (
    <section className="section-y flex min-h-[70vh] flex-col justify-between gap-16 pb-16">
      <div>
        <Reveal>
          <SectionLabel index={5} total={5}>
            Contacto
          </SectionLabel>
        </Reveal>

        <div className="mt-6 grid gap-8 sm:grid-cols-[1fr_380px] sm:gap-12">
          <div>
            <Reveal delay={100}>
              <h2 className="max-w-xl font-display text-[clamp(2.25rem,4vw+1rem,4rem)] leading-[1.05] text-text">
                ¿Construimos algo?
              </h2>
            </Reveal>

            <div className="sm:hidden">
              <PersonalPhoto />
            </div>

            <Reveal delay={180}>
              <p className="prose-edit mt-6 font-sans text-lg text-text-muted">
                Si tienes un proyecto, una oportunidad laboral o simplemente quieres platicar
                sobre desarrollo web, puedes escribirme.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-6">
                <p className="font-sans text-base text-text">
                  Frontend Developer con experiencia construyendo interfaces, sistemas
                  administrativos y productos web completos.
                </p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-text-muted">
                  Frontend Developer — {SITE.location}
                </p>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <a
                ref={linkRef}
                href={`mailto:${SITE.email}`}
                className="mt-8 inline-block break-all font-display text-3xl text-text underline decoration-border decoration-2 underline-offset-8 transition-[color,text-shadow] duration-200 hover:text-accent hover:decoration-accent hover:[text-shadow:0_0_24px_var(--color-accent-strong)] sm:text-4xl"
              >
                {SITE.email}
              </a>
            </Reveal>

            {links.length > 0 && (
              <Reveal delay={380}>
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  {links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group relative font-mono text-sm text-text-muted transition-colors duration-150 hover:text-accent"
                    >
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-[width] duration-200 ease-out group-hover:w-full" />
                    </a>
                  ))}
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delay={200} className="hidden sm:mt-10 sm:block">
            <PersonalPhoto />
          </Reveal>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-6">
        <span className="font-display text-sm text-text-muted">{SITE.name}</span>
        <span className="font-mono text-xs text-text-muted">© {new Date().getFullYear()}</span>
      </div>
    </section>
  )
}

function PersonalPhoto() {
  return (
    <img
      src="/images/personal.jpeg"
      alt={SITE.name}
      className="mt-6 h-72 w-full rounded-md border border-border object-cover transition-transform duration-300 ease-out hover:scale-[1.02] sm:mt-0 sm:h-112 sm:w-full"
    />
  )
}
