import axios from "axios";

const BASE_URL =
  (typeof process !== "undefined" ? process.env?.REACT_APP_API_URL : "") ||
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000";

const api = axios.create({
  baseURL: BASE_URL.replace(/\/$/, ""),
  timeout: 15000,
});

// ✅ KEEP ONLY THIS ONE
export function getErrorMessage(
  error,
  fallback = "Something went wrong. Please try again."
) {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.response?.data?.error) return error.response.data.error;
  if (error?.message === "Network Error") {
    return "Unable to reach the server. Check that the API is running.";
  }
  return fallback;
}

// ---------------- BLOG ----------------
export const getBlogs = (page = 1, limit = 10) =>
  api.get("/api/blogs", { params: { page, limit } });

export const getBlog = (slug) => api.get(`/api/blogs/${slug}`);
export const createBlog = (data) => api.post("/api/blogs", data);
export const updateBlog = (slug, data) => api.put(`/api/blogs/${slug}`, data);
export const deleteBlog = (slug) => api.delete(`/api/blogs/${slug}`);

// ---------------- ABOUT ----------------
export const getAbout = () => api.get("/about");
export const saveAbout = (data) => api.put("/about", data);

// ---------------- HERO ----------------
export const getHero = () => api.get("/hero");

export const createHero = (formData) =>
  api.post("/hero", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const updateHero = (id, formData) =>
  api.put(`/hero/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// ---------------- SKILLS ----------------
export const getSkills = () => api.get("skill");

export const createSkill = (data) =>
  api.post("/skill", data);

export const updateSkill = (id, data) =>
  api.put(`/skill/${id}`, data);

export const deleteSkill = (id) =>
  api.delete(`/skill/${id}`);

// ---------------- CONTACT ----------------
export const getContacts = () => api.get("/contact");
export const createContact = (data) => api.post("/contact", data);
export const deleteContact = (id) => api.delete(`/contact/${id}`);


// ---------------- PROJECTS ----------------
export const getProjects = () => api.get("/projects");
export const getProject = (id) => api.get(`/projects/${id}`);
export const createProject = (data) => api.post("/projects", data);
export const updateProject = (id, data) => api.put(`projects/${id}`, data);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

export default api;