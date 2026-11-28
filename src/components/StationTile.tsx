import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import type { Station } from '../data/stations'
import { IdleIcon } from './IdleIcon'

type StationTileProps = {
  station: Station
  index: number
}

export function StationTile({ station, index }: StationTileProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 + index * 0.07, duration: 0.45 }}
    >
      <Link
        to={station.path}
        className="group relative flex flex-col items-start gap-3 border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_#1a1612] transition hover:-translate-y-1 hover:shadow-[6px_6px_0_#1a1612] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-safety"
      >
        <span className="tape-label">{station.label}</span>
        <div className="flex w-full items-center justify-between gap-3">
          <div>
            <p className="font-display text-lg text-ink">{station.hint}</p>
            <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-wider text-ink-muted">
              Open station →
            </p>
          </div>
          <span className="flex h-14 w-14 items-center justify-center border-2 border-ink bg-bench text-safety transition group-hover:bg-bench-light">
            <IdleIcon icon={station.icon} size={26} className="text-safety" />
          </span>
        </div>
        <span
          className="pointer-events-none absolute -right-1 -top-1 h-3 w-3 rounded-full bg-copper ring-2 ring-ink"
          aria-hidden
        />
      </Link>
    </motion.div>
  )
}
