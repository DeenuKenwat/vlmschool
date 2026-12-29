import React, { useEffect, useState } from 'react';
import { Pencil, Upload, Building2 } from 'lucide-react';
import { getCampuses, updateCampus } from '@/services/campusService';
import { uploadAsset } from '@/services/settingsService';
import { Badge, Button, Modal } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';
import { isUdisePending } from '@/lib/formatters';

export function CampusesManager() {
  const { toast } = useToast();
  const [campuses, setCampuses] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    const data = await getCampuses({ includeInactive: true });
    setCampuses(data);
  };

  useEffect(() => {
    load().catch((err) => toast({ title: 'Load error', description: err.message, variant: 'error' }));
  }, []);

  const openEdit = (c) => {
    setEditing(c);
    setForm({
      name: c.name || '',
      short_name: c.short_name || '',
      udise_code: c.udise_code || '',
      class_range: c.class_range || '',
      address: c.address || '',
      phone: c.phone || '',
      whatsapp: c.whatsapp || '',
      email: c.email || '',
      map_url: c.map_url || '',
      timings: c.timings || '',
      image_url: c.image_url || '',
      is_active: Boolean(c.is_active),
    });
  };

  const handleImage = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: 'Image must be under 5 MB', variant: 'error' });
      return;
    }
    setUploading(true);
    try {
      const { publicUrl } = await uploadAsset('school-media', file, 'campuses');
      setForm((p) => ({ ...p, image_url: publicUrl }));
      toast({ title: 'Campus photo uploaded' });
    } catch (err) {
      toast({ title: 'Upload failed', description: err.message, variant: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      await updateCampus(editing.id, form);
      setEditing(null);
      await load();
      toast({ title: 'Campus updated' });
    } catch (err) {
      toast({ title: 'Save failed', description: err.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
          Campuses Manager
        </h1>
        <p className="text-sm text-ink-600">
          Update UDISE codes, WhatsApp routing numbers, timings, class ranges, maps, and photos.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {campuses.map((c) => (
          <div key={c.id} className="rounded-xl border border-ivory-300 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                <Badge variant={c.is_main ? 'gold' : 'forest'}>
                  {c.is_main ? 'Main Campus' : 'Branch'}
                </Badge>
                <h3 className="mt-2 font-serif text-xl font-semibold text-ink-900">
                  {c.short_name}
                </h3>
                <p className="text-xs text-ink-500">{c.name}</p>
              </div>
              <button
                type="button"
                onClick={() => openEdit(c)}
                className="rounded-lg border border-ivory-300 p-2 text-ink-700 hover:bg-ivory-100"
                aria-label={`Edit ${c.short_name}`}
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-1.5 text-xs text-ink-700">
              <p>
                <strong>UDISE:</strong>{' '}
                {isUdisePending(c.udise_code) ? 'Pending verification' : c.udise_code}
              </p>
              <p>
                <strong>Phone:</strong> {c.phone}
              </p>
              <p>
                <strong>WhatsApp:</strong> {c.whatsapp}
              </p>
              <p>
                <strong>Classes:</strong> {c.class_range}
              </p>
              <p>
                <strong>Timings:</strong> {c.timings || 'Not set'}
              </p>
            </div>
          </div>
        ))}
      </div>

      <Modal open={Boolean(editing)} onClose={() => setEditing(null)} title={`Edit ${editing?.short_name || 'Campus'}`}>
        <form onSubmit={handleSave} className="space-y-3.5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">School Name</span>
              <input
                value={form.name || ''}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Branch Short Name</span>
              <input
                value={form.short_name || ''}
                onChange={(e) => setForm((p) => ({ ...p, short_name: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">UDISE Code</span>
              <input
                value={form.udise_code || ''}
                onChange={(e) => setForm((p) => ({ ...p, udise_code: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Class Range</span>
              <input
                value={form.class_range || ''}
                onChange={(e) => setForm((p) => ({ ...p, class_range: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Phone</span>
              <input
                value={form.phone || ''}
                onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">
                Branch Email (Inquiries)
              </span>
              <input
                type="email"
                value={form.email || ''}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                placeholder="branch@vlmenglishschool.in"
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">
                WhatsApp (digits with 91)
              </span>
              <input
                value={form.whatsapp || ''}
                onChange={(e) => setForm((p) => ({ ...p, whatsapp: e.target.value }))}
                placeholder="919516290000"
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Campus Timings</span>
              <input
                value={form.timings || ''}
                onChange={(e) => setForm((p) => ({ ...p, timings: e.target.value }))}
                placeholder="e.g., Mon–Sat: 7:30 AM – 1:30 PM"
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Address</span>
            <input
              value={form.address || ''}
              onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Google Maps URL</span>
            <input
              value={form.map_url || ''}
              onChange={(e) => setForm((p) => ({ ...p, map_url: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Campus Photo</span>
            <div className="flex gap-2">
              <input
                value={form.image_url || ''}
                onChange={(e) => setForm((p) => ({ ...p, image_url: e.target.value }))}
                className="flex-1 rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-medium hover:bg-ivory-200">
                <Upload className="h-3.5 w-3.5" />
                {uploading ? '...' : 'Upload'}
                <input type="file" accept="image/*" className="hidden" onChange={handleImage} />
              </label>
            </div>
          </label>
          {form.image_url && (
            <img
              src={form.image_url}
              alt="Campus preview"
              className="h-28 w-full rounded-lg object-cover border border-ivory-200"
            />
          )}
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              <Building2 className="h-3.5 w-3.5" />
              Save Campus
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
