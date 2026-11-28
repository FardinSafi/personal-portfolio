import { useMemo, useState } from 'react'
import { DetailDrawer } from '../components/DetailDrawer'
import { PageTransition } from '../components/PageTransition'
import { WorkshopChrome } from '../components/WorkshopChrome'
import {
  courseCategories,
  coursework,
  type CourseItem,
} from '../data/coursework'

type Filter = (typeof courseCategories)[number]

export function Coursework() {
  const [filter, setFilter] = useState<Filter>('All')
  const [active, setActive] = useState<CourseItem | null>(null)

  const list = useMemo(() => {
    if (filter === 'All') return coursework
    return coursework.filter((c) => c.category === filter)
  }, [filter])

  const inProgress = coursework.filter((c) => c.status === 'in_progress').length

  return (
    <WorkshopChrome
      title="Course Binder"
      subtitle="HKUST Computer Engineering coursework that shaped how I build — open a sheet for labs, projects, and focus areas. No grades, just the work."
    >
      <PageTransition>
        <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[0.65rem] uppercase tracking-wide text-ink-muted">
          <span>{coursework.length} courses logged</span>
          <span aria-hidden>·</span>
          <span className="text-copper">{inProgress} in progress this term</span>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {courseCategories.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`border-2 border-ink px-3 py-1.5 font-mono text-xs uppercase tracking-wide shadow-[2px_2px_0_#1a1612] ${
                filter === key ? 'bg-safety text-ink' : 'bg-paper text-ink-muted'
              }`}
            >
              {key}
            </button>
          ))}
        </div>

        <ul className="space-y-3">
          {list.map((course, i) => (
            <li key={course.id}>
              <button
                type="button"
                onClick={() => setActive(course)}
                className="group flex w-full flex-col gap-2 border-2 border-ink bg-paper p-4 text-left shadow-[3px_3px_0_#1a1612] transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1a1612] sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[0.65rem] uppercase tracking-wider text-copper">
                      {String(i + 1).padStart(2, '0')} · {course.code}
                    </span>
                    <span className="tape-label !text-[0.6rem]">
                      {course.status === 'in_progress' ? 'In progress' : course.term}
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-wide text-ink-muted">
                      {course.category}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg text-ink sm:text-xl">{course.title}</h2>
                  <p className="mt-2 max-w-3xl text-sm text-ink/80">{course.summary}</p>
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
          title={active?.title ?? ''}
          meta={
            active
              ? `${active.code} · ${active.term}${active.status === 'in_progress' ? ' · in progress' : ''}`
              : undefined
          }
        >
          {active && (
            <>
              <p>{active.summary}</p>
              <h3 className="mt-5 font-display text-base text-ink">What I did</h3>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {active.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 className="mt-5 font-display text-base text-ink">Focus topics</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {active.topics.map((t) => (
                  <span
                    key={t}
                    className="border border-ink/20 bg-paper-dark px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-wide"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {active.credits > 0 && (
                <p className="mt-5 font-mono text-xs uppercase tracking-wide text-ink-muted">
                  {active.credits} credits · HKUST School of Engineering
                </p>
              )}
            </>
          )}
        </DetailDrawer>
      </PageTransition>
    </WorkshopChrome>
  )
}
