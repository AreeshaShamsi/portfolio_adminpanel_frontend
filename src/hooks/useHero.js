import { useCallback, useEffect, useState } from "react";
import { createHero, getErrorMessage, getHero, updateHero } from "../services/api.js";

const emptyHero = {
  _id: "",
  titleLine1: [""],
  titleLine2: [""],
  titleLine3: [""],
  subtitle: "",
  ctaText: "",
  ctaLink: "",
  labels: { work: "", me: "", art: "" },
  images: { work: "", me: "", art: "" }
};

const normalizeHero = (payload) => {
  const raw = payload?.hero || payload?.data || payload;
  if (!raw || typeof raw !== "object") return { ...emptyHero };

  return {
    _id: raw._id || raw.id || "",
    titleLine1: Array.isArray(raw.titleLine1) && raw.titleLine1.length ? raw.titleLine1 : [""],
    titleLine2: Array.isArray(raw.titleLine2) && raw.titleLine2.length ? raw.titleLine2 : [""],
    titleLine3: Array.isArray(raw.titleLine3) && raw.titleLine3.length ? raw.titleLine3 : [""],
    subtitle: raw.subtitle || "",
    ctaText: raw.ctaText || "",
    ctaLink: raw.ctaLink || "",
    labels: {
      work: raw.labels?.work || "",
      me: raw.labels?.me || "",
      art: raw.labels?.art || ""
    },
    images: {
      work: raw.images?.work || "",
      me: raw.images?.me || "",
      art: raw.images?.art || ""
    }
  };
};

const buildHeroFormData = (form, files) => {
  const formData = new FormData();

  const titleLine1 = (form.titleLine1 || []).map((item) => item.trim()).filter(Boolean);
  const titleLine2 = (form.titleLine2 || []).map((item) => item.trim()).filter(Boolean);
  const titleLine3 = (form.titleLine3 || []).map((item) => item.trim()).filter(Boolean);

  formData.append("titleLine1", JSON.stringify(titleLine1));
  formData.append("titleLine2", JSON.stringify(titleLine2));
  formData.append("titleLine3", JSON.stringify(titleLine3));

  titleLine1.forEach((item) => formData.append("titleLine1[]", item));
  titleLine2.forEach((item) => formData.append("titleLine2[]", item));
  titleLine3.forEach((item) => formData.append("titleLine3[]", item));

  formData.append("subtitle", form.subtitle?.trim() || "");
  formData.append("ctaText", form.ctaText?.trim() || "");
  formData.append("ctaLink", form.ctaLink?.trim() || "");

  formData.append("labels[work]", form.labels?.work?.trim() || "");
  formData.append("labels[me]", form.labels?.me?.trim() || "");
  formData.append("labels[art]", form.labels?.art?.trim() || "");

  formData.append("images[work]", form.images?.work?.trim() || "");
  formData.append("images[me]", form.images?.me?.trim() || "");
  formData.append("images[art]", form.images?.art?.trim() || "");

  if (files?.work) formData.append("work", files.work);
  if (files?.me) formData.append("me", files.me);
  if (files?.art) formData.append("art", files.art);

  return formData;
};

export function useHero() {
  const [hero, setHero] = useState({ ...emptyHero });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchHero = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getHero();
      setHero(normalizeHero(response.data));
    } catch (err) {
      setError(getErrorMessage(err, "Failed to fetch hero content."));
    } finally {
      setLoading(false);
    }
  }, []);

  const submitHero = useCallback(async (form, files) => {
    setSaving(true);
    setError("");

    try {
      const payload = buildHeroFormData(form, files);
      const config = { headers: { "Content-Type": "multipart/form-data" } };
      const response = form?._id
        ? await updateHero(form._id, payload, config)
        : await createHero(payload, config);

      setHero(normalizeHero(response.data));
      return { ok: true };
    } catch (err) {
      const message = getErrorMessage(err, "Failed to save hero content.");
      setError(message);
      return { ok: false, message };
    } finally {
      setSaving(false);
    }
  }, []);

  useEffect(() => {
    fetchHero();
  }, [fetchHero]);

  return { hero, loading, saving, error, fetchHero, submitHero };
}
