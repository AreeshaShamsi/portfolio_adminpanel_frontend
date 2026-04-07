import { useEffect, useMemo, useState } from "react";
import Button from "./Button.jsx";
import Spinner from "./Spinner.jsx";
import { getBlogs, getErrorMessage } from "../services/api.js";

function normalizeLinkItem(link) {
  if (!link) return null;

  if (typeof link === "string") {
    return {
      title: link
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase()),
      slug: link
    };
  }

  if (!link.slug) return null;

  return {
    title:
      link.title ||
      link.anchorText ||
      link.slug
        .replace(/-/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase()),
    slug: link.slug
  };
}

function getAnchorText(title) {
  return `Learn more about ${title}`.replace(/\s+/g, " ").trim();
}

export function parseInternalLinksFromContent(content = "") {
  const matches = [...content.matchAll(/\[([^\]]+)\]\(\/blog\/([^)]+)\)/g)];

  return matches.map((match) => ({
    title: match[1],
    slug: match[2]
  }));
}

export function buildInternalLinksMarkdown(links) {
  return links
    .map((link) => `[${getAnchorText(link.title)}](/blog/${link.slug})`)
    .join("\n");
}

export default function InternalLinksField({
  value,
  onChange,
  onInsert,
  currentSlug,
  initialLinks
}) {
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchBlogs = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getBlogs(1, 200);
        const payload = response.data;
        const items = payload.blogs || payload.data || payload.items || payload || [];
        const safeItems = Array.isArray(items) ? items : [];
        const normalized = safeItems
          .map((item) => ({
            title: item.title,
            slug: item.slug
          }))
          .filter((item) => item.title && item.slug && item.slug !== currentSlug);

        if (!active) return;
        setOptions(normalized);
      } catch (err) {
        if (!active) return;
        setError(getErrorMessage(err, "Unable to load blog links."));
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchBlogs();

    return () => {
      active = false;
    };
  }, [currentSlug]);

  useEffect(() => {
    if (!options.length) return;
    if (!initialLinks?.length) return;
    if (value.length) return;

    const normalizedInitial = initialLinks
      .map((item) => normalizeLinkItem(item))
      .filter(Boolean)
      .map((item) => {
        const matchingOption = options.find((option) => option.slug === item.slug);
        return matchingOption || item;
      });

    if (normalizedInitial.length) {
      onChange(
        normalizedInitial.filter(
          (item, index, array) =>
            array.findIndex((entry) => entry.slug === item.slug) === index
        )
      );
    }
  }, [initialLinks, onChange, options, value.length]);

  const availableOptions = useMemo(
    () => options.filter((option) => !value.some((item) => item.slug === option.slug)),
    [options, value]
  );

  const generatedLinks = useMemo(() => buildInternalLinksMarkdown(value), [value]);

  const handleSelect = (option) => {
    if (value.some((item) => item.slug === option.slug)) {
      return;
    }

    onChange([...value, option]);
  };

  const handleRemove = (slug) => {
    onChange(value.filter((item) => item.slug !== slug));
  };

  return (
    <div className="rounded-[28px] border border-white/70 bg-white/90 p-6 shadow-soft">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
        Internal Links
      </p>
      <h3 className="mt-2 font-display text-xl font-semibold text-slate-900">
        Link related blog posts
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        Select related blogs and insert SEO-friendly internal links without writing markdown manually.
      </p>

      <div className="mt-5">
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="flex w-full items-center justify-between rounded-[20px] border border-slate-200 bg-slate-50 px-4 py-3.5 text-left text-sm text-slate-700 transition hover:border-slate-300"
        >
          <span>
            {value.length ? `${value.length} blog link${value.length > 1 ? "s" : ""} selected` : "Select blogs to link"}
          </span>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            {open ? "Close" : "Open"}
          </span>
        </button>

        {open ? (
          <div className="mt-3 rounded-[20px] border border-slate-200 bg-white p-3 shadow-soft">
            {loading ? (
              <div className="flex items-center gap-3 px-2 py-3 text-sm text-slate-500">
                <Spinner className="h-4 w-4 text-slate-500" />
                Loading blogs...
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
                {error}
              </div>
            ) : availableOptions.length ? (
              <div className="max-h-64 space-y-2 overflow-auto">
                {availableOptions.map((option) => (
                  <button
                    key={option.slug}
                    type="button"
                    onClick={() => handleSelect(option)}
                    className="flex w-full items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-left text-sm text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
                  >
                    <span className="font-medium text-slate-900">{option.title}</span>
                    <span className="text-xs text-slate-500">/blog/{option.slug}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="px-2 py-3 text-sm text-slate-500">
                No more blogs available to add.
              </p>
            )}
          </div>
        ) : null}
      </div>

      {value.length ? (
        <div className="mt-4 flex flex-wrap gap-2">
          {value.map((item) => (
            <span
              key={item.slug}
              className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-medium text-sky-700"
            >
              {item.title}
              <button
                type="button"
                onClick={() => handleRemove(item.slug)}
                className="rounded-full px-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-700/80 transition hover:text-sky-900"
              >
                Remove
              </button>
            </span>
          ))}
        </div>
      ) : null}

      <div className="mt-5 rounded-[20px] border border-slate-200 bg-slate-50 p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Generated Links
        </p>
        <pre className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-700">
          {generatedLinks || "Selected blog links will appear here."}
        </pre>
      </div>

      <Button
        type="button"
        variant="secondary"
        className="mt-5 w-full"
        onClick={() => onInsert(generatedLinks)}
        disabled={!value.length}
      >
        Insert Internal Links
      </Button>
    </div>
  );
}
