import { useEffect, useState } from "react";
import Button from "../../components/Button.jsx";
import ConfirmModal from "../../components/ConfirmModal.jsx";
import ContactForm from "../../components/forms/ContactForm.jsx";
import FormModal from "../../components/modals/FormModal.jsx";
import NotificationBanner from "../../components/notifications/NotificationBanner.jsx";
import Spinner from "../../components/Spinner.jsx";
import ContactsTable from "../../components/tables/ContactsTable.jsx";
import EmptyState from "../../components/EmptyState.jsx";
import { useToast } from "../../components/ToastProvider.jsx";
import {
  createContact,
  deleteContact,
  getContacts,
  getErrorMessage
} from "../../services/api.js";

const emptyContactForm = {
  label: "",
  value: "",
  href: ""
};

const normalizeContact = (item) => ({
  ...item,
  _id: item._id || item.id,
  label: item.label || "",
  value: item.value || "",
  href: item.href || ""
});

export default function ContactsPage() {
  const { showToast } = useToast();
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState(emptyContactForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [status, setStatus] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchContacts = async () => {
    setLoading(true);
    setStatus("");

    try {
      const response = await getContacts();
      const items = response.data || [];
      setContacts(Array.isArray(items) ? items.map(normalizeContact) : []);
    } catch (error) {
      setStatus(getErrorMessage(error, "Unable to load contacts."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const openCreate = () => {
    setForm(emptyContactForm);
    setErrors({});
    setModalOpen(true);
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.label.trim()) nextErrors.label = "Label is required.";
    if (!form.value.trim()) nextErrors.value = "Value is required.";
    if (!form.href.trim()) nextErrors.href = "Href is required.";

    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  };

  const handleCreate = async () => {
    if (!validate()) return;

    setSaving(true);
    setStatus("");

    try {
      await createContact({
        label: form.label.trim(),
        value: form.value.trim(),
        href: form.href.trim()
      });

      showToast("Contact added successfully.", "success");
      setModalOpen(false);
      fetchContacts();
    } catch (error) {
      const message = getErrorMessage(error, "Failed to add contact.");
      setStatus(message);
      showToast(message, "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete?._id) return;

    setDeleting(true);
    setStatus("");

    try {
      await deleteContact(confirmDelete._id);
      showToast("Contact deleted successfully.", "success");
      setConfirmDelete(null);
      fetchContacts();
    } catch (error) {
      const message = getErrorMessage(error, "Failed to delete contact.");
      setStatus(message);
      showToast(message, "error");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-xl font-bold">Contacts</h1>
        <Button onClick={openCreate}>Add Contact</Button>
      </div>

      <NotificationBanner tone="error" message={status} />

      {loading ? (
        <Spinner />
      ) : contacts.length ? (
        <ContactsTable contacts={contacts} onDelete={setConfirmDelete} />
      ) : (
        <EmptyState title="No contacts found" />
      )}

      <FormModal
        open={modalOpen}
        title="Add Contact"
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreate}
        loading={saving}
      >
        <ContactForm form={form} setForm={setForm} errors={errors} />
      </FormModal>

      <ConfirmModal
        open={Boolean(confirmDelete)}
        title="Delete contact?"
        onConfirm={handleDelete}
        onCancel={() => setConfirmDelete(null)}
        loading={deleting}
      />
    </div>
  );
}