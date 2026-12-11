import PageHeader from '@/components/PageHeader';
import { site } from '@/lib/site';
import { commanders } from '@/content/coop';

export const metadata = {
  title: 'New co-op commanders',
  description: 'Community-designed co-op commander concepts for StarCraft II, with original mechanics and kits.',
};

const accents = {
  amber: 'text-amber-300 border-amber-500/30 bg-amber-500/10',
  sky: 'text-sky-300 border-sky-500/30 bg-sky-500/10',
  violet: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
  emerald: 'text-emerald-300 border-emerald-500/30 bg-emerald-500/10',
};

export default function CoopPage() {
  return (
    <>
      <PageHeader eyebrow="Co-op commanders" title="New commanders for co-op missions">
        <p>
          Co-op has gone years without a new commander, and the community has mastered every one. These are original
          concepts from FixSC2 contributors. Each one is built around a mechanic that plays differently from the current
          roster.
        </p>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 lg:grid-cols-2">
          {commanders.map((c) => (
            <article key={c.slug} id={c.slug} className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/40 p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-xl font-semibold text-white">{c.name}</h2>
                  <p className="text-sm text-slate-400">{c.title}</p>
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs ${accents[c.accent]}`}>{c.faction}</span>
              </div>
              <p className="mt-5 text-slate-300">{c.pitch}</p>

              <div className="mt-6 rounded-lg border border-slate-800 bg-slate-950 p-5">
                <p className="eyebrow">Commander mechanic · {c.mechanic.name}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{c.mechanic.text}</p>
              </div>

              <dl className="mt-6 grid gap-5 text-sm sm:grid-cols-2">
                <div>
                  <dt className="font-medium text-white">Signature units</dt>
                  <dd className="mt-2">
                    <ul className="space-y-1.5 text-slate-400">
                      {c.units.map((u) => (
                        <li key={u}>{u}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className="font-medium text-white">Top-bar abilities</dt>
                  <dd className="mt-2">
                    <ul className="space-y-1.5 text-slate-400">
                      {c.topBar.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>

              <p className="mt-auto pt-6 text-sm text-slate-500">
                <span className="text-slate-400">Playstyle: </span>
                {c.playstyle}
              </p>
            </article>
          ))}
        </div>

        <section id="propose" className="mt-20 scroll-mt-24 rounded-xl border border-slate-800 p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-white">Propose a commander</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
            Concepts are stored as data in the site repository and reviewed like code. Add an entry to{' '}
            <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-slate-200">src/content/coop.js</code>{' '}
            with a name, faction, commander mechanic, signature units and top-bar abilities, then open a pull request. To
            prototype the mechanic in a playable RTS, build it in Starfall Command.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${site.repoUrl}/blob/main/src/content/coop.js`}
              className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-slate-200"
            >
              Edit the concept list
            </a>
            <a
              href={site.starfall.githubUrl}
              className="rounded-md border border-slate-700 px-5 py-2.5 text-sm font-medium text-white hover:border-slate-500"
            >
              Prototype in Starfall Command
            </a>
          </div>
          <p className="mt-8 text-xs text-slate-500">
            These are fan concepts and are not affiliated with or endorsed by Blizzard Entertainment.
          </p>
        </section>
      </div>
    </>
  );
}
