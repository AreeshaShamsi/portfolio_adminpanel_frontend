export default function Topbar({ onMenu, title, description }) {
  return (
    <header className="sticky top-0 z-30 border-b border-white/60 bg-white/75 px-4 py-4 backdrop-blur-xl md:px-8 lg:px-10">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onMenu}
            className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-soft md:hidden"
            aria-label="Open sidebar"
          >
            Menu
          </button>
          <div>
           
            <h1 className="mt-1 font-display text-xl font-semibold text-slate-950 md:text-2xl">
              {title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">{description}</p>
          </div>
        </div>
        <div className="hidden items-center gap-3 md:flex">
         
          <div className="h-10 w-10 rounded-2xl bg-slate-950 text-center text-xs font-semibold leading-10 text-white">
            PA
          </div>
        </div>
      </div>
    </header>
  );
}
