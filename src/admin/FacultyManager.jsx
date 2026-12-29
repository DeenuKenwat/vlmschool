import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Upload, GraduationCap } from 'lucide-react';
import { getFaculty, createFaculty, updateFaculty, deleteFaculty } from '@/services/facultyService';
import { getCampuses } from '@/services/campusService';
import { uploadAsset } from '@/services/settingsService';
import { Badge, Button, ConfirmDialog, EmptyState, Modal } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

const EMPTY = {
  name: '',
  designation: '',
  department: '',
  qualification: '',
  campus_id: '',
  photo_url: '',
  display_order: 0,
  is_published: true,
};

export function FacultyManager() {
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    const [f, c] = await Promise.all([
      getFaculty({ includeUnpublished: true }),
      getCampuses({ includeInactive: true }),
    ]);
    setItems(f);
    setCampuses(c);
  };

  useEffect(() => {
    load().catch((err) => toast({ title: 'Error', description: err.message, variant: 'error' }));
  }, []);

  const handlePhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      toast({ title: 'Photo must be under 4 MB', variant: 'error' });
      return;
    }
    setUploading(true);
    try {
      const { publicUrl } = await uploadAsset('school-media', file, 'faculty');
      setForm((p) => ({ ...p, photo_url: publicUrl }));
      toast({ title: 'Photo uploaded' });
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
      display_order: Number(form.display_order) || 0,
    };
    try {
      if (editingId) {
        await updateFaculty(editingId, payload);
        toast({ title: 'Faculty updated' });
      } else {
        await createFaculty(payload);
        toast({ title: 'Faculty added' });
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
      await deleteFaculty(deleteTarget.id);
      setDeleteTarget(null);
      await load();
      toast({ title: 'Removed' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Faculty Directory Manager
          </h1>
          <p className="text-sm text-ink-600">Manage staff profiles across all 3 campuses.</p>
        </div>
        <Button
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY);
            setModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Add Staff Member
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState icon={GraduationCap} title="No faculty records yet" />
      ) : (
        <div className="overflow-x-auto rounded-xl border border-ivory-300 bg-white shadow-sm">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="bg-forest-900 text-white uppercase tracking-wider text-[10.5px]">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Designation</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Campus</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {items.map((m) => (
                <tr key={m.id}>
                  <td className="px-4 py-3 font-semibold text-ink-900">{m.name}</td>
                  <td className="px-4 py-3 text-ink-700">{m.designation}</td>
                  <td className="px-4 py-3 text-ink-600">{m.department || '—'}</td>
                  <td className="px-4 py-3">
                    <Badge variant="forest">{m.campuses?.short_name || 'All'}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(m.id);
                          setForm({
                            name: m.name || '',
                            designation: m.designation || '',
                            department: m.department || '',
                            qualification: m.qualification || '',
                            campus_id: m.campus_id || '',
                            photo_url: m.photo_url || '',
                            display_order: m.display_order || 0,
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
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingId ? 'Edit Staff' : 'Add Staff'}>
        <form onSubmit={handleSubmit} className="space-y-3.5">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Full Name *</span>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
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
              <span className="mb-1 block text-xs font-semibold text-ink-700">Department</span>
              <input
                value={form.department}
                onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Qualification</span>
              <input
                value={form.qualification}
                onChange={(e) => setForm((p) => ({ ...p, qualification: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Campus</span>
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
            <span className="mb-1 block text-xs font-semibold text-ink-700">Photo URL / Upload</span>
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
        title="Delete Faculty Member"
        message={`Remove ${deleteTarget?.name}?`}
      />
    </div>
  );
}
