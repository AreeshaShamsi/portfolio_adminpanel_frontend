import Button from "../Button.jsx";
import DynamicListInput from "./DynamicListInput.jsx";

const inputStyles =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-400";

export default function AboutForm({ form, setForm, errors }) {
  const addStat = () => {
    setForm((current) => ({
      ...current,
      stats: [...current.stats, { num: "", label: "" }]
    }));
  };

  const updateStat = (index, key, value) => {
    setForm((current) => ({
      ...current,
      stats: current.stats.map((item, idx) =>
        idx === index ? { ...item, [key]: value } : item
      )
    }));
  };

  const removeStat = (index) => {
    setForm((current) => ({
      ...current,
      stats: current.stats.filter((_, idx) => idx !== index)
    }));
  };

  const addCurrently = () => {
    setForm((current) => ({
      ...current,
      currently: [...current.currently, { label: "", text: "" }]
    }));
  };

  const updateCurrently = (index, key, value) => {
    setForm((current) => ({
      ...current,
      currently: current.currently.map((item, idx) =>
        idx === index ? { ...item, [key]: value } : item
      )
    }));
  };

  const removeCurrently = (index) => {
    setForm((current) => ({
      ...current,
      currently: current.currently.filter((_, idx) => idx !== index)
    }));
  };

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Title</label>
        <input
          value={form.title}
          onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
          className={inputStyles}
          placeholder="About heading"
        />
        {errors.title ? <p className="text-xs text-rose-600">{errors.title}</p> : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Description</label>
        <textarea
          value={form.description}
          onChange={(event) =>
            setForm((current) => ({ ...current, description: event.target.value }))
          }
          className={`${inputStyles} min-h-32`}
          placeholder="About description"
        />
      </div>

      <DynamicListInput
        label="Tags"
        items={form.tags}
        onChange={(tags) => setForm((current) => ({ ...current, tags }))}
        placeholder="Tag"
      />

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-700">Stats</label>
          <Button type="button" size="sm" variant="secondary" onClick={addStat}>
            Add Stat
          </Button>
        </div>

        {form.stats.map((stat, index) => (
          <div key={`stat-${index}`} className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 md:grid-cols-[180px_1fr_auto]">
            <input
              value={stat.num}
              onChange={(event) => updateStat(index, "num", event.target.value)}
              className={inputStyles}
              placeholder="Number"
            />
            <input
              value={stat.label}
              onChange={(event) => updateStat(index, "label", event.target.value)}
              className={inputStyles}
              placeholder="Label"
            />
            <Button type="button" size="sm" variant="danger" onClick={() => removeStat(index)}>
              Remove
            </Button>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-700">Currently</label>
          <Button type="button" size="sm" variant="secondary" onClick={addCurrently}>
            Add Item
          </Button>
        </div>

        {form.currently.map((item, index) => (
          <div key={`currently-${index}`} className="grid gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-3 md:grid-cols-[220px_1fr_auto]">
            <input
              value={item.label}
              onChange={(event) => updateCurrently(index, "label", event.target.value)}
              className={inputStyles}
              placeholder="Label"
            />
            <input
              value={item.text}
              onChange={(event) => updateCurrently(index, "text", event.target.value)}
              className={inputStyles}
              placeholder="Text"
            />
            <Button type="button" size="sm" variant="danger" onClick={() => removeCurrently(index)}>
              Remove
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
