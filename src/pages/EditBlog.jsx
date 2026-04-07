import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BlogForm from "../components/BlogForm.jsx";
import Spinner from "../components/Spinner.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { getBlog, getErrorMessage, updateBlog } from "../services/api.js";

export default function EditBlog() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [blog, setBlog] = useState(null);

  const fetchBlog = async () => {
    setLoading(true);
    setStatus("");

    try {
      const response = await getBlog(slug);
      const payload = response.data;
      setBlog(payload.blog || payload.data || payload);
    } catch (err) {
      setStatus(getErrorMessage(err, "Failed to load blog."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, [slug]);

  const handleSubmit = async (payload) => {
    setSaving(true);
    setStatus("");

    try {
      const response = await updateBlog(slug, payload);
      const updatedBlog = response?.data?.blog || response?.data?.data || response?.data;
      const nextSlug = updatedBlog?.slug || payload.slug;

      showToast("Blog updated successfully.", "success");

      if (nextSlug && nextSlug !== slug) {
        navigate(`/admin/edit/${nextSlug}`, { replace: true });
        return;
      }

      fetchBlog();
    } catch (err) {
      const message = getErrorMessage(err, "Failed to update blog. Please try again.");
      setStatus(message);
      showToast(message, "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          Edit Post
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-slate-900">
          Edit Blog
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Update article content, metadata, and preview output without leaving the editor.
        </p>
      </div>

      {status ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
          {status}
        </div>
      ) : null}

      {loading ? (
        <div className="flex items-center gap-3 rounded-[28px] border border-white/70 bg-white p-6 shadow-soft">
          <Spinner className="h-5 w-5 text-slate-500" />
          <p className="text-sm text-slate-500">Loading blog...</p>
        </div>
      ) : blog ? (
        <BlogForm
          initialData={blog}
          onSubmit={handleSubmit}
          submitLabel="Update Blog"
          loading={saving}
        />
      ) : null}
    </div>
  );
}
