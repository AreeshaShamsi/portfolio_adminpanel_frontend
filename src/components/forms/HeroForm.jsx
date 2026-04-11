import DynamicListInput from "./DynamicListInput.jsx";

const inputStyles =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-400";

const imageKeys = ["work", "me", "art"];

export default function HeroForm({ form, setForm, errors, imagePreview, onImageChange }) {
  return (
    <div className="space-y-5">
      <DynamicListInput
        label="Title Line 1"
        items={form.titleLine1}
        onChange={(titleLine1) => setForm((current) => ({ ...current, titleLine1 }))}
        placeholder="Line 1 text"
      />
      {errors.titleLine1 ? <p className="text-xs text-rose-600">{errors.titleLine1}</p> : null}

      <DynamicListInput
        label="Title Line 2"
        items={form.titleLine2}
        onChange={(titleLine2) => setForm((current) => ({ ...current, titleLine2 }))}
        placeholder="Line 2 text"
      />

      <DynamicListInput
        label="Title Line 3"
        items={form.titleLine3}
        onChange={(titleLine3) => setForm((current) => ({ ...current, titleLine3 }))}
        placeholder="Line 3 text"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-semibold text-slate-700">Subtitle</label>
          <textarea
            value={form.subtitle}
            onChange={(event) =>
              setForm((current) => ({ ...current, subtitle: event.target.value }))
            }
            className={`${inputStyles} min-h-24`}
            placeholder="Hero subtitle"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">CTA Text</label>
          <input
            value={form.ctaText}
            onChange={(event) =>
              setForm((current) => ({ ...current, ctaText: event.target.value }))
            }
            className={inputStyles}
            placeholder="Get Started"
          />
          {errors.ctaText ? <p className="text-xs text-rose-600">{errors.ctaText}</p> : null}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">CTA Link</label>
          <input
            value={form.ctaLink}
            onChange={(event) =>
              setForm((current) => ({ ...current, ctaLink: event.target.value }))
            }
            className={inputStyles}
            placeholder="/contact"
          />
          {errors.ctaLink ? <p className="text-xs text-rose-600">{errors.ctaLink}</p> : null}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {imageKeys.map((key) => (
          <div key={`labels-${key}`} className="space-y-2">
            <label className="text-sm font-semibold capitalize text-slate-700">Label {key}</label>
            <input
              value={form.labels[key]}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  labels: { ...current.labels, [key]: event.target.value }
                }))
              }
              className={inputStyles}
              placeholder={`Label for ${key}`}
            />
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {imageKeys.map((key) => (
          <div key={`images-${key}`} className="space-y-2">
            <label className="text-sm font-semibold capitalize text-slate-700">Image URL {key}</label>
            <input
              value={form.images[key]}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  images: { ...current.images, [key]: event.target.value }
                }))
              }
              className={inputStyles}
              placeholder="https://..."
            />
            <input
              type="file"
              accept="image/*"
              onChange={(event) => onImageChange(key, event)}
              className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700"
            />
            {imagePreview[key] ? (
              <img
                src={imagePreview[key]}
                alt={`${key} preview`}
                className="h-24 w-full rounded-xl object-cover"
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
