import Button from "./Button.jsx";
import Spinner from "./Spinner.jsx";

export default function ConfirmModal({
  open,
  title,
  description,
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  loading
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[28px] border border-white/70 bg-white p-6 shadow-lift">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          Confirm action
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>
        <div className="mt-6 flex items-center justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onCancel}>
            {cancelText}
          </Button>
          <Button type="button" variant="danger" onClick={onConfirm} disabled={loading}>
            {loading ? <Spinner /> : null}
            {loading ? "Working..." : confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
