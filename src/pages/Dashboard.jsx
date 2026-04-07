const cards = [
  {
    title: "Publishing Queue",
    value: "12 drafts",
    description: "Articles ready for review and release this week"
  },
  {
    title: "SEO Coverage",
    value: "98%",
    description: "Posts with complete metadata and social preview setup"
  },
  {
    title: "Review Cycle",
    value: "2.4 days",
    description: "Average time from draft creation to publish-ready status"
  }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[32px] border border-white/70 bg-slate-950 p-8 text-white shadow-lift">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              Overview
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight md:text-4xl">
              A focused command center for publishing and SEO operations.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              Keep article quality high, move faster through review cycles, and
              manage metadata without leaving the dashboard.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
              This sprint
            </p>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl bg-white/5 px-4 py-3">
                <p className="text-xs text-slate-400">Scheduled updates</p>
                <p className="mt-1 text-xl font-semibold text-white">08 posts</p>
              </div>
              <div className="rounded-2xl bg-white/5 px-4 py-3">
                <p className="text-xs text-slate-400">Metadata gaps</p>
                <p className="mt-1 text-xl font-semibold text-white">03 items</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              {card.title}
            </p>
            <p className="mt-3 font-display text-3xl font-semibold text-slate-950">
              {card.value}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              {card.description}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)]">
        <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Operating standard
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-slate-950">
            Keep every post ship-ready before it reaches production.
          </h3>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              "Clear title and slug structure",
              "Complete metadata for search and social",
              "Readable markdown content with live preview"
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Focus
          </p>
          <div className="mt-5 space-y-4">
            {[
              "Review draft titles and slug quality before publishing.",
              "Use meta fields to avoid weak search snippets.",
              "Keep OG images populated for clean social sharing previews."
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
