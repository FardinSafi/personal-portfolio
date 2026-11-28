import { useState } from 'react'
import { DetailDrawer } from '../components/DetailDrawer'
import { PageTransition } from '../components/PageTransition'
import { WorkshopChrome } from '../components/WorkshopChrome'
import { experience, type ExperienceItem } from '../data/experience'

export function Experience() {
  const [active, setActive] = useState<ExperienceItem | null>(null)

  return (
    <WorkshopChrome
      title="Tool Rack"
      subtitle="Roles I’ve held. Click any job to pull the full blueprint — impact, stack, and details."
    >
      <PageTransition>
        <ul className="space-y-3">
          {experience.map((item, i) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setActive(item)}
                className="group flex w-full flex-col gap-2 border-2 border-ink bg-paper p-4 text-left shadow-[3px_3px_0_#1a1612] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1a1612] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[0.65rem] uppercase tracking-wider text-copper">
                    {String(i + 1).padStart(2, '0')} · {item.period}
                  </p>
                  <h2 className="mt-1 font-display text-lg text-ink sm:text-xl">{item.role}</h2>
                  <p className="text-sm text-ink-muted">{item.company}</p>
                  <p className="mt-2 max-w-2xl text-sm text-ink/80">{item.summary}</p>
                </div>
                <span className="shrink-0 self-start border-2 border-ink bg-safety px-3 py-1.5 font-mono text-[0.65rem] font-bold uppercase tracking-wide text-ink transition group-hover:bg-brass sm:self-center">
                  Open →
                </span>
              </button>
            </li>
          ))}
        </ul>

        <DetailDrawer
          open={!!active}
          onClose={() => setActive(null)}
          title={active?.role ?? ''}
          meta={active ? `${active.company} · ${active.period}` : undefined}
        >
          {active && (
            <>
              <p>{active.summary}</p>
              <h3 className="mt-5 font-display text-base text-ink">Key contributions</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {active.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <h3 className="mt-5 font-display text-base text-ink">Stack</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {active.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-ink/20 bg-paper-dark px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wide"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </>
          )}
        </DetailDrawer>
      </PageTransition>
    </WorkshopChrome>
  )
}
