import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-semibold text-white">FixSC2</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
            Volunteer engineers documenting StarCraft II ladder exploits and designing new co-op content,
            with a working RTS to show we can build it.
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-white">Site</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><Link className="hover:text-white" href="/ladder-integrity">Ladder integrity report</Link></li>
            <li><Link className="hover:text-white" href="/coop">Co-op commanders</Link></li>
            <li><Link className="hover:text-white" href="/opportunities">Volunteer opportunities</Link></li>
            <li><Link className="hover:text-white" href="/about">About</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-white">Contribute</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-400">
            <li><a className="hover:text-white" href={site.starfall.githubUrl}>Starfall Command on GitHub</a></li>
            <li><a className="hover:text-white" href={site.starfall.playUrl}>Play Starfall Command</a></li>
            <li><a className="hover:text-white" href={site.repoUrl}>This site on GitHub</a></li>
            <li><a className="hover:text-white" href={site.issuesUrl}>Report a site issue</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs text-slate-500">
          © {new Date().getFullYear()} FixSC2. A fan project, not affiliated with or endorsed by Blizzard Entertainment, Inc.
          StarCraft is a trademark of Blizzard Entertainment, Inc.
        </p>
      </div>
    </footer>
  );
}
