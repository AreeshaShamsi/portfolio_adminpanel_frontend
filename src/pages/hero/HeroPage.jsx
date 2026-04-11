import { useEffect, useState } from "react";
import Button from "../../components/Button.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import HeroForm from "../../components/forms/HeroForm.jsx";
import FormModal from "../../components/modals/FormModal.jsx";
import NotificationBanner from "../../components/notifications/NotificationBanner.jsx";
import Spinner from "../../components/Spinner.jsx";
import HeroTable from "../../components/tables/HeroTable.jsx";
import { useToast } from "../../components/ToastProvider.jsx";
import { useHero } from "../../hooks/useHero.js";

const imageKeys = ["work", "me", "art"];

export default function HeroPage() {
  const { showToast } = useToast();
  const { hero, loading, saving, error, submitHero } = useHero();

  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(hero);
  const [files, setFiles] = useState({ work: null, me: null, art: null });
  const [imagePreview, setImagePreview] = useState({ work: "", me: "", art: "" });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(hero);
    setImagePreview(hero.images || { work: "", me: "", art: "" });
    setFiles({ work: null, me: null, art: null });
  }, [hero]);

  const openEditor = () => {
    setErrors({});
    setForm(hero);
    setImagePreview(hero.images || { work: "", me: "", art: "" });
    setFiles({ work: null, me: null, art: null });
    setModalOpen(true);
  };

  const handleImageChange = (key, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFiles((current) => ({ ...current, [key]: file }));

    const reader = new FileReader();
    reader.onload = () => {
      const previewUrl = typeof reader.result === "string" ? reader.result : "";
      setImagePreview((current) => ({ ...current, [key]: previewUrl }));
      setForm((current) => ({
        ...current,
        images: { ...current.images, [key]: previewUrl }
      }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.titleLine1.some((line) => line.trim())) {
      nextErrors.titleLine1 = "At least one line is required in titleLine1.";
    }

    if (!form.ctaText.trim()) nextErrors.ctaText = "CTA text is required.";
    if (!form.ctaLink.trim()) nextErrors.ctaLink = "CTA link is required.";

    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  };

  const handleSave = async () => {
    if (!validate()) return;

    const result = await submitHero(form, files);
    if (result.ok) {
      showToast("Hero content saved successfully.", "success");
      setModalOpen(false);
    } else {
      showToast(result.message || "Failed to save Hero content.", "error");
    }
  };

  const hasHero = Boolean(
    hero._id ||
      hero.subtitle ||
      hero.titleLine1.some(Boolean) ||
      hero.titleLine2.some(Boolean) ||
      hero.titleLine3.some(Boolean)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">Hero</p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-slate-900">Hero Content</h1>
          <p className="mt-2 text-sm text-slate-500">Manage title lines, labels, CTA, and hero media.</p>
        </div>
        <Button type="button" size="lg" onClick={openEditor}>
          {hasHero ? "Edit Hero" : "Create Hero"}
        </Button>
      </div>

      <NotificationBanner tone="error" message={error} />

      {loading ? (
        <div className="flex items-center gap-3 rounded-[28px] border border-white/70 bg-white p-6 shadow-soft">
          <Spinner className="h-5 w-5 text-slate-500" />
          <p className="text-sm text-slate-500">Loading hero content...</p>
        </div>
      ) : hasHero ? (
        <HeroTable hero={hero} onEdit={openEditor} />
      ) : (
        <EmptyState
          title="No hero content found"
          description="Create your first hero content entry."
          action={
            <Button type="button" size="lg" onClick={openEditor}>
              Create Hero
            </Button>
          }
        />
      )}

      <FormModal
        open={modalOpen}
        title={form._id ? "Edit Hero" : "Create Hero"}
        description="All fields map directly to the Hero API schema."
        onClose={() => setModalOpen(false)}
        onSubmit={handleSave}
        submitText={form._id ? "Update Hero" : "Create Hero"}
        loading={saving}
      >
        <HeroForm
          form={form}
          setForm={setForm}
          errors={errors}
          imagePreview={imagePreview}
          onImageChange={handleImageChange}
        />
      </FormModal>
    </div>
  );
}
