import Button from "../Button.jsx";

export default function DynamicListInput({ label, items, onChange, placeholder }) {
  const addItem = () => onChange([...(items || []), ""]);

  const updateItem = (index, value) => {
    const next = [...items];
    next[index] = value;
    onChange(next);
  };

  const removeItem = (index) => {
    const next = items.filter((_, idx) => idx !== index);
    onChange(next.length ? next : [""]);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-700">{label}</label>
        <Button type="button" size="sm" variant="secondary" onClick={addItem}>
          Add
        </Button>
      </div>

      {(items || []).map((item, index) => (
        <div key={`${label}-${index}`} className="flex items-center gap-2">
          <input
            value={item}
            onChange={(event) => updateItem(index, event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-slate-400"
            placeholder={placeholder || `Enter ${label.toLowerCase()} item`}
          />
          <Button type="button" size="sm" variant="danger" onClick={() => removeItem(index)}>
            Remove
          </Button>
        </div>
      ))}
    </div>
  );
}
