import { PageTransition } from '../components/PageTransition'
import { WorkshopChrome } from '../components/WorkshopChrome'
import { profile } from '../data/profile'
import { coreSkills, toolTags } from '../data/skills'

export function About() {
  return (
    <WorkshopChrome
      title="Name Badge"
      subtitle="Who’s at the bench, what they study, and which tools live on the rack."
    >
      <PageTransition>
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <section className="paper-panel p-6">
            <p className="tape-label">Story</p>
            <p className="mt-4 leading-relaxed text-ink">{profile.about}</p>
            <p className="mt-4 text-sm text-ink-muted">{profile.summary}</p>

            <h2 className="mt-8 font-display text-xl">Languages</h2>
            <ul className="mt-3 space-y-2">
              {profile.languages.map((lang) => (
                <li key={lang.level} className="flex flex-wrap gap-2 text-sm">
                  <span className="font-mono text-xs uppercase tracking-wide text-copper">
                    {lang.level}
                  </span>
                  <span>{lang.items}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bench-surface border-2 border-ink p-6 text-paper shadow-[4px_4px_0_#1a1612]">
            <p className="tape-label">Education</p>
            <h2 className="mt-4 font-display text-xl text-safety">{profile.education.degree}</h2>
            <p className="mt-2 text-sm text-paper/80">{profile.education.school}</p>
            <p className="mt-1 font-mono text-xs text-paper/60">{profile.education.graduation}</p>
            <ul className="mt-5 space-y-2 text-sm">
              {profile.education.highlights.map((h) => (
                <li key={h} className="border-l-2 border-safety pl-3">
                  {h}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-8">
          <h2 className="font-display text-2xl text-ink">Skill rack</h2>
          <p className="mt-1 text-sm text-ink-muted">Levels as labels — no fake progress bars.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {coreSkills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center justify-between border-2 border-ink bg-paper px-4 py-3 shadow-[2px_2px_0_#1a1612]"
              >
                <span className="font-medium">{skill.name}</span>
                <span className="font-mono text-[0.65rem] uppercase tracking-wide text-copper">
                  {skill.level}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {toolTags.map((tag) => (
              <span
                key={tag}
                className="border-2 border-ink/20 bg-paper px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>
      </PageTransition>
    </WorkshopChrome>
  )
}
