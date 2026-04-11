import { useState } from "react";
import Button from "../../components/Button.jsx";
import AboutForm from "../../components/forms/AboutForm.jsx";
import NotificationBanner from "../../components/notifications/NotificationBanner.jsx";
import Spinner from "../../components/Spinner.jsx";
import { useToast } from "../../components/ToastProvider.jsx";
import { useAbout } from "../../hooks/useAbout.js";

export default function AboutPage() {
  const { showToast } = useToast();
  const { about, setAbout, loading, saving, error, submitAbout } = useAbout();
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!about.title.trim()) nextErrors.title = "Title is required.";
    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  };

  const handleSave = async () => {
    if (!validate()) return;

    const result = await submitAbout(about);
    if (result.ok) {
      showToast("About content saved successfully.", "success");
    } else {
      showToast(result.message || "Failed to save About content.", "error");
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">About</p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-slate-900">About Content</h1>
        <p className="mt-2 text-sm text-slate-500">Manage title, description, tags, stats, and currently items.</p>
      </div>

      <NotificationBanner tone="error" message={error} />

      {loading ? (
        <div className="flex items-center gap-3 rounded-[28px] border border-white/70 bg-white p-6 shadow-soft">
          <Spinner className="h-5 w-5 text-slate-500" />
          <p className="text-sm text-slate-500">Loading about content...</p>
        </div>
      ) : (
        <>
          <section className="rounded-[28px] border border-white/70 bg-white p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Preview</p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900">{about.title || "-"}</h2>
            <p className="mt-2 text-sm text-slate-600">{about.description || "-"}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {about.tags.filter(Boolean).map((tag, index) => (
                <span key={`tag-${index}`} className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {about.stats.filter((item) => item.num || item.label).map((item, index) => (
                <div key={`stat-preview-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <p className="text-lg font-semibold text-slate-900">{item.num}</p>
                  <p className="text-sm text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2">
              {about.currently
                .filter((item) => item.label || item.text)
                .map((item, index) => (
                  <div key={`current-preview-${index}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">{item.label}</p>
                    <p className="mt-1">{item.text}</p>
                  </div>
                ))}
            </div>
          </section>

          <section className="rounded-[28px] border border-white/70 bg-white p-6 shadow-soft">
            <AboutForm form={about} setForm={setAbout} errors={errors} />
            <div className="mt-6 flex justify-end">
              <Button type="button" onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : "Save About"}
              </Button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
