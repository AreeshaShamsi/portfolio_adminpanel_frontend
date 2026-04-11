export default function ContactForm({ form, setForm, errors }) {
  return (
    <div className="space-y-4">
      <input
        placeholder="Label (Email, LinkedIn...)"
        value={form.label}
        onChange={(e) => setForm({ ...form, label: e.target.value })}
      />
      {errors.label && <p>{errors.label}</p>}

      <input
        placeholder="Value"
        value={form.value}
        onChange={(e) => setForm({ ...form, value: e.target.value })}
      />
      {errors.value && <p>{errors.value}</p>}

      <input
        placeholder="Href (link)"
        value={form.href}
        onChange={(e) => setForm({ ...form, href: e.target.value })}
      />
      {errors.href && <p>{errors.href}</p>}
    </div>
  );
}