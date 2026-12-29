import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, Bell } from 'lucide-react';
import { getNotices, createNotice, updateNotice, deleteNotice } from '@/services/noticeService';
import { getCampuses } from '@/services/campusService';
import { uploadAsset } from '@/services/settingsService';
import { Badge, Button, ConfirmDialog, EmptyState, Modal } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

const EMPTY = {
  title: '',
  content: '',
  campus_id: '',
  category: 'Announcement',
  attachment_url: '',
  is_pinned: false,
  show_in_ticker: true,
  publish_date: new Date().toISOString().slice(0, 10),
  expiry_date: '',
  is_published: true,
};

export function NoticesManager() {
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    const [n, c] = await Promise.all([
      getNotices({ includeUnpublished: true }),
      getCampuses({ includeInactive: true }),
    ]);
    setItems(n);
    setCampuses(c);
  };

  useEffect(() => {
    load().catch((err) => toast({ title: 'Error', description: err.message, variant: 'error' }));
  }, []);

  const handleUploadPdf = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      toast({ title: 'File must be under 10 MB', variant: 'error' });
      return;
    }
    setUploading(true);
    try {
      const { publicUrl } = await uploadAsset('school-documents', file, 'notices');
      setForm((p) => ({ ...p, attachment_url: publicUrl }));
      toast({ title: 'PDF uploaded' });
    } catch (err) {
      toast({ title: 'Upload failed', description: err.message, variant: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      campus_id: form.campus_id || null,
      expiry_date: form.expiry_date || null,
    };
    try {
      if (editingId) {
        await updateNotice(editingId, payload);
        toast({ title: 'Notice updated' });
      } else {
        await createNotice(payload);
        toast({ title: 'Notice created' });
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
      await deleteNotice(deleteTarget.id);
      setDeleteTarget(null);
      await load();
      toast({ title: 'Notice deleted' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Notices &amp; Live Ticker
          </h1>
          <p className="text-sm text-ink-600">
            Toggle “Show in ticker” to feature announcements in the top website bar.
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
          Add Notice
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState icon={Bell} title="No notices yet" description="Create your first announcement." />
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div
              key={n.id}
              className="flex flex-col gap-3 rounded-xl border border-ivory-300 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <Badge variant="forest">{n.category}</Badge>
                  {n.show_in_ticker && <Badge variant="gold">Ticker</Badge>}
                  {n.is_pinned && <Badge variant="success">Pinned</Badge>}
                  {!n.is_published && <Badge variant="warning">Draft</Badge>}
                </div>
                <h3 className="text-sm font-semibold text-ink-900">{n.title}</h3>
                <p className="mt-0.5 text-xs text-ink-600 line-clamp-2">{n.content}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(n.id);
                    setForm({
                      title: n.title || '',
                      content: n.content || '',
                      campus_id: n.campus_id || '',
                      category: n.category || 'Announcement',
                      attachment_url: n.attachment_url || '',
                      is_pinned: Boolean(n.is_pinned),
                      show_in_ticker: Boolean(n.show_in_ticker),
                      publish_date: n.publish_date || '',
                      expiry_date: n.expiry_date || '',
                      is_published: Boolean(n.is_published),
                    });
                    setModalOpen(true);
                  }}
                  className="rounded-lg border border-ivory-300 p-2 text-ink-700 hover:bg-ivory-100"
                  aria-label="Edit notice"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(n)}
                  className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                  aria-label="Delete notice"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit Notice' : 'Create Notice'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Title *</span>
            <input
              required
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Content *</span>
            <textarea
              required
              rows={3}
              value={form.content}
              onChange={(e) => setForm((p) => ({ ...p, content: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Category</span>
              <input
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Campus Scope</span>
              <select
                value={form.campus_id}
                onChange={(e) => setForm((p) => ({ ...p, campus_id: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              >
                <option value="">All Campuses</option>
                {campuses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.short_name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">
              Attachment URL (or upload PDF)
            </span>
            <div className="flex gap-2">
              <input
                value={form.attachment_url}
                onChange={(e) => setForm((p) => ({ ...p, attachment_url: e.target.value }))}
                placeholder="https://..."
                className="flex-1 rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-medium hover:bg-ivory-200">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? '...' : 'PDF'}
                <input type="file" accept="application/pdf" className="hidden" onChange={handleUploadPdf} />
              </label>
            </div>
          </label>
          <div className="flex flex-wrap gap-4 text-xs">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.show_in_ticker}
                onChange={(e) => setForm((p) => ({ ...p, show_in_ticker: e.target.checked }))}
              />
              Show in top ticker
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_pinned}
                onChange={(e) => setForm((p) => ({ ...p, is_pinned: e.target.checked }))}
              />
              Pin notice
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm((p) => ({ ...p, is_published: e.target.checked }))}
              />
              Published
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              {editingId ? 'Save Changes' : 'Publish Notice'}
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Notice"
        message={`Delete "${deleteTarget?.title}"?`}
      />
    </div>
  );
}
