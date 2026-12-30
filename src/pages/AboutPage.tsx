import { Link } from 'react-router-dom';

export function AboutPage() {
  return (
    <div className="max-w-[820px] mx-auto px-3 sm:px-5 pt-5 pb-14">
      <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle mb-3.5">
        <Link to="/" className="hover:text-ink hover:underline">
          ← Muscle Map
        </Link>
        <span>/</span>
        <strong className="text-ink">About &amp; Methodology</strong>
      </div>

      <div className="bg-surface border border-line-strong rounded-[10px] shadow-xs p-5 sm:p-6 flex flex-col gap-4">
        <h1 className="text-[28px] font-bold tracking-tight text-ink">About MuscleGuru</h1>
        <p className="text-[15px] text-ink-muted leading-relaxed">
          MuscleGuru is a free-forever, public, no-account exercise reference replacing heavy video libraries with crisp drawings, lightweight visual graphs, and researched coaching cues.
        </p>

        {[
          {
            title: '$0 Static Architecture',
            body: 'Built as a 100% static React + Vite + Tailwind app. No backend servers, no user logins, no database, and no video streaming bills.',
          },
          {
            title: 'Form-Research Standard',
            body: 'Every exercise guide is checked against authoritative coaching references (ACE Fitness, NASM, ExRx.net, Stronger By Science, WeightTraining.Guide, Legion Athletics) for setup, bracing, alignment, ROM, breathing, and safety.',
          },
          {
            title: 'Illustrative Charts Disclaimer',
            body: 'Muscle activation percentage bars are simplified educational estimates showing relative mover emphasis — not direct laboratory EMG measurements.',
          },
          {
            title: 'Future Roadmap',
            body: 'Stage 1 validates 3 flagship exercises across distinct angles and equipment. Next stages complete the 24-exercise v1 set, then add progressive muscle-map levels (big groups → small sub-muscles), stretches & mobility categories, static SEO prerendering, and optional Dark Mode.',
          },
        ].map((card) => (
          <div key={card.title} className="p-3.5 border border-line border-l-[3px] border-l-ink rounded-md">
            <div className="font-mono text-xs font-bold uppercase text-ink mb-1">{card.title}</div>
            <p className="text-[13px] text-ink-muted leading-relaxed">{card.body}</p>
          </div>
        ))}

        <div>
          <Link
            to="/"
            className="inline-block px-4 py-2 rounded-md bg-ink text-ink-inverse text-[13px] font-semibold hover:opacity-90"
          >
            ← Return to Full-Screen Muscle Map
          </Link>
        </div>
      </div>
    </div>
  );
}
