import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/admin", accent: "bg-sky-500" },
  { label: "Blogs", to: "/admin/blogs", accent: "bg-emerald-500" },
  { label: "Create Blog", to: "/admin/create", accent: "bg-amber-500" }
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      />
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-72 flex-col border-r border-white/10 bg-slate-950 text-white shadow-soft transition-transform md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-white/10 px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-lg font-semibold">Healzy Admin</p>
              <p className="text-xs text-slate-400">Content operations suite</p>
            </div>
            <button
              type="button"
              className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-slate-300 md:hidden"
              onClick={onClose}
            >
              Close
            </button>
          </div>
          <div className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Workspace
            </p>
            <p className="mt-2 text-sm font-semibold text-white">
              Blog publishing pipeline
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-400">
              Manage article content, metadata, and content hygiene from one place.
            </p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6">
          <p className="px-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Navigation
          </p>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/admin"}
              className={({ isActive }) =>
                `mt-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-white text-slate-950 shadow-lift"
                    : "text-slate-300 hover:bg-white/5"
                }`
              }
            >
              <span className={`h-2.5 w-2.5 rounded-full ${item.accent}`} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto px-6 pb-6 text-xs text-slate-400">
          <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-4">
            <p className="font-semibold text-white">Status</p>
            <p className="mt-1 leading-5">
              Ready for content updates and SEO maintenance.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
