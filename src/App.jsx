import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Blogs from "./pages/Blogs.jsx";
import CreateBlog from "./pages/CreateBlog.jsx";
import EditBlog from "./pages/EditBlog.jsx";
import HeroPage from "./pages/hero/HeroPage.jsx";
import SkillsPage from "./pages/skills/SkillsPage.jsx";
import AboutPage from "./pages/about/AboutPage.jsx";
import ContactsPage from "./pages/contacts/ContactsPage.jsx";
import ProjectPage from "./pages/project/ProjectPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin" replace />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="blogs" element={<Blogs />} />
        <Route path="create" element={<CreateBlog />} />
        <Route path="edit/:slug" element={<EditBlog />} />
        <Route path="hero" element={<HeroPage />} />
        <Route path="skills" element={<SkillsPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contacts" element={<ContactsPage />} />
        <Route path="projects" element={<ProjectPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  );
}
