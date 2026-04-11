import { useCallback, useEffect, useState } from "react";
import { getAbout, getErrorMessage, saveAbout } from "../services/api.js";

const emptyAbout = {
  title: "",
  description: "",
  tags: [""],
  stats: [{ num: "", label: "" }],
  currently: [{ label: "", text: "" }]
};

const normalizeAbout = (payload) => {
  const raw = payload?.about || payload?.data || payload;
  if (!raw || typeof raw !== "object") return { ...emptyAbout };

  const tags = Array.isArray(raw.tags) && raw.tags.length ? raw.tags : [""];
  const stats =
    Array.isArray(raw.stats) && raw.stats.length
      ? raw.stats.map((item) => ({ num: item?.num ?? "", label: item?.label ?? "" }))
      : [{ num: "", label: "" }];

  const currently =
    Array.isArray(raw.currently) && raw.currently.length
      ? raw.currently.map((item) => ({
          label: item?.label ?? "",
          text: item?.text ?? ""
        }))
      : [{ label: "", text: "" }];

  return {
    _id: raw._id || raw.id,
    title: raw.title ?? "",
    description: raw.description ?? "",
    tags,
    stats,
    currently
  };
};

export function useAbout() {
  const [about, setAbout] = useState({ ...emptyAbout });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchAbout = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getAbout();
      setAbout(normalizeAbout(response.data));
    } catch (err) {
      setError(getErrorMessage(err, "Failed to fetch About content."));
    } finally {
      setLoading(false);
    }
  }, []);

  const submitAbout = useCallback(async (formValue) => {
    setSaving(true);
    setError("");

    const payload = {
      title: formValue.title.trim(),
      description: formValue.description.trim(),
      tags: formValue.tags.map((tag) => tag.trim()).filter(Boolean),
      stats: formValue.stats
        .map((item) => ({ num: String(item.num ?? "").trim(), label: item.label.trim() }))
        .filter((item) => item.num || item.label),
      currently: formValue.currently
        .map((item) => ({ label: item.label.trim(), text: item.text.trim() }))
        .filter((item) => item.label || item.text)
    };

    try {
      const response = await saveAbout(payload);
      setAbout(normalizeAbout(response.data));
      return { ok: true };
    } catch (err) {
      const message = getErrorMessage(err, "Failed to save About content.");
      setError(message);
      return { ok: false, message };
    } finally {
      setSaving(false);
    }
  }, []);

  useEffect(() => {
    fetchAbout();
  }, [fetchAbout]);

  return {
    about,
    setAbout,
    loading,
    saving,
    error,
    fetchAbout,
    submitAbout
  };
}
