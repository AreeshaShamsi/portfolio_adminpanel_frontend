import { useState, useEffect, useCallback } from "react";
import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
  getErrorMessage,
} from "../../services/api.js";

const initialForm = {
  index: "",
  title: "",
  category: "",
  img: "",
  imgAlt: "",
  problem: "",
  approach: "",
  tools: "",
  results: [
    { stat: "", label: "" },
    { stat: "", label: "" },
    { stat: "", label: "" },
  ],
};

// ─── Toast ─────────────────────────────────────────────────────────────────────
function Toast({ message, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 2800);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors =
    type === "success"
      ? "bg-black text-white"
      : type === "error"
      ? "bg-red-600 text-white"
      : "bg-gray-800 text-white";

  return (
    <div
      className={`fixed bottom-6 right-6 z-[200] flex items-center gap-3 px-5 py-3 rounded-sm shadow-lg text-sm font-medium tracking-wide animate-slide-up ${colors}`}
    >
      {type === "success" && (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="7" stroke="white" strokeWidth="1.2" />
          <path
            d="M5 8l2 2 4-4"
            stroke="white"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {message}
    </div>
  );
}

// ─── Delete Modal ──────────────────────────────────────────────────────────────
function DeleteModal({ project, onConfirm, onCancel, loading }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/30 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-sm w-full max-w-sm shadow-2xl">
        <div className="p-8 text-center">
          <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center mx-auto mb-5">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M10 6v4M10 14h.01M19 10A9 9 0 1 1 1 10a9 9 0 0 1 18 0Z"
                stroke="#ef4444"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h3 className="text-base font-semibold text-gray-900 mb-2">
            Delete Project
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed mb-1">
            You're about to delete
          </p>
          <p className="text-sm font-semibold text-gray-900 mb-5">
            "{project?.title}"
          </p>
          <p className="text-xs text-gray-400 mb-8">
            This action cannot be undone.
          </p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 px-4 py-2.5 text-sm border border-gray-200 text-gray-600 rounded-sm hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              disabled={loading}
              className="flex-1 px-4 py-2.5 text-sm bg-red-600 text-white rounded-sm hover:bg-red-700 transition-colors disabled:opacity-50"
            >
              {loading ? "Deleting…" : "Delete"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── View Modal ────────────────────────────────────────────────────────────────
function ViewModal({ project, onClose, onEdit }) {
  if (!project) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/30 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-sm w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-0.5">
              {project.index}
            </p>
            <h2 className="text-base font-semibold text-gray-900">
              {project.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-sm hover:bg-gray-50 text-gray-400 hover:text-gray-700 transition-colors text-lg"
          >
            ×
          </button>
        </div>

        {/* Image */}
        {project.img && (
          <div className="relative h-48 overflow-hidden bg-gray-100">
            <img
              src={project.img}
              alt={project.imgAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <span className="absolute bottom-3 left-5 text-xs text-white/80 tracking-widest font-mono">
              {project.category}
            </span>
          </div>
        )}

        {/* Stats */}
        {project.results?.length > 0 && (
          <div
            className="grid divide-x divide-gray-100 border-b border-gray-100"
            style={{
              gridTemplateColumns: `repeat(${project.results.length}, 1fr)`,
            }}
          >
            {project.results.map((r, i) => (
              <div key={i} className="px-5 py-4">
                <p className="text-2xl font-semibold text-gray-900 font-mono">
                  {r.stat}
                </p>
                <p className="text-xs text-gray-400 mt-0.5">{r.label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Content */}
        <div className="p-6 grid grid-cols-2 gap-6">
          <div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-2">
              Problem
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div>
            <p className="text-[9px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-2">
              Approach
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              {project.approach}
            </p>
          </div>
        </div>

        {project.tools?.length > 0 && (
          <div className="px-6 pb-6">
            <p className="text-[9px] tracking-[0.2em] uppercase text-gray-400 font-medium mb-3">
              Tools
            </p>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((t) => (
                <span
                  key={t}
                  className="text-xs border border-gray-200 text-gray-600 px-3 py-1 rounded-sm font-mono tracking-wide"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border border-gray-200 text-gray-600 rounded-sm hover:bg-gray-50 transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              onClose();
              onEdit(project);
            }}
            className="px-4 py-2 text-sm bg-black text-white rounded-sm hover:bg-gray-800 transition-colors"
          >
            Edit Project
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Form Modal ────────────────────────────────────────────────────────────────
function FormModal({ mode, project, onClose, onSave, loading }) {
  const [form, setForm] = useState(
    project
      ? {
          ...project,
          tools: Array.isArray(project.tools)
            ? project.tools.join(", ")
            : project.tools,
        }
      : initialForm
  );

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const setResult = (i, key, val) => {
    const results = [...form.results];
    results[i] = { ...results[i], [key]: val };
    setForm((f) => ({ ...f, results }));
  };

  const addResult = () =>
    setForm((f) => ({
      ...f,
      results: [...f.results, { stat: "", label: "" }],
    }));

  const removeResult = (i) =>
    setForm((f) => ({
      ...f,
      results: f.results.filter((_, idx) => idx !== i),
    }));

  const handleSubmit = () => {
    if (!form.title.trim() || !form.index.trim()) {
      alert("Index and Title are required.");
      return;
    }
    const payload = {
      ...form,
      tools: form.tools
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      results: form.results.filter((r) => r.stat || r.label),
    };
    onSave(payload);
  };

  const inputCls =
    "w-full border border-gray-200 rounded-sm px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-300 focus:outline-none focus:border-gray-400 transition-colors bg-white";
  const labelCls =
    "block text-[10px] tracking-[0.18em] uppercase text-gray-400 font-medium mb-1.5";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/30 backdrop-blur-sm">
      <div className="bg-white border border-gray-200 rounded-sm w-full max-w-xl shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-100 px-6 py-4 flex items-center justify-between flex-shrink-0">
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              {mode === "create" ? "Add Project" : "Edit Project"}
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {mode === "create"
                ? "Fill in the project details below"
                : "Update the project details"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center border border-gray-200 rounded-sm hover:bg-gray-50 text-gray-400 hover:text-gray-700 transition-colors text-lg"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-6 flex flex-col gap-4 flex-1">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Index</label>
              <input
                className={inputCls}
                placeholder="01"
                value={form.index}
                onChange={(e) => set("index", e.target.value)}
              />
            </div>
            <div>
              <label className={labelCls}>Title</label>
              <input
                className={inputCls}
                placeholder="Project Name"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Category</label>
            <input
              className={inputCls}
              placeholder="B2B · SaaS · FinTech"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Image URL</label>
              <input
                className={inputCls}
                placeholder="https://..."
                value={form.img}
                onChange={(e) => set("img", e.target.value)}
              />
            </div>
            <div>
              <label className={labelCls}>Image Alt</label>
              <input
                className={inputCls}
                placeholder="Description"
                value={form.imgAlt}
                onChange={(e) => set("imgAlt", e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Problem</label>
            <textarea
              className={`${inputCls} resize-none`}
              rows={3}
              placeholder="Describe the problem..."
              value={form.problem}
              onChange={(e) => set("problem", e.target.value)}
            />
          </div>

          <div>
            <label className={labelCls}>Approach</label>
            <textarea
              className={`${inputCls} resize-none`}
              rows={3}
              placeholder="Describe your approach..."
              value={form.approach}
              onChange={(e) => set("approach", e.target.value)}
            />
          </div>

          <div>
            <label className={labelCls}>Tools (comma separated)</label>
            <input
              className={inputCls}
              placeholder="Figma, Notion, Maze"
              value={form.tools}
              onChange={(e) => set("tools", e.target.value)}
            />
          </div>

          {/* Results */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className={labelCls} style={{ marginBottom: 0 }}>
                Results
              </label>
              <button
                onClick={addResult}
                className="text-[10px] tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors"
              >
                + Add
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {form.results.map((r, i) => (
                <div
                  key={i}
                  className="grid gap-2 items-center"
                  style={{ gridTemplateColumns: "1fr 1fr 28px" }}
                >
                  <input
                    className={inputCls}
                    placeholder="Stat e.g. 40%"
                    value={r.stat}
                    onChange={(e) => setResult(i, "stat", e.target.value)}
                  />
                  <input
                    className={inputCls}
                    placeholder="Label e.g. faster"
                    value={r.label}
                    onChange={(e) => setResult(i, "label", e.target.value)}
                  />
                  <button
                    onClick={() => removeResult(i)}
                    className="flex items-center justify-center w-7 h-7 rounded-sm border border-gray-200 text-gray-300 hover:border-red-200 hover:text-red-400 transition-colors text-base"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 px-6 py-4 flex justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm border border-gray-200 text-gray-600 rounded-sm hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-5 py-2.5 text-sm bg-black text-white rounded-sm hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading && (
              <svg
                className="animate-spin"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <circle
                  cx="7"
                  cy="7"
                  r="5.5"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeDasharray="8 6"
                />
              </svg>
            )}
            {loading
              ? "Saving…"
              : mode === "create"
              ? "Create Project"
              : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ label, value, icon }) {
  return (
    <div className="bg-white border border-gray-200 rounded-sm p-5">
      <div className="flex items-start justify-between mb-3">
        <span className="text-[9px] tracking-[0.22em] uppercase text-gray-400 font-medium">
          {label}
        </span>
        <span className="text-gray-300">{icon}</span>
      </div>
      <p className="text-3xl font-semibold text-gray-900 font-mono">{value}</p>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function ProjectPage() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [modal, setModal] = useState(null); // null | 'create' | 'edit' | 'view' | 'delete'
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
  }, []);

  // ── Fetch all ──
  const fetchProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getProjects();
      setProjects(res.data.data || []);
    } catch (err) {
      showToast(getErrorMessage(err, "Failed to fetch projects"), "error");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // ── Create ──
  const handleCreate = async (payload) => {
    setSaving(true);
    try {
      const res = await createProject(payload);
      setProjects((prev) => [...prev, res.data.data]);
      setModal(null);
      showToast("Project created successfully");
    } catch (err) {
      showToast(getErrorMessage(err, "Failed to create project"), "error");
    } finally {
      setSaving(false);
    }
  };

  // ── Update ──
  const handleUpdate = async (payload) => {
    setSaving(true);
    try {
      const res = await updateProject(selected._id, payload);
      setProjects((prev) =>
        prev.map((p) => (p._id === selected._id ? res.data.data : p))
      );
      setModal(null);
      showToast("Project updated successfully");
    } catch (err) {
      showToast(getErrorMessage(err, "Failed to update project"), "error");
    } finally {
      setSaving(false);
    }
  };

  // ── Delete ──
  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteProject(selected._id);
      setProjects((prev) => prev.filter((p) => p._id !== selected._id));
      setModal(null);
      showToast("Project deleted");
    } catch (err) {
      showToast(getErrorMessage(err, "Failed to delete project"), "error");
    } finally {
      setDeleting(false);
    }
  };

  const filtered = projects.filter(
    (p) =>
      p.title?.toLowerCase().includes(search.toLowerCase()) ||
      p.category?.toLowerCase().includes(search.toLowerCase())
  );

  const uniqueCategories = new Set(projects.map((p) => p.category)).size;
  const uniqueTools = new Set(projects.flatMap((p) => p.tools || [])).size;

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');
        * { font-family: 'DM Sans', sans-serif; }
        .font-mono { font-family: 'DM Mono', monospace !important; }
        @keyframes slide-up { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        .animate-slide-up { animation: slide-up 0.3s ease forwards; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #ddd; border-radius: 2px; }
      `}</style>

      {/* Topbar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-7 h-7 bg-black rounded-sm flex items-center justify-center">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="1" width="5" height="5" fill="white" rx="0.5" />
                <rect x="8" y="1" width="5" height="5" fill="white" rx="0.5" />
                <rect x="1" y="8" width="5" height="5" fill="white" rx="0.5" />
                <rect x="8" y="8" width="5" height="5" fill="white" rx="0.5" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-gray-900 tracking-wide">
                Projects
              </h1>
              <p className="text-[10px] text-gray-400 tracking-widest uppercase">
                Portfolio CMS
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              setSelected(null);
              setModal("create");
            }}
            className="flex items-center gap-2 bg-black text-white text-xs font-medium tracking-wider px-4 py-2.5 rounded-sm hover:bg-gray-800 transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M6 1v10M1 6h10"
                stroke="white"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>
            Add Project
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatCard
            label="Total Projects"
            value={projects.length}
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="1" width="6" height="6" rx="1" stroke="#d1d5db" strokeWidth="1.2" />
                <rect x="9" y="1" width="6" height="6" rx="1" stroke="#d1d5db" strokeWidth="1.2" />
                <rect x="1" y="9" width="6" height="6" rx="1" stroke="#d1d5db" strokeWidth="1.2" />
                <rect x="9" y="9" width="6" height="6" rx="1" stroke="#d1d5db" strokeWidth="1.2" />
              </svg>
            }
          />
          <StatCard
            label="Categories"
            value={uniqueCategories}
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6.5" stroke="#d1d5db" strokeWidth="1.2" />
                <path d="M8 4v4l3 3" stroke="#d1d5db" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            }
          />
          <StatCard
            label="Tools Used"
            value={uniqueTools}
            icon={
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 4h12M2 8h8M2 12h5" stroke="#d1d5db" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            }
          />
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-sm">
          {/* Table header bar */}
          <div className="border-b border-gray-100 px-5 py-4 flex items-center justify-between">
            <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400 font-medium">
              All Projects ({filtered.length})
            </span>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <circle cx="6" cy="6" r="4.5" stroke="#d1d5db" strokeWidth="1.2" />
                <path d="M9.5 9.5L12 12" stroke="#d1d5db" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Search projects…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-sm bg-gray-50 focus:outline-none focus:border-gray-400 focus:bg-white w-52 transition-all placeholder:text-gray-300"
              />
            </div>
          </div>

          {/* States */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="inline-block w-6 h-6 border-2 border-gray-200 border-t-gray-800 rounded-full animate-spin" />
              <p className="text-xs text-gray-400 mt-3 tracking-widest uppercase">
                Loading projects…
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-12 h-12 border border-dashed border-gray-200 rounded-sm flex items-center justify-center mx-auto mb-4">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4v12M4 10h12" stroke="#d1d5db" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-sm text-gray-400">No projects found</p>
              <p className="text-xs text-gray-300 mt-1">
                Try adjusting your search or add a new project
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    {["#", "Project", "Category", "Tools", "Results", "Actions"].map((h) => (
                      <th
                        key={h}
                        className="text-left text-[9px] tracking-[0.18em] uppercase text-gray-400 font-medium px-5 py-3"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p, idx) => (
                    <tr
                      key={p._id}
                      className="border-b border-gray-50 hover:bg-gray-50/70 transition-colors group"
                    >
                      <td className="px-5 py-4">
                        <span className="text-xs text-gray-300 font-mono border border-gray-100 bg-gray-50 px-2 py-0.5 rounded-sm">
                          {p.index || String(idx + 1).padStart(2, "0")}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {p.img && (
                            <img
                              src={p.img}
                              alt={p.imgAlt}
                              className="w-9 h-9 object-cover rounded-sm border border-gray-100 flex-shrink-0"
                            />
                          )}
                          <span className="text-sm font-medium text-gray-900">
                            {p.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs text-gray-500">{p.category}</span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1">
                          {(p.tools || []).slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className="text-[10px] font-mono border border-gray-200 text-gray-500 px-2 py-0.5 rounded-sm"
                            >
                              {t}
                            </span>
                          ))}
                          {(p.tools || []).length > 2 && (
                            <span className="text-[10px] font-mono border border-gray-200 text-gray-400 px-2 py-0.5 rounded-sm">
                              +{p.tools.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="text-xs text-gray-400">
                          {(p.results || []).length} metrics
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => { setSelected(p); setModal("view"); }}
                            className="text-[10px] tracking-widest uppercase border border-gray-200 text-gray-600 px-3 py-1.5 rounded-sm hover:bg-gray-50 hover:border-gray-300 transition-all"
                          >
                            View
                          </button>
                          <button
                            onClick={() => { setSelected(p); setModal("edit"); }}
                            className="text-[10px] tracking-widest uppercase border border-gray-200 text-gray-600 px-3 py-1.5 rounded-sm hover:bg-gray-50 hover:border-gray-300 transition-all"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => { setSelected(p); setModal("delete"); }}
                            className="text-[10px] tracking-widest uppercase border border-gray-200 text-gray-400 px-3 py-1.5 rounded-sm hover:border-red-200 hover:text-red-500 hover:bg-red-50 transition-all"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Table footer */}
          {!loading && filtered.length > 0 && (
            <div className="px-5 py-3 border-t border-gray-50 flex items-center justify-between">
              <p className="text-[10px] text-gray-400">
                Showing {filtered.length} of {projects.length} projects
              </p>
              <button
                onClick={fetchProjects}
                className="text-[10px] tracking-widest uppercase text-gray-400 hover:text-gray-700 transition-colors flex items-center gap-1.5"
              >
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <path d="M10 5.5A4.5 4.5 0 1 1 5.5 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <path d="M5.5 1L8 3.5l-2.5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Refresh
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Modals */}
      {modal === "create" && (
        <FormModal
          mode="create"
          project={null}
          onClose={() => setModal(null)}
          onSave={handleCreate}
          loading={saving}
        />
      )}
      {modal === "edit" && selected && (
        <FormModal
          mode="edit"
          project={selected}
          onClose={() => setModal(null)}
          onSave={handleUpdate}
          loading={saving}
        />
      )}
      {modal === "view" && selected && (
        <ViewModal
          project={selected}
          onClose={() => setModal(null)}
          onEdit={(p) => { setSelected(p); setModal("edit"); }}
        />
      )}
      {modal === "delete" && selected && (
        <DeleteModal
          project={selected}
          onConfirm={handleDelete}
          onCancel={() => setModal(null)}
          loading={deleting}
        />
      )}

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}