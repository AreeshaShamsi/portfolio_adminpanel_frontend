import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 15000
});

export function getErrorMessage(error, fallback = "Something went wrong. Please try again.") {
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  if (error?.response?.data?.error) {
    return error.response.data.error;
  }

  if (error?.message === "Network Error") {
    return "Unable to reach the server. Check that the API is running.";
  }

  return fallback;
}

export const getBlogs = (page = 1, limit = 10) =>
  api.get("/blogs", { params: { page, limit } });

export const getBlog = (slug) => api.get(`/blogs/${slug}`);

export const createBlog = (data) => api.post("/blogs", data);

export const updateBlog = (slug, data) => api.put(`/blogs/${slug}`, data);

export const deleteBlog = (slug) => api.delete(`/blogs/${slug}`);

export default api;
