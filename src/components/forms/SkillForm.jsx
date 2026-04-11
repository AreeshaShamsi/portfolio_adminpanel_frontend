import DynamicListInput from "./DynamicListInput.jsx";

const inputStyles =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-400";

export default function SkillForm({ form, setForm, errors }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Skill Name</label>
        <input
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          className={inputStyles}
          placeholder="React"
        />
        {errors.name ? <p className="text-xs text-rose-600">{errors.name}</p> : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Level</label>
        <input
          type="number"
          min="0"
          max="100"
          value={form.level}
          onChange={(event) => setForm((current) => ({ ...current, level: event.target.value }))}
          className={inputStyles}
          placeholder="85"
        />
      </div>

      <div className="space-y-2 md:col-span-2">
        <label className="text-sm font-semibold text-slate-700">Order</label>
        <input
          type="number"
          min="0"
          value={form.order}
          onChange={(event) => setForm((current) => ({ ...current, order: event.target.value }))}
          className={inputStyles}
          placeholder="1"
        />
      </div>

      <div className="md:col-span-2">
        <DynamicListInput
          label="Skill Points"
          items={form.points}
          onChange={(points) => setForm((current) => ({ ...current, points }))}
          placeholder="State a capability"
        />
      </div>
    </div>
  );
}
