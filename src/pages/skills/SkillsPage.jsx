import { useEffect, useState } from "react";
import Button from "../../components/Button.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import SkillForm from "../../components/forms/SkillForm.jsx";
import FormModal from "../../components/modals/FormModal.jsx";
import NotificationBanner from "../../components/notifications/NotificationBanner.jsx";
import Spinner from "../../components/Spinner.jsx";
import SkillsTable from "../../components/tables/SkillsTable.jsx";
import { useToast } from "../../components/ToastProvider.jsx";
import {
  createSkill,
  deleteSkill,
  getErrorMessage,
  getSkills,
  updateSkill,
} from "../../services/api.js";

const emptySkillForm = {
  name: "",
  order: "",
  points: [""],
};

export default function SkillsPage() {
  const { showToast } = useToast();

  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(emptySkillForm);
  const [errors, setErrors] = useState({});
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [status, setStatus] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(null);

  // ✅ FETCH
  const fetchSkills = async () => {
    setLoading(true);
    setStatus("");

    try {
      const res = await getSkills();

      const mapped = res.data.map((item, index) => ({
        _id: item._id,
        name: item.title,
        order: item.order ?? index + 1,
        points: Array.isArray(item.points) ? item.points : [],
      }));

      setSkills(mapped);
    } catch (error) {
      setStatus(getErrorMessage(error, "Unable to load skills."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // ✅ OPEN CREATE
  const openCreate = () => {
    setSelectedSkill(null);
    setForm(emptySkillForm);
    setErrors({});
    setModalOpen(true);
  };

  // ✅ OPEN EDIT
  const openEdit = (skill) => {
    setSelectedSkill(skill);
    setForm({
      name: skill.name,
      order: skill.order,
      points: skill.points.length ? skill.points : [""],
    });
    setErrors({});
    setModalOpen(true);
  };

  // ✅ VALIDATE
  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Skill name required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  // ✅ SAVE (CREATE + UPDATE)
  const handleSave = async () => {
    if (!validate()) return;

    setSaving(true);
    setStatus("");

    try {
      const payload = {
        title: form.name.trim(), // 🔥 MATCH BACKEND
        order: form.order === "" ? undefined : Number(form.order),
        points: form.points.map((p) => p.trim()).filter(Boolean),
      };

      if (selectedSkill?._id) {
        await updateSkill(selectedSkill._id, payload);
        showToast("Skill updated", "success");
      } else {
        await createSkill(payload);
        showToast("Skill created", "success");
      }

      setModalOpen(false);
      fetchSkills();
    } catch (error) {
      const msg = getErrorMessage(error, "Save failed");
      setStatus(msg);
      showToast(msg, "error");
    } finally {
      setSaving(false);
    }
  };

  // ✅ DELETE
  const handleDelete = async () => {
    if (!confirmDelete?._id) return;

    setDeleting(true);

    try {
      await deleteSkill(confirmDelete._id);
      showToast("Deleted successfully", "success");
      setConfirmDelete(null);
      fetchSkills();
    } catch (error) {
      const msg = getErrorMessage(error, "Delete failed");
      setStatus(msg);
      showToast(msg, "error");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between bg-white p-6 rounded-xl shadow">
        <div>
          <h1 className="text-xl font-bold">Skills</h1>
          <p className="text-sm text-gray-500">
            Manage your portfolio skills
          </p>
        </div>
        <Button onClick={openCreate}>Add Skill</Button>
      </div>

      <NotificationBanner tone="error" message={status} />

      {/* CONTENT */}
      {loading ? (
        <Spinner />
      ) : skills.length ? (
        <SkillsTable
          skills={skills}
          onEdit={openEdit}
          onDelete={setConfirmDelete}
        />
      ) : (
        <EmptyState
          title="No skills found"
          action={<Button onClick={openCreate}>Create Skill</Button>}
        />
      )}

      {/* FORM MODAL */}
      <FormModal
        open={modalOpen}
        title={selectedSkill ? "Edit Skill" : "Create Skill"}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSave}
        loading={saving}
      >
        <SkillForm form={form} setForm={setForm} errors={errors} />
      </FormModal>

      {/* DELETE MODAL */}
      <ConfirmModal
        open={!!confirmDelete}
        title="Delete skill?"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
        loading={deleting}
      />
    </div>
  );
}