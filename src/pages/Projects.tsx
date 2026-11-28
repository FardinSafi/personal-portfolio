import { useMemo, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { GithubIcon } from '../components/BrandIcons'
import { DetailDrawer } from '../components/DetailDrawer'
import { PageTransition } from '../components/PageTransition'
import { WorkshopChrome } from '../components/WorkshopChrome'
import {
  personalProjects,
  professionalProjects,
  type ProjectItem,
} from '../data/projects'

type Filter = 'all' | 'professional' | 'personal'

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all')
  const [active, setActive] = useState<ProjectItem | null>(null)

  const list = useMemo(() => {
    if (filter === 'professional') return professionalProjects
    if (filter === 'personal') return personalProjects
    return [...professionalProjects, ...personalProjects]
  }, [filter])

  return (
    <WorkshopChrome
      title="Project Crates"
      subtitle="Built for hospitals, hackathons, and late-night curiosity. Open a crate for the full story."
    >
      <PageTransition>
        <div className="mb-6 flex flex-wrap gap-2">
          {(
            [
              ['all', 'All crates'],
              ['professional', 'Professional'],
              ['personal', 'Personal'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`border-2 border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-wide shadow-[2px_2px_0_#1a1612] ${
                filter === key ? 'bg-safety text-ink' : 'bg-paper text-ink-muted'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {list.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setActive(project)}
              className="group flex flex-col border-2 border-ink bg-paper p-4 text-left shadow-[3px_3px_0_#1a1612] transition hover:-translate-y-1 hover:shadow-[5px_5px_0_#1a1612]"
            >
              <span className="tape-label w-fit">
                {project.kind === 'professional' ? 'Pro' : 'Personal'}
              </span>
              <h2 className="mt-3 font-display text-lg text-ink">{project.title}</h2>
              <p className="mt-2 flex-1 text-sm text-ink-muted">{project.description}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="border border-ink/15 bg-paper-dark px-1.5 py-0.5 font-mono text-[0.6rem] uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <span className="mt-4 font-mono text-[0.65rem] font-bold uppercase tracking-wide text-copper group-hover:text-ink">
                Unpack crate →
              </span>
            </button>
          ))}
        </div>

        <DetailDrawer
          open={!!active}
          onClose={() => setActive(null)}
          title={active?.title ?? ''}
          meta={active ? `${active.kind} project` : undefined}
        >
          {active && (
            <>
              <p>{active.description}</p>
              {active.motivation && (
                <>
                  <h3 className="mt-5 font-display text-base">Why I built it</h3>
                  <p className="mt-2">{active.motivation}</p>
                </>
              )}
              <h3 className="mt-5 font-display text-base">Tools</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {active.tech.map((t) => (
                  <span
                    key={t}
                    className="border border-ink/20 bg-paper-dark px-2 py-0.5 font-mono text-[0.65rem] uppercase"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {active.github && (
                  <a
                    href={active.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-ink bg-bench px-3 py-2 font-mono text-xs font-semibold uppercase text-paper shadow-[2px_2px_0_#1a1612]"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Repo
                  </a>
                )}
                {active.demo && active.demo !== '#' && (
                  <a
                    href={active.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-ink bg-safety px-3 py-2 font-mono text-xs font-semibold uppercase text-ink shadow-[2px_2px_0_#1a1612]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live demo
                  </a>
                )}
              </div>
            </>
          )}
        </DetailDrawer>
      </PageTransition>
    </WorkshopChrome>
  )
}
