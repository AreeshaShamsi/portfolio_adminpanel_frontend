import { NavLink } from "react-router-dom";

const navItems = [
  { label: "Dashboard", to: "/admin", accent: "bg-sky-500" },
  { label: "Blogs", to: "/admin/blogs", accent: "bg-cyan-500" },
  { label: "Create Blog", to: "/admin/create", accent: "bg-blue-500" },
  { label: "Hero", to: "/admin/hero", accent: "bg-indigo-500" },
  { label: "About", to: "/admin/about", accent: "bg-amber-500" },
  { label: "Skills", to: "/admin/skills", accent: "bg-emerald-500" },
  { label: "Contacts", to: "/admin/contacts", accent: "bg-rose-500" },
  { label: "Projects", to: "/admin/projects", accent: "bg-green-500" }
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
              <p className="font-display text-lg font-semibold">Portfolio Admin</p>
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
          
        </div>
      </aside>
    </>
  );
}
