import Button from "../Button.jsx";

export default function FormModal({
  open,
  title,
  description,
  children,
  onClose,
  onSubmit,
  submitText = "Save",
  loading
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/40 px-4 py-4 backdrop-blur-sm md:py-8">
      <div className="mx-auto flex min-h-full w-full max-w-4xl items-center justify-center">
        <div className="flex max-h-[92vh] w-full flex-col rounded-[28px] border border-white/70 bg-white p-5 shadow-lift md:p-6">
          <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Editor
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-slate-900">{title}</h3>
            {description ? <p className="mt-2 text-sm text-slate-500">{description}</p> : null}
          </div>
          <Button type="button" variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

          <div className="mt-6 flex-1 overflow-y-auto pr-1">{children}</div>

          <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="button" onClick={onSubmit} disabled={loading}>
              {loading ? "Saving..." : submitText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
