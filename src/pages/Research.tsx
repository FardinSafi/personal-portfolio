import { motion, useReducedMotion } from 'framer-motion'
import { FlaskConical } from 'lucide-react'
import { PageTransition } from '../components/PageTransition'
import { WorkshopChrome } from '../components/WorkshopChrome'
import { research } from '../data/research'

export function Research() {
  const reduce = useReducedMotion()

  return (
    <WorkshopChrome
      title="Blueprint Desk"
      subtitle="Research that turns medical education theory into working AI modules."
    >
      <PageTransition>
        <article className="paper-panel relative max-w-3xl p-6 sm:p-8">
          <motion.div
            className="absolute -right-2 -top-3 text-copper"
            animate={reduce ? undefined : { rotate: [0, -10, 8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FlaskConical size={40} strokeWidth={1.75} aria-hidden />
          </motion.div>

          <p className="tape-label">{research.role}</p>
          <h2 className="mt-4 font-display text-2xl text-ink sm:text-3xl">{research.title}</h2>
          <p className="mt-1 font-mono text-sm text-ink-muted">{research.org}</p>
          <p className="mt-5 text-base leading-relaxed text-ink">{research.summary}</p>

          <h3 className="mt-8 font-display text-lg">Focus areas</h3>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {research.focus.map((item) => (
              <li
                key={item}
                className="border-2 border-ink/15 bg-paper-dark/60 px-3 py-2 font-mono text-xs uppercase tracking-wide text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </article>
      </PageTransition>
    </WorkshopChrome>
  )
}
