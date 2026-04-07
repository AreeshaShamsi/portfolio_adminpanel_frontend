import Button from "./Button.jsx";

export default function Pagination({ page, totalPages, onPageChange }) {
  const canPrev = page > 1;
  const canNext = page < totalPages;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1).filter(
    (value) => value === 1 || value === totalPages || Math.abs(value - page) <= 1
  );

  const dedupedPages = pages.filter(
    (value, index) => index === 0 || value !== pages[index - 1]
  );

  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-white/70 bg-white/80 px-4 py-3 shadow-soft">
      <p className="text-sm text-slate-500">
        Page <span className="font-semibold text-slate-900">{page}</span> of{" "}
        <span className="font-semibold text-slate-900">{totalPages}</span>
      </p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => onPageChange(page - 1)}
          disabled={!canPrev}
        >
          Previous
        </Button>
        {dedupedPages.map((value, index) => {
          const previous = dedupedPages[index - 1];
          const showGap = previous && value - previous > 1;

          return (
            <span key={value} className="contents">
              {showGap ? <span className="px-1 text-sm text-slate-400">...</span> : null}
              <button
                type="button"
                onClick={() => onPageChange(value)}
                className={`h-10 min-w-10 rounded-xl px-3 text-xs font-semibold transition ${
                  value === page
                    ? "bg-slate-950 text-white shadow-soft"
                    : "bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {value}
              </button>
            </span>
          );
        })}
        <Button
          type="button"
          size="sm"
          onClick={() => onPageChange(page + 1)}
          disabled={!canNext}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
