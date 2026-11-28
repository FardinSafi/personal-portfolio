import { motion, useReducedMotion } from 'framer-motion'
import { FileDown, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { FloatingTools } from '../components/FloatingTools'
import { PageTransition } from '../components/PageTransition'
import { StationTile } from '../components/StationTile'
import { WorkshopChrome } from '../components/WorkshopChrome'
import { profile } from '../data/profile'
import { stations } from '../data/stations'

export function Home() {
  const reduce = useReducedMotion()

  return (
    <WorkshopChrome showBack={false}>
      <PageTransition>
        <section className="relative overflow-hidden" aria-label="Workbench home">
          <FloatingTools />

          <div className="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <motion.p
                className="tape-label mb-4"
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
              >
                Open shop · Recruiters welcome
              </motion.p>
              <motion.h1
                className="font-display text-5xl leading-[0.92] tracking-tight text-ink sm:text-6xl md:text-7xl"
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
              >
                {profile.name}
              </motion.h1>
              <motion.p
                className="mt-4 max-w-xl text-lg font-medium text-ink sm:text-xl"
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 }}
              >
                {profile.headline}
              </motion.p>
              <motion.p
                className="mt-3 max-w-lg font-mono text-sm text-ink-muted"
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.18 }}
              >
                {profile.tagline}
              </motion.p>

              <motion.div
                className="mt-7 flex flex-wrap gap-3"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 }}
              >
                <a
                  href={profile.cvPath}
                  download
                  className="inline-flex items-center gap-2 border-2 border-ink bg-safety px-4 py-2.5 font-mono text-sm font-bold uppercase tracking-wide text-ink shadow-[3px_3px_0_#1a1612] transition hover:-translate-y-0.5"
                >
                  <FileDown className="h-4 w-4" aria-hidden />
                  Download CV
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-4 py-2.5 font-mono text-sm font-semibold uppercase tracking-wide shadow-[3px_3px_0_#1a1612] transition hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" aria-hidden />
                  Email
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-ink bg-paper px-4 py-2.5 font-mono text-sm font-semibold uppercase tracking-wide shadow-[3px_3px_0_#1a1612] transition hover:-translate-y-0.5"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-ink bg-bench px-4 py-2.5 font-mono text-sm font-semibold uppercase tracking-wide text-paper shadow-[3px_3px_0_#1a1612] transition hover:-translate-y-0.5"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </motion.div>
            </div>

            <motion.div
              className="relative mx-auto w-full max-w-sm"
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              <div className="bench-surface relative border-2 border-ink p-3 shadow-[6px_6px_0_#1a1612]">
                <span className="tape-label absolute -left-2 -top-3 z-10">Portrait</span>
                <img
                  src={profile.headshotPath}
                  alt={`${profile.name} headshot`}
                  className="aspect-[4/5] w-full object-cover object-top"
                  width={480}
                  height={600}
                />
                <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-wider text-paper/70">
                  {profile.location} · Open to {profile.openTo[0]}
                </p>
              </div>
            </motion.div>
          </div>

          <div className="relative mt-14">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl text-ink sm:text-3xl">The workbench</h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Click a station — each opens its own room. No endless scroll wall.
                </p>
              </div>
              <span className="font-mono text-[0.65rem] uppercase tracking-wider text-copper">
                {stations.length} stations online
              </span>
            </div>

            <div className="bench-surface relative border-2 border-ink p-4 shadow-[6px_6px_0_#1a1612] sm:p-6">
              <div className="absolute inset-x-6 top-0 h-1 bg-safety/80" aria-hidden />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {stations.map((station, index) => (
                  <StationTile key={station.id} station={station} index={index} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </PageTransition>
    </WorkshopChrome>
  )
}
