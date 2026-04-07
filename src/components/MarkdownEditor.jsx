import { useMemo, useRef } from "react";
import { marked } from "marked";

marked.setOptions({
  breaks: true,
  gfm: true
});

const toolbarItems = [
  { label: "H1", mode: "line-prefix", value: "# " },
  { label: "H2", mode: "line-prefix", value: "## " },
  { label: "H3", mode: "line-prefix", value: "### " },
  { label: "Bold", mode: "wrap", before: "**", after: "**", placeholder: "bold text" },
  { label: "Italic", mode: "wrap", before: "_", after: "_", placeholder: "italic text" },
  { label: "List", mode: "line-prefix", value: "- " },
  { label: "Quote", mode: "line-prefix", value: "> " },
  {
    label: "Link",
    mode: "link",
    before: "[",
    middle: "](https://example.com)",
    placeholder: "link text"
  }
];

function applyWrap(value, start, end, before, after, placeholder) {
  const selected = value.slice(start, end) || placeholder;
  const nextValue =
    value.slice(0, start) + before + selected + after + value.slice(end);
  const selectionStart = start + before.length;
  const selectionEnd = selectionStart + selected.length;

  return { nextValue, selectionStart, selectionEnd };
}

function applyLinePrefix(value, start, end, prefix) {
  const lineStart = value.lastIndexOf("\n", start - 1) + 1;
  const lineEndIndex = value.indexOf("\n", end);
  const lineEnd = lineEndIndex === -1 ? value.length : lineEndIndex;
  const block = value.slice(lineStart, lineEnd);
  const lines = block.split("\n");
  const nextBlock = lines.map((line) => `${prefix}${line}`).join("\n");
  const nextValue = value.slice(0, lineStart) + nextBlock + value.slice(lineEnd);

  return {
    nextValue,
    selectionStart: lineStart,
    selectionEnd: lineStart + nextBlock.length
  };
}

function applyLink(value, start, end, before, middle, placeholder) {
  const selected = value.slice(start, end) || placeholder;
  const nextValue =
    value.slice(0, start) + before + selected + middle + value.slice(end);
  const selectionStart = start + before.length;
  const selectionEnd = selectionStart + selected.length;

  return { nextValue, selectionStart, selectionEnd };
}

export default function MarkdownEditor({ value, onChange, textareaRef: externalTextareaRef }) {
  const localTextareaRef = useRef(null);
  const textareaRef = externalTextareaRef || localTextareaRef;
  const preview = useMemo(() => marked.parse(value || ""), [value]);

  const handleToolbarAction = (item) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    let result;

    if (item.mode === "wrap") {
      result = applyWrap(
        value,
        start,
        end,
        item.before,
        item.after,
        item.placeholder
      );
    }

    if (item.mode === "line-prefix") {
      result = applyLinePrefix(value, start, end, item.value);
    }

    if (item.mode === "link") {
      result = applyLink(
        value,
        start,
        end,
        item.before,
        item.middle,
        item.placeholder
      );
    }

    if (!result) return;

    onChange(result.nextValue);

    requestAnimationFrame(() => {
      textarea.focus();
      textarea.setSelectionRange(result.selectionStart, result.selectionEnd);
    });
  };

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">
          {toolbarItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleToolbarAction(item)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Markdown
          </label>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            rows={18}
            className="min-h-[420px] w-full rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm leading-7 text-slate-900 shadow-soft outline-none transition focus:border-slate-900 focus:ring-4 focus:ring-slate-900/10"
            placeholder={`# Main Heading

## Section Heading

### Small Heading

Write your content here...

- Bullet point
> Highlight an important quote
[Add a link](https://example.com)`}
          />
          <p className="text-xs text-slate-500">
            `# = H1`, `## = H2`, `### = H3`
          </p>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
          Live Preview
        </label>
        <div className="prose-preview min-h-[420px] overflow-auto rounded-[24px] border border-slate-200 bg-white px-5 py-4 text-sm text-slate-700 shadow-soft">
          <div
            className="prose prose-slate max-w-none"
            dangerouslySetInnerHTML={{ __html: preview }}
          />
        </div>
      </div>
    </div>
  );
}
