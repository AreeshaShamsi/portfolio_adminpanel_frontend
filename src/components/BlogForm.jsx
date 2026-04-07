import { useEffect, useMemo, useRef, useState } from "react";
import MarkdownEditor from "./MarkdownEditor.jsx";
import Button from "./Button.jsx";
import InternalLinksField, {
  parseInternalLinksFromContent
} from "./InternalLinksField.jsx";
import Spinner from "./Spinner.jsx";
import { slugify } from "../hooks/useSlug.js";

const requiredFields = ["title", "content", "metaTitle", "metaDescription"];

export default function BlogForm({
  initialData,
  onSubmit,
  submitLabel,
  loading
}) {
  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    metaTitle: "",
    metaDescription: "",
    keywords: "",
    ogImage: ""
  });
  const [touched, setTouched] = useState({});
  const [error, setError] = useState("");
  const [internalLinks, setInternalLinks] = useState([]);
  const [internalLinksStatus, setInternalLinksStatus] = useState("");
  const textareaRef = useRef(null);

  useEffect(() => {
    if (initialData) {
      const existingLinks =
        initialData.internalLinks?.length
          ? initialData.internalLinks
          : parseInternalLinksFromContent(initialData.content || "");

      setForm({
        title: initialData.title || "",
        slug: initialData.slug || "",
        content: initialData.content || "",
        metaTitle: initialData.metaTitle || "",
        metaDescription: initialData.metaDescription || "",
        keywords: Array.isArray(initialData.keywords)
          ? initialData.keywords.join(", ")
          : initialData.keywords || "",
        ogImage: initialData.ogImage || ""
      });
      setInternalLinks(existingLinks);
    }
  }, [initialData]);

  useEffect(() => {
    setForm((prev) => {
      const nextSlug = slugify(prev.title);
      if (prev.slug === nextSlug) {
        return prev;
      }
      return {
        ...prev,
        slug: nextSlug
      };
    });
  }, [form.title]);

  const errors = useMemo(() => {
    const next = {};
    requiredFields.forEach((field) => {
      if (!form[field]?.trim()) {
        next[field] = "Required";
      }
    });
    return next;
  }, [form]);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleInsertInternalLinks = (linksMarkdown) => {
    if (!internalLinks.length) return;

    const textarea = textareaRef.current;
    const existingSlugs = new Set(
      [...form.content.matchAll(/\(\/blog\/([^)]+)\)/g)].map((match) => match[1])
    );
    const nextLinks = internalLinks.filter(
      (item) => !existingSlugs.has(item.slug)
    );

    if (!nextLinks.length) {
      setInternalLinksStatus("Link already added.");
      setInternalLinks([]);
      return;
    }

    const nextMarkdown = nextLinks
      .map((item) => `[Learn more about ${item.title}](/blog/${item.slug})`)
      .join("\n");

    if (!textarea) {
      setForm((prev) => ({
        ...prev,
        content: prev.content
          ? `${prev.content.trim()}\n\n${nextMarkdown}`
          : nextMarkdown
      }));
      setInternalLinks([]);
      setInternalLinksStatus(
        nextLinks.length === 1
          ? "1 internal link inserted."
          : `${nextLinks.length} internal links inserted.`
      );
      return;
    }

    const start = textarea.selectionStart ?? form.content.length;
    const end = textarea.selectionEnd ?? form.content.length;
    const prefix = start > 0 && !form.content.slice(0, start).endsWith("\n") ? "\n\n" : "";
    const suffix = end < form.content.length && !form.content.slice(end).startsWith("\n") ? "\n\n" : "";
    const insertion = `${prefix}${nextMarkdown}${suffix}`;
    const nextContent =
      form.content.slice(0, start) + insertion + form.content.slice(end);
    const cursorPosition = start + insertion.length;

    setForm((prev) => ({
      ...prev,
      content: nextContent
    }));
    setInternalLinks([]);
    setInternalLinksStatus(
      nextLinks.length === 1
        ? "1 internal link inserted."
        : `${nextLinks.length} internal links inserted.`
    );

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(cursorPosition, cursorPosition);
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setTouched(
      requiredFields.reduce((acc, key) => ({ ...acc, [key]: true }), {})
    );

    if (Object.keys(errors).length) {
      setError("Please fill in all required fields.");
      return;
    }

    const payload = {
      title: form.title.trim(),
      slug: slugify(form.title),
      content: form.content.trim(),
      metaTitle: form.metaTitle.trim(),
      metaDescription: form.metaDescription.trim(),
      keywords: form.keywords
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      ogImage: form.ogImage.trim(),
      internalLinks: internalLinks.map((item) => ({
        title: item.title,
        slug: item.slug
      }))
    };

    await onSubmit(payload);
  };

  const renderFieldError = (field) =>
    touched[field] && errors[field] ? (
      <p className="mt-1 text-xs text-rose-500">{errors[field]}</p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]">
        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                Article details
              </p>
              <h2 className="mt-2 font-display text-xl font-semibold text-slate-950">
                Content setup
              </h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Title
                </label>
                <input
                  value={form.title}
                  onChange={(event) => handleChange("title", event.target.value)}
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, title: true }))
                  }
                  className="mt-2 w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 shadow-soft outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                  placeholder="The future of design systems"
                />
                {renderFieldError("title")}
              </div>

              <div className="rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-4">
                <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Slug
                </label>
                <p className="mt-2 break-all font-mono text-sm text-slate-700">
                  /blog/{form.slug || "article-slug-preview"}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Generated automatically from the title and locked for consistency.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
            <MarkdownEditor
              value={form.content}
              onChange={(value) => handleChange("content", value)}
              textareaRef={textareaRef}
            />
            {renderFieldError("content")}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              SEO controls
            </p>
            <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
              Search and social metadata
            </h3>
            <div className="mt-5 space-y-4">
              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Meta Title
                </label>
                <input
                  value={form.metaTitle}
                  onChange={(event) =>
                    handleChange("metaTitle", event.target.value)
                  }
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, metaTitle: true }))
                  }
                  className="mt-2 w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 shadow-soft outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                  placeholder="Meta title for search engines"
                />
                {renderFieldError("metaTitle")}
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Meta Description
                </label>
                <textarea
                  value={form.metaDescription}
                  onChange={(event) =>
                    handleChange("metaDescription", event.target.value)
                  }
                  onBlur={() =>
                    setTouched((prev) => ({ ...prev, metaDescription: true }))
                  }
                  rows={4}
                  className="mt-2 w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 shadow-soft outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                  placeholder="Short, compelling description"
                />
                {renderFieldError("metaDescription")}
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Keywords
                </label>
                <input
                  value={form.keywords}
                  onChange={(event) => handleChange("keywords", event.target.value)}
                  className="mt-2 w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 shadow-soft outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                  placeholder="design, branding, strategy"
                />
                <p className="mt-2 text-xs text-slate-500">
                  Separate each keyword with a comma.
                </p>
              </div>

              <div>
                <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  OG Image URL
                </label>
                <input
                  value={form.ogImage}
                  onChange={(event) => handleChange("ogImage", event.target.value)}
                  className="mt-2 w-full rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-900 shadow-soft outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
                  placeholder="https://..."
                />
              </div>
            </div>
          </div>

          <InternalLinksField
            value={internalLinks}
            onChange={setInternalLinks}
            onInsert={handleInsertInternalLinks}
            currentSlug={initialData?.slug}
            initialLinks={
              initialData?.internalLinks?.length
                ? initialData.internalLinks
                : parseInternalLinksFromContent(initialData?.content || "")
            }
          />

          {internalLinksStatus ? (
            <div className="rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-700">
              {internalLinksStatus}
            </div>
          ) : null}

          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
              {error}
            </div>
          ) : null}

          <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
              Publishing
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Save only when required content and SEO fields are complete.
            </p>
            <Button type="submit" size="lg" className="mt-5 w-full" disabled={loading}>
              {loading ? <Spinner /> : null}
              {loading ? "Saving..." : submitLabel}
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
