import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BlogForm from "../components/BlogForm.jsx";
import { useToast } from "../components/ToastProvider.jsx";
import { createBlog, getErrorMessage } from "../services/api.js";

export default function CreateBlog() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (payload) => {
    setLoading(true);

    try {
      const response = await createBlog(payload);
      const nextSlug =
        response?.data?.blog?.slug || response?.data?.slug || payload.slug;

      showToast("Blog created successfully.", "success");
      navigate(nextSlug ? `/admin/edit/${nextSlug}` : "/admin/blogs", {
        replace: true
      });
    } catch (err) {
      showToast(
        getErrorMessage(err, "Failed to create blog. Please try again."),
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-white/70 bg-white/80 px-6 py-5 shadow-soft">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
          New Post
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-slate-900">
          Create Blog
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Draft a new post, review the preview, and publish with complete SEO metadata.
        </p>
      </div>

      <BlogForm
        onSubmit={handleSubmit}
        submitLabel="Publish Blog"
        loading={loading}
      />
    </div>
  );
}
