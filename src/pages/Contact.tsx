import { motion, useReducedMotion } from 'framer-motion'
import { FileDown, Mail, MapPin, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons'
import { PageTransition } from '../components/PageTransition'
import { WorkshopChrome } from '../components/WorkshopChrome'
import { profile } from '../data/profile'

export function Contact() {
  const reduce = useReducedMotion()

  return (
    <WorkshopChrome
      title="Call Bell"
      subtitle="Ring once — I’m open to AI engineering, ML systems, and product roles."
    >
      <PageTransition>
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="paper-panel p-6 sm:p-8">
            <motion.div
              animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-6 inline-flex h-16 w-16 items-center justify-center border-2 border-ink bg-safety shadow-[3px_3px_0_#1a1612]"
              aria-hidden
            >
              <span className="font-display text-2xl">!</span>
            </motion.div>
            <h2 className="font-display text-2xl">Let’s build something real</h2>
            <p className="mt-3 text-ink-muted">
              Prefer email for opportunities. LinkedIn for networking. GitHub for the code.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-copper" aria-hidden />
                <a className="underline decoration-safety decoration-2 underline-offset-2" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-copper" aria-hidden />
                <span>{profile.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-copper" aria-hidden />
                <span>{profile.location}</span>
              </li>
            </ul>

            <p className="mt-6 font-mono text-xs uppercase tracking-wide text-ink-muted">
              Open to · {profile.openTo.join(' · ')}
            </p>
          </section>

          <section className="flex flex-col gap-3">
            <a
              href={profile.cvPath}
              download
              className="inline-flex items-center justify-between border-2 border-ink bg-safety px-5 py-4 font-mono text-sm font-bold uppercase tracking-wide shadow-[4px_4px_0_#1a1612] transition hover:-translate-y-0.5"
            >
              Download CV
              <FileDown className="h-5 w-5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center justify-between border-2 border-ink bg-paper px-5 py-4 font-mono text-sm font-semibold uppercase tracking-wide shadow-[4px_4px_0_#1a1612] transition hover:-translate-y-0.5"
            >
              Send email
              <Mail className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between border-2 border-ink bg-paper px-5 py-4 font-mono text-sm font-semibold uppercase tracking-wide shadow-[4px_4px_0_#1a1612] transition hover:-translate-y-0.5"
            >
              LinkedIn
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between border-2 border-ink bg-bench px-5 py-4 font-mono text-sm font-semibold uppercase tracking-wide text-paper shadow-[4px_4px_0_#1a1612] transition hover:-translate-y-0.5"
            >
              GitHub
              <GithubIcon className="h-5 w-5" />
            </a>
          </section>
        </div>
      </PageTransition>
    </WorkshopChrome>
  )
}
