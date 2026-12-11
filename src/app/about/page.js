import PageHeader from '@/components/PageHeader';
import { site } from '@/lib/site';

export const metadata = {
  title: 'About',
  description: 'Why FixSC2 exists, who runs it, and how volunteers can help.',
};

const faq = [
  {
    q: 'Is this affiliated with Blizzard?',
    a: 'No. FixSC2 is an independent fan project. We have no access to StarCraft II source code. Our goal is to show Blizzard that a vetted volunteer program could help maintain the game, and to make the case with documented problems, concrete proposals and working code.',
  },
  {
    q: 'What would a volunteer program look like?',
    a: 'We propose a Legacy Game Volunteer Program Manager role at Blizzard. That person would triage issues affecting legacy titles, assign them to vetted community engineers, and run code review before anything ships. It works like an internship program, with Blizzard keeping full control of what is merged.',
  },
  {
    q: 'What can I work on today?',
    a: 'Starfall Command, our own RTS, is open for contributions. Its replay, networking and result-reporting systems are a practical place to prototype the fixes proposed in the ladder report. Co-op commander concepts can be submitted as pull requests to this site.',
  },
  {
    q: 'How much time do I need to commit?',
    a: 'As much as you want. Issues range from a few hours to multi-week features, and nobody is assigned work they did not pick.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="Why FixSC2 exists">
        <p>
          Since Microsoft acquired Activision Blizzard, StarCraft II has received less maintenance while its problems
          have grown. FixSC2 started as a proposal for a community volunteer program. In 2026 it also became a record
          of the exploits damaging the ladder and a home for new co-op content.
        </p>
      </PageHeader>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <section>
            <h2 className="text-2xl font-semibold text-white">The original idea</h2>
            <div className="prose-doc">
              <p>
                Thousands of experienced engineers grew up on StarCraft and would volunteer time to keep it healthy. What
                is missing is a structure that lets Blizzard accept that help safely, with vetting, code review and a
                person inside the company who owns the process.
              </p>
              <p>
                If funding the role is the obstacle, we are prepared to explore crowdfunding to support it.
              </p>
            </div>
          </section>
          <section>
            <div className="aspect-video overflow-hidden rounded-xl border border-slate-800">
              <iframe
                className="h-full w-full"
                src="https://www.youtube-nocookie.com/embed/uA7Qqlkwhw8"
                title="The challenges facing legacy Blizzard games"
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">The video that started the project.</p>
          </section>
        </div>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-white">Who runs it</h2>
          <div className="mt-6 max-w-xl rounded-xl border border-slate-800 bg-slate-900/40 p-6">
            <p className="font-semibold text-white">Nicholas DiPiazza</p>
            <p className="text-sm text-sky-300">Project lead</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Software engineer with 20 years of experience. B.S. in Computer Science, University of Wisconsin, 2005.
              Creator of Starfall Command.
            </p>
            <a href={site.repoUrl} className="mt-4 inline-block text-sm text-sky-300 hover:text-sky-200">
              GitHub
            </a>
          </div>
        </section>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-white">Questions</h2>
          <dl className="mt-6 divide-y divide-slate-800 border-y border-slate-800">
            {faq.map((f) => (
              <div key={f.q} className="grid gap-2 py-6 md:grid-cols-3 md:gap-8">
                <dt className="font-medium text-white">{f.q}</dt>
                <dd className="text-sm leading-relaxed text-slate-400 md:col-span-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
