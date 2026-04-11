import Button from "../Button.jsx";

const imageKeys = ["work", "me", "art"];

export default function HeroTable({ hero, onEdit }) {
  return (
    <div className="space-y-5 rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Current Hero</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900">
            {[...hero.titleLine1, ...hero.titleLine2, ...hero.titleLine3].filter(Boolean).join(" ") || "-"}
          </h2>
          <p className="mt-2 text-sm text-slate-600">{hero.subtitle || "-"}</p>
        </div>
        <Button type="button" variant="secondary" size="sm" onClick={onEdit}>
          Edit
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">CTA</p>
          <p className="mt-1">Text: {hero.ctaText || "-"}</p>
          <p className="mt-1 break-all">Link: {hero.ctaLink || "-"}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-semibold text-slate-900">Labels</p>
          {imageKeys.map((key) => (
            <p key={`label-${key}`} className="mt-1 capitalize">
              {key}: {hero.labels[key] || "-"}
            </p>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {imageKeys.map((key) => (
          <div key={`img-${key}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{key}</p>
            {hero.images[key] ? (
              <img src={hero.images[key]} alt={`${key} hero`} className="mt-2 h-28 w-full rounded-xl object-cover" />
            ) : (
              <p className="mt-2 text-xs text-slate-500">No image</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
