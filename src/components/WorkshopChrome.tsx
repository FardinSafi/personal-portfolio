import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, FileDown, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { stations } from '../data/stations'
import { GithubIcon, LinkedinIcon } from './BrandIcons'

type WorkshopChromeProps = {
  children: React.ReactNode
  title?: string
  subtitle?: string
  showBack?: boolean
}

export function WorkshopChrome({
  children,
  title,
  subtitle,
  showBack = true,
}: WorkshopChromeProps) {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="relative min-h-screen">
      <header className="sticky top-0 z-40 border-b-2 border-ink/20 bg-paper/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {!isHome && showBack && (
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 border-2 border-ink bg-safety px-2.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wide text-ink shadow-[2px_2px_0_#1a1612] transition hover:-translate-y-0.5"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                Bench
              </Link>
            )}
            <Link to="/" className="min-w-0 truncate font-display text-lg tracking-tight text-ink sm:text-xl">
              {profile.brand}
              <span className="ml-2 font-sans text-sm font-medium text-ink-muted">Workshop</span>
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={profile.cvPath}
              className="hidden items-center gap-1.5 border-2 border-ink bg-copper px-3 py-1.5 font-mono text-xs font-semibold uppercase text-paper shadow-[2px_2px_0_#1a1612] transition hover:-translate-y-0.5 sm:inline-flex"
              download
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden />
              CV
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex border-2 border-ink bg-paper p-1.5 shadow-[2px_2px_0_#1a1612] transition hover:-translate-y-0.5"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex border-2 border-ink bg-paper p-1.5 shadow-[2px_2px_0_#1a1612] transition hover:-translate-y-0.5"
              aria-label="LinkedIn"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex border-2 border-ink bg-paper p-1.5 shadow-[2px_2px_0_#1a1612] transition hover:-translate-y-0.5"
              aria-label="GitHub"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>

        {!isHome && (
          <nav
            className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6"
            aria-label="Workshop stations"
          >
            {stations.map((s) => {
              const active = location.pathname === s.path
              return (
                <Link
                  key={s.id}
                  to={s.path}
                  className={`shrink-0 border-2 border-ink px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide shadow-[2px_2px_0_#1a1612] transition ${
                    active ? 'bg-safety text-ink' : 'bg-paper text-ink-muted hover:bg-paper-dark'
                  }`}
                >
                  {s.label}
                </Link>
              )
            })}
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        {(title || subtitle) && (
          <div className="mb-8 max-w-3xl">
            {title && (
              <h1 className="font-display text-3xl leading-none tracking-tight text-ink sm:text-4xl md:text-5xl">
                {title}
              </h1>
            )}
            {subtitle && <p className="mt-3 text-base text-ink-muted sm:text-lg">{subtitle}</p>}
          </div>
        )}
        {children}
      </main>

      <footer className="border-t-2 border-ink/15 py-6 text-center font-mono text-xs text-ink-muted">
        © {new Date().getFullYear()} {profile.name} · Built at the workbench
      </footer>
    </div>
  )
}
