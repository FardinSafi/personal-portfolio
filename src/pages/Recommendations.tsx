import { useState } from 'react'
import { DetailDrawer } from '../components/DetailDrawer'
import { PageTransition } from '../components/PageTransition'
import { WorkshopChrome } from '../components/WorkshopChrome'
import { recommendations, type Recommendation } from '../data/recommendations'

export function Recommendations() {
  const [active, setActive] = useState<Recommendation | null>(null)

  return (
    <WorkshopChrome
      title="Corkboard"
      subtitle="Pinned letters from teams I’ve shipped with. Click to enlarge."
    >
      <PageTransition>
        <div className="grid gap-5 sm:grid-cols-3">
          {recommendations.map((rec) => (
            <button
              key={rec.id}
              type="button"
              onClick={() => setActive(rec)}
              className="group border-2 border-ink bg-bench p-3 text-left shadow-[4px_4px_0_#1a1612] transition hover:-translate-y-1"
            >
              <img
                src={rec.image}
                alt={`${rec.org} recommendation letter`}
                className="h-56 w-full object-cover object-top ring-2 ring-paper/20 transition group-hover:brightness-110 sm:h-64"
                loading="lazy"
              />
              <p className="mt-3 text-center font-mono text-xs uppercase tracking-wide text-safety">
                {rec.org}
              </p>
            </button>
          ))}
        </div>

        <DetailDrawer
          open={!!active}
          onClose={() => setActive(null)}
          title={active?.org ?? ''}
          meta="Recommendation letter"
        >
          {active && (
            <a href={active.image} target="_blank" rel="noreferrer" className="block">
              <img
                src={active.image}
                alt={`${active.org} recommendation letter full size`}
                className="w-full border-2 border-ink"
              />
              <p className="mt-3 font-mono text-xs uppercase text-ink-muted">
                Open original in new tab →
              </p>
            </a>
          )}
        </DetailDrawer>
      </PageTransition>
    </WorkshopChrome>
  )
}
