import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, FileText } from 'lucide-react';
import {
  getDocuments,
  createDocument,
  updateDocument,
  deleteDocument,
} from '@/services/documentService';
import { uploadAsset } from '@/services/settingsService';
import { Badge, Button, ConfirmDialog, EmptyState, Modal } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

const DOC_CATS = ['admission', 'fees', 'examination', 'rules', 'calendar', 'grievance', 'mandatory'];
const EMPTY = {
  title: '',
  category: 'admission',
  description: '',
  file_url: '',
  academic_year: '2026-27',
  is_published: true,
};

export function DocumentsManager() {
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setItems(await getDocuments({ includeUnpublished: true }));
  };

  useEffect(() => {
    load().catch((err) => toast({ title: 'Error', description: err.message, variant: 'error' }));
  }, []);

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      toast({ title: 'PDF must be under 15 MB', variant: 'error' });
      return;
    }
    setUploading(true);
    try {
      const { publicUrl } = await uploadAsset('school-documents', file, 'policies');
      setForm((p) => ({ ...p, file_url: publicUrl }));
      toast({ title: 'PDF uploaded' });
    } catch (err) {
      toast({ title: 'Upload failed', description: err.message, variant: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateDocument(editingId, form);
        toast({ title: 'Document updated' });
      } else {
        await createDocument(form);
        toast({ title: 'Document added' });
      }
      setModalOpen(false);
      await load();
    } catch (err) {
      toast({ title: 'Save failed', description: err.message, variant: 'error' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteDocument(deleteTarget.id);
      setDeleteTarget(null);
      await load();
      toast({ title: 'Document deleted' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Documents &amp; PDFs Manager
          </h1>
          <p className="text-sm text-ink-600">
            Upload fee charts, exam rules, academic calendars, and mandatory info PDFs.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY);
            setModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Add Document
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState icon={FileText} title="No documents yet" />
      ) : (
        <div className="space-y-3">
          {items.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col gap-3 rounded-xl border border-ivory-300 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Badge variant="forest">{doc.category}</Badge>
                  <span className="text-xs text-ink-500">{doc.academic_year}</span>
                  {!doc.file_url && <Badge variant="warning">Pending PDF</Badge>}
                </div>
                <h3 className="mt-1 text-sm font-semibold text-ink-900">{doc.title}</h3>
                <p className="text-xs text-ink-600">{doc.description}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(doc.id);
                    setForm({
                      title: doc.title || '',
                      category: doc.category || 'admission',
                      description: doc.description || '',
                      file_url: doc.file_url || '',
                      academic_year: doc.academic_year || '2026-27',
                      is_published: Boolean(doc.is_published),
                    });
                    setModalOpen(true);
                  }}
                  className="rounded-lg border border-ivory-300 p-2 hover:bg-ivory-100"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(doc)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Document' : 'Add Document'}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Title *</span>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Category</span>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              >
                {DOC_CATS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Academic Year</span>
              <input
                value={form.academic_year}
                onChange={(e) => setForm((p) => ({ ...p, academic_year: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Description</span>
            <textarea
              rows={2}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">PDF File</span>
            <div className="flex gap-2">
              <input
                value={form.file_url}
                onChange={(e) => setForm((p) => ({ ...p, file_url: e.target.value }))}
                placeholder="https://..."
                className="flex-1 rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-medium hover:bg-ivory-200">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? '...' : 'Upload PDF'}
                <input type="file" accept="application/pdf" className="hidden" onChange={handleUpload} />
              </label>
            </div>
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Document"
        message={`Delete "${deleteTarget?.title}"?`}
      />
    </div>
  );
}
