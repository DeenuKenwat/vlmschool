import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import {
  getLeadershipMessages,
  createLeadershipMessage,
  updateLeadershipMessage,
  deleteLeadershipMessage,
} from '@/services/leadershipService';
import { uploadAsset } from '@/services/settingsService';
import { Badge, Button, ConfirmDialog, Modal } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

const EMPTY = {
  role_type: 'principal',
  name: '',
  designation: '',
  photo_url: '',
  short_quote: '',
  full_message: '',
  display_order: 1,
  is_published: true,
};

export function LeadershipManager() {
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => setItems(await getLeadershipMessages({ includeUnpublished: true }));

  useEffect(() => {
    load().catch((err) => toast({ title: 'Error', description: err.message, variant: 'error' }));
  }, []);

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { publicUrl } = await uploadAsset('school-media', file, 'leadership');
      setForm((p) => ({ ...p, photo_url: publicUrl }));
      toast({ title: 'Portrait uploaded' });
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
        await updateLeadershipMessage(editingId, form);
        toast({ title: 'Message updated' });
      } else {
        await createLeadershipMessage(form);
        toast({ title: 'Message added' });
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
      await deleteLeadershipMessage(deleteTarget.id);
      setDeleteTarget(null);
      await load();
      toast({ title: 'Deleted' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Leadership Messages
          </h1>
          <p className="text-sm text-ink-600">
            Manage Principal&apos;s Desk and Management Team portraits and messages.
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
          Add Message
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((m) => (
          <div key={m.id} className="rounded-xl border border-ivory-300 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge variant={m.role_type === 'principal' ? 'gold' : 'forest'}>
                  {m.role_type}
                </Badge>
                <h3 className="mt-2 font-serif text-lg font-semibold text-ink-900">{m.name}</h3>
                <p className="text-xs text-ink-500">{m.designation}</p>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(m.id);
                    setForm({
                      role_type: m.role_type || 'principal',
                      name: m.name || '',
                      designation: m.designation || '',
                      photo_url: m.photo_url || '',
                      short_quote: m.short_quote || '',
                      full_message: m.full_message || '',
                      display_order: m.display_order || 1,
                      is_published: Boolean(m.is_published),
                    });
                    setModalOpen(true);
                  }}
                  className="rounded border border-ivory-300 p-1.5 hover:bg-ivory-100"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(m)}
                  className="rounded border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-700">“{m.short_quote}”</p>
          </div>
        ))}
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Message' : 'Add Message'}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Role Type</span>
              <select
                value={form.role_type}
                onChange={(e) => setForm((p) => ({ ...p, role_type: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              >
                <option value="principal">Principal</option>
                <option value="management">Management</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Name *</span>
              <input
                required
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Designation *</span>
            <input
              required
              value={form.designation}
              onChange={(e) => setForm((p) => ({ ...p, designation: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Portrait Photo</span>
            <div className="flex gap-2">
              <input
                value={form.photo_url}
                onChange={(e) => setForm((p) => ({ ...p, photo_url: e.target.value }))}
                className="flex-1 rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-medium hover:bg-ivory-200">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? '...' : 'Upload'}
                <input type="file" accept="image/*" className="hidden" onChange={handlePhoto} />
              </label>
            </div>
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Short Quote *</span>
            <textarea
              required
              rows={2}
              value={form.short_quote}
              onChange={(e) => setForm((p) => ({ ...p, short_quote: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Full Message *</span>
            <textarea
              required
              rows={5}
              value={form.full_message}
              onChange={(e) => setForm((p) => ({ ...p, full_message: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Message
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Leadership Message"
        message={`Delete message from "${deleteTarget?.name}"?`}
      />
    </div>
  );
}
