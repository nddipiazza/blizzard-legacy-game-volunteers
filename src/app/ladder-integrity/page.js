import PageHeader from '@/components/PageHeader';
import { site } from '@/lib/site';
import {
  lastReviewed,
  summary,
  exploits,
  history,
  playerSteps,
  proposals,
  featuredVideo,
} from '@/content/ladder-integrity';

export const metadata = {
  title: 'Ladder integrity report',
  description:
    'A sourced record of the exploits affecting the StarCraft II ranked ladder in 2026, including replay hijacking and drop hacks, with proposed fixes.',
};

const severityStyle = {
  Critical: 'border-red-500/40 bg-red-500/10 text-red-300',
  High: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
};

export default function LadderIntegrityPage() {
  return (
    <>
      <PageHeader eyebrow={`Ladder integrity report · Last reviewed ${lastReviewed}`} title="The state of the StarCraft II ladder">
        <p>
          A sourced record of the exploits players are reporting on ranked 1v1, what Blizzard has said, what players can
          do today, and the fixes we are proposing.
        </p>
      </PageHeader>

      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-16 lg:grid-cols-[220px_1fr]">
        <nav className="hidden lg:block" aria-label="On this page">
          <ul className="sticky top-24 space-y-3 text-sm text-slate-400">
            <li><a className="hover:text-white" href="#summary">Summary</a></li>
            <li><a className="hover:text-white" href="#exploits">Active exploits</a></li>
            <li><a className="hover:text-white" href="#blizzard">Blizzard’s response</a></li>
            <li><a className="hover:text-white" href="#what-players-can-do">What players can do</a></li>
            <li><a className="hover:text-white" href="#proposed-fixes">Proposed fixes</a></li>
            <li><a className="hover:text-white" href="#history">Earlier incidents</a></li>
          </ul>
        </nav>

        <article className="min-w-0">
          <section id="summary" className="scroll-mt-24">
            <h2 className="text-2xl font-semibold text-white">Summary</h2>
            <div className="prose-doc">
              {summary.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <div className="mt-8 aspect-video overflow-hidden rounded-xl border border-slate-800">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${featuredVideo.id}`}
                title={featuredVideo.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">{featuredVideo.title}</p>
          </section>

          <section id="exploits" className="mt-20 scroll-mt-24">
            <h2 className="text-2xl font-semibold text-white">Active exploits</h2>
            <p className="mt-3 text-slate-400">
              “Player reported” means the behavior is described in public reports with evidence such as clips or
              replays, but Blizzard has not confirmed the mechanism.
            </p>
            <div className="mt-8 space-y-6">
              {exploits.map((e) => (
                <div key={e.id} id={e.id} className="scroll-mt-24 rounded-xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-semibold text-white">{e.name}</h3>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs ${severityStyle[e.severity]}`}>{e.severity}</span>
                    <span className="rounded-full border border-slate-700 px-2.5 py-0.5 text-xs text-slate-400">{e.status}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">First reported: {e.since}</p>
                  <p className="mt-4 leading-relaxed text-slate-300">{e.description}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    <span className="font-medium text-slate-300">Impact: </span>
                    {e.impact}
                  </p>
                  <ul className="mt-5 space-y-1 border-t border-slate-800 pt-4 text-sm">
                    {e.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} className="text-sky-300 hover:text-sky-200" rel="noopener noreferrer">
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="blizzard" className="mt-20 scroll-mt-24">
            <h2 className="text-2xl font-semibold text-white">Blizzard’s response</h2>
            <div className="prose-doc">
              <p>
                On November 5, 2026, a Blizzard community manager posted{' '}
                <a href={site.blizzard.forumHacksThread} rel="noopener noreferrer">“Quick Update – Recent Hacks”</a> on the
                official StarCraft II forums. The post says the team is investigating each reported instance and working on
                potential fixes, has no specific updates yet, and will share next steps when it has them. It asks players to
                keep reporting through the in-game system.
              </p>
              <p>
                Players in the same threads say offenders return on new accounts after bans, and that a hotfix alone will not
                stop drop hacks. No patch notes have addressed these exploits as of {lastReviewed}.
              </p>
            </div>
          </section>

          <section id="what-players-can-do" className="mt-20 scroll-mt-24">
            <h2 className="text-2xl font-semibold text-white">What players can do</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {playerSteps.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-slate-800 p-6">
                  <span className="font-mono text-xs text-sky-300">0{i + 1}</span>
                  <h3 className="mt-2 font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section id="proposed-fixes" className="mt-20 scroll-mt-24">
            <h2 className="text-2xl font-semibold text-white">Proposed fixes</h2>
            <p className="mt-3 text-slate-400">
              Our engineering proposals, written for review by Blizzard. They are hypotheses until the root causes are
              confirmed. Volunteers can help by prototyping these ideas in{' '}
              <a href={site.starfall.githubUrl} className="text-sky-300 hover:text-sky-200">Starfall Command</a>, where
              the same problems (replay systems, disconnect handling, result reporting) exist.
            </p>
            <div className="mt-8 divide-y divide-slate-800 rounded-xl border border-slate-800">
              {proposals.map((p) => (
                <div key={p.title} className="p-6">
                  <h3 className="font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="history" className="mt-20 scroll-mt-24">
            <h2 className="text-2xl font-semibold text-white">Earlier incidents</h2>
            <ul className="mt-6 space-y-4">
              {history.map((h) => (
                <li key={h.title} className="flex gap-6 border-l border-slate-800 pl-6">
                  <span className="w-24 shrink-0 font-mono text-xs text-slate-500">{h.date}</span>
                  <div>
                    <a href={h.url} className="font-medium text-white hover:text-sky-200" rel="noopener noreferrer">
                      {h.title}
                    </a>
                    <p className="mt-1 text-sm text-slate-400">{h.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <p className="mt-20 border-t border-slate-800 pt-6 text-sm text-slate-500">
            Found a new exploit or a correction?{' '}
            <a href={site.issuesUrl} className="text-sky-300 hover:text-sky-200">Open an issue</a> with a link to a public
            clip, replay or forum post.
          </p>
        </article>
      </div>
    </>
  );
}
