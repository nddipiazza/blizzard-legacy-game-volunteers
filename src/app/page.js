import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon, ShieldExclamationIcon, SparklesIcon, CodeBracketIcon } from '@heroicons/react/24/outline';
import { site } from '@/lib/site';
import { lastReviewed, exploits } from '@/content/ladder-integrity';
import { commanders } from '@/content/coop';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden border-b border-slate-800">
        <Image
          src="/sc2.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover opacity-25"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950" />
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-24 sm:pt-32">
          <Link
            href="/ladder-integrity"
            className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs text-red-200 hover:border-red-400/60"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
            Ladder integrity report updated {lastReviewed}
            <ArrowRightIcon className="h-3 w-3" />
          </Link>
          <h1 className="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            StarCraft II deserves a fair ladder and new co-op content.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            FixSC2 is a group of volunteer engineers. We document the exploits breaking ranked play, propose
            concrete fixes, and design new co-op commanders. We have shipped our own RTS to show we can do the work.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/ladder-integrity"
              className="rounded-md bg-white px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-slate-200"
            >
              Read the ladder report
            </Link>
            <a
              href={site.starfall.githubUrl}
              className="rounded-md border border-slate-700 px-5 py-2.5 text-sm font-medium text-white hover:border-slate-500"
            >
              Contribute on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Two problems */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="eyebrow">What we are working on</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-white">
          Two things are pushing players away from the game.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Link
            href="/ladder-integrity"
            className="group rounded-xl border border-slate-800 bg-slate-900/50 p-8 transition-colors hover:border-slate-600"
          >
            <ShieldExclamationIcon className="h-6 w-6 text-red-400" />
            <h3 className="mt-6 text-xl font-semibold text-white">The ladder is being hijacked</h3>
            <p className="mt-3 leading-relaxed text-slate-400">
              Cheaters are using the replay system to take over live ranked games, dropping opponents from matches,
              and targeting streamers. We track every public report and propose fixes.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-300">
              {exploits.map((e) => (
                <li key={e.id} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-slate-500" />
                  {e.name}
                </li>
              ))}
            </ul>
            <span className="mt-8 inline-flex items-center gap-1 text-sm text-sky-300 group-hover:gap-2 transition-all">
              Full report <ArrowRightIcon className="h-4 w-4" />
            </span>
          </Link>
          <Link
            href="/coop"
            className="group rounded-xl border border-slate-800 bg-slate-900/50 p-8 transition-colors hover:border-slate-600"
          >
            <SparklesIcon className="h-6 w-6 text-violet-400" />
            <h3 className="mt-6 text-xl font-semibold text-white">Co-op has had no new commanders in years</h3>
            <p className="mt-3 leading-relaxed text-slate-400">
              Co-op players have mastered every commander. We are designing new ones, with mechanics and kits that
              play differently from anything in the current roster.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-300">
              {commanders.map((c) => (
                <li key={c.slug} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-slate-500" />
                  {c.name} <span className="text-slate-500">· {c.faction}</span>
                </li>
              ))}
            </ul>
            <span className="mt-8 inline-flex items-center gap-1 text-sm text-sky-300 group-hover:gap-2 transition-all">
              See the concepts <ArrowRightIcon className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </section>

      {/* Starfall Command proof */}
      <section className="border-y border-slate-800 bg-slate-900/40">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-5 md:items-center">
          <div className="md:col-span-3">
            <p className="eyebrow">Proof of work</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">We built an RTS: Starfall Command</h2>
            <p className="mt-5 leading-relaxed text-slate-400">
              Proposals are cheap. Starfall Command is an original, deterministic 2.5D real-time
              strategy game built in Godot 4 by the FixSC2 team. It shows we can build and maintain the kind of
              systems StarCraft II needs fixed.
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">
              Development happens in the open, in the{' '}
              <code className="font-mono text-sm text-slate-300">games/robos-rts</code> directory of the robos
              repository, which also demonstrates KGraph-driven context engineering and AI-assisted game development. If you want to help improve StarCraft II, the best place to start is a
              pull request to Starfall Command.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={site.starfall.playUrl}
                className="rounded-md bg-sky-500 px-5 py-2.5 text-sm font-medium text-slate-950 hover:bg-sky-400"
              >
                Play Starfall Command
              </a>
              <a
                href={site.starfall.githubUrl}
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 px-5 py-2.5 text-sm font-medium text-white hover:border-slate-500"
              >
                <CodeBracketIcon className="h-4 w-4" />
                Source on GitHub
              </a>
            </div>
          </div>
          <div className="md:col-span-2">
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800">
              {[
                ['Engine', 'Godot 4'],
                ['Simulation', 'Deterministic, 2.5D'],
                ['Source', 'Open source'],
                ['Repository', 'nddipiazza/robos'],
              ].map(([k, v]) => (
                <div key={k} className="bg-slate-950 p-5">
                  <dt className="text-xs text-slate-500">{k}</dt>
                  <dd className="mt-1 text-sm font-medium text-white">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* How to help */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <p className="eyebrow">How to help</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Pick the way that fits you.</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 md:grid-cols-3">
          {[
            {
              title: 'Engineers',
              text: 'Contribute to Starfall Command, or pick up an engineering proposal from the ladder report.',
              href: site.starfall.githubUrl,
              cta: 'Open the repository',
            },
            {
              title: 'Players',
              text: 'Report exploits in game, keep your replays, and send evidence so the report stays accurate.',
              href: '/ladder-integrity#what-players-can-do',
              cta: 'What to report',
            },
            {
              title: 'Designers',
              text: 'Propose a co-op commander. Concepts live in the site repository and are reviewed like code.',
              href: '/coop#propose',
              cta: 'Propose a commander',
            },
          ].map((c) => (
            <div key={c.title} className="flex flex-col bg-slate-950 p-8">
              <h3 className="font-semibold text-white">{c.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{c.text}</p>
              <a href={c.href} className="mt-6 inline-flex items-center gap-1 text-sm text-sky-300 hover:text-sky-200">
                {c.cta} <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
