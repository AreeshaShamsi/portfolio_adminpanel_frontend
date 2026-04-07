import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button.jsx";
import ConfirmModal from "../components/ConfirmModal.jsx";
import EmptyState from "../components/EmptyState.jsx";
import Pagination from "../components/Pagination.jsx";
import Spinner from "../components/Spinner.jsx";
import Table from "../components/Table.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { deleteBlog, getBlogs, getErrorMessage } from "../services/api.js";

const columns = [
  { key: "title", label: "Title" },
  { key: "slug", label: "Slug" },
  { key: "createdAt", label: "Created At" },
  { key: "actions", label: "Actions" }
];

const formatDate = (value) => {
  if (!value) return "-";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleDateString();
};

export default function Blogs() {
  const { showToast } = useToast();
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [confirmSlug, setConfirmSlug] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const totalPages = useMemo(() => {
    const computed = Math.ceil(Math.max(total, blogs.length, 1) / limit);
    return computed || 1;
  }, [total, blogs.length, limit]);

  const fetchBlogs = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getBlogs(page, limit);
      const payload = response.data;
      const items = payload.blogs || payload.data || payload.items || payload || [];
      const safeItems = Array.isArray(items) ? items : [];
      const resolvedTotal =
        payload.total ||
        payload.count ||
        payload.pagination?.total ||
        safeItems.length;
      const resolvedPage =
        payload.page || payload.currentPage || payload.pagination?.page || page;
      const resolvedTotalPages =
        payload.totalPages ||
        payload.pagination?.totalPages ||
        Math.max(1, Math.ceil(resolvedTotal / limit));

      if (resolvedPage > resolvedTotalPages && resolvedTotalPages > 0) {
        setPage(resolvedTotalPages);
        return;
      }

      setBlogs(safeItems);
      setTotal(resolvedTotal);

      if (!safeItems.length && resolvedPage > 1) {
        setPage(Math.max(1, resolvedPage - 1));
      }
    } catch (err) {
      setError(getErrorMessage(err, "Unable to load blogs. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  const handleDelete = async () => {
    if (!confirmSlug) return;

    setDeleting(true);
    try {
      await deleteBlog(confirmSlug);
      setConfirmSlug(null);
      showToast("Blog deleted successfully.", "success");
      await fetchBlogs();
    } catch (err) {
      const message = getErrorMessage(err, "Delete failed. Please try again.");
      setError(message);
      showToast(message, "error");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[28px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Content
          </p>
          <h1 className="mt-2 font-display text-2xl font-semibold text-slate-900">
            Blogs
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Browse every post, monitor metadata quality, and manage publishing changes.
          </p>
        </div>
        <Button as={Link} to="/admin/create" size="lg">
          Create Blog
        </Button>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="flex items-center gap-3 rounded-[28px] border border-white/70 bg-white p-6 shadow-soft">
          <Spinner className="h-5 w-5 text-slate-500" />
          <p className="text-sm text-slate-500">Loading blogs...</p>
        </div>
      ) : !blogs.length ? (
        <EmptyState
          title="No blogs found"
          description="Start your content pipeline by creating the first article for this admin workspace."
          action={
            <Button as={Link} to="/admin/create" size="lg">
              Create your first blog
            </Button>
          }
        />
      ) : (
        <>
          <Table columns={columns}>
            {blogs.map((blog, index) => (
              <tr
                key={blog.slug}
                className={`text-sm text-slate-700 transition hover:bg-slate-50 ${
                  index % 2 === 0 ? "bg-white" : "bg-slate-50/50"
                }`}
              >
                <td className="px-6 py-4">
                  <p className="font-semibold text-slate-900">{blog.title}</p>
                  <p className="text-xs text-slate-500">
                    {blog.metaTitle || "No meta title"}
                  </p>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500">{blog.slug}</td>
                <td className="px-6 py-4 text-xs text-slate-500">
                  {formatDate(blog.createdAt)}
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      as={Link}
                      to={`/admin/edit/${blog.slug}`}
                      variant="secondary"
                      size="sm"
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      onClick={() => setConfirmSlug(blog.slug)}
                      variant="danger"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </Table>

          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={(next) => setPage(next)}
          />
        </>
      )}

      <ConfirmModal
        open={Boolean(confirmSlug)}
        title="Delete blog?"
        description="This action permanently removes the article from the system."
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmSlug(null)}
        loading={deleting}
      />
    </div>
  );
}
