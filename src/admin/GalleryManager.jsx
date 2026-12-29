import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Upload, Images, Video } from 'lucide-react';
import {
  getGalleryItems,
  createGalleryItem,
  deleteGalleryItem,
} from '@/services/galleryService';
import { getCampuses } from '@/services/campusService';
import { uploadAsset } from '@/services/settingsService';
import { getYouTubeThumbnail } from '@/lib/formatters';
import { Badge, Button, ConfirmDialog, EmptyState, Modal } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

const EMPTY = {
  title: '',
  caption: '',
  media_type: 'image',
  category: 'events',
  campus_id: '',
  media_url: '',
  thumbnail_url: '',
  event_date: new Date().toISOString().slice(0, 10),
  is_featured: false,
  is_published: true,
};

export function GalleryManager() {
  const { toast } = useToast();
  const [items, setItems] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    const [g, c] = await Promise.all([
      getGalleryItems({ includeUnpublished: true }),
      getCampuses({ includeInactive: true }),
    ]);
    setItems(g);
    setCampuses(c);
  };

  useEffect(() => {
    load().catch((err) => toast({ title: 'Error', description: err.message, variant: 'error' }));
  }, []);

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast({ title: 'Image must be under 5 MB', variant: 'error' });
      return;
    }
    setUploading(true);
    try {
      const { publicUrl } = await uploadAsset('school-media', file, 'gallery');
      setForm((p) => ({ ...p, media_url: publicUrl, thumbnail_url: publicUrl }));
      toast({ title: 'Image uploaded to Firebase Storage' });
    } catch (err) {
      toast({ title: 'Upload failed', description: err.message, variant: 'error' });
    } finally {
      setUploading(false);
    }
  };

  const handleMediaUrlChange = (url) => {
    const ytThumb = form.media_type === 'video' ? getYouTubeThumbnail(url) : null;
    setForm((p) => ({
      ...p,
      media_url: url,
      thumbnail_url: ytThumb || (p.media_type === 'image' ? url : p.thumbnail_url),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.media_url.trim()) {
      toast({ title: 'Upload an image or provide a valid URL', variant: 'error' });
      return;
    }
    try {
      await createGalleryItem({
        ...form,
        campus_id: form.campus_id || null,
        thumbnail_url:
          form.thumbnail_url ||
          (form.media_type === 'video' ? getYouTubeThumbnail(form.media_url) : form.media_url),
      });
      setModalOpen(false);
      setForm(EMPTY);
      await load();
      toast({ title: 'Media item added' });
    } catch (err) {
      toast({ title: 'Save failed', description: err.message, variant: 'error' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteGalleryItem(deleteTarget.id);
      setDeleteTarget(null);
      await load();
      toast({ title: 'Item deleted' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err.message, variant: 'error' });
    }
  };

  const previewUrl =
    form.thumbnail_url ||
    (form.media_type === 'video' ? getYouTubeThumbnail(form.media_url) : form.media_url);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Gallery &amp; Video Manager
          </h1>
          <p className="text-sm text-ink-600">
            Upload photos to Firebase Storage or paste a YouTube URL (thumbnail auto-extracted).
          </p>
        </div>
        <Button
          onClick={() => {
            setForm(EMPTY);
            setModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" />
          Add Media
        </Button>
      </div>

      {items.length === 0 ? (
        <EmptyState icon={Images} title="Gallery is empty" description="Add events, campus photos, press clippings, or YouTube videos." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-xl border border-ivory-300 bg-white shadow-sm">
              <div className="relative aspect-[4/3] bg-ivory-200">
                <img
                  src={item.thumbnail_url || item.media_url || '/images/hero-students.jpg'}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <span className="absolute left-2 top-2">
                  <Badge variant={item.media_type === 'video' ? 'gold' : 'forest'}>
                    {item.media_type === 'video' ? <Video className="h-3 w-3" /> : null}
                    {item.category}
                  </Badge>
                </span>
              </div>
              <div className="p-3 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-ink-900">{item.title}</p>
                  <p className="text-[11px] text-ink-500">{item.event_date || 'No date'}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(item)}
                  aria-label={`Delete ${item.title}`}
                  className="rounded-md border border-red-200 p-1.5 text-red-600 hover:bg-red-50 shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Gallery Item">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Media Type</span>
              <select
                value={form.media_type}
                onChange={(e) => {
                  const mt = e.target.value;
                  setForm((p) => ({
                    ...p,
                    media_type: mt,
                    category: mt === 'video' ? 'videos' : 'events',
                    media_url: '',
                    thumbnail_url: '',
                  }));
                }}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              >
                <option value="image">Photo / Press Cutting</option>
                <option value="video">YouTube Video</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Category</span>
              <select
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              >
                <option value="events">Events</option>
                <option value="campus">Campus</option>
                <option value="newspaper">Newspaper Press</option>
                <option value="videos">Videos</option>
              </select>
            </label>
          </div>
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
            <span className="mb-1 block text-xs font-semibold text-ink-700">
              {form.media_type === 'video'
                ? 'YouTube URL (thumbnail auto-extracted) *'
                : 'Image URL or Direct Upload *'}
            </span>
            <div className="flex gap-2">
              <input
                required
                value={form.media_url}
                onChange={(e) => handleMediaUrlChange(e.target.value)}
                placeholder={
                  form.media_type === 'video' ? 'https://www.youtube.com/watch?v=...' : 'https://...'
                }
                className="flex-1 rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
              {form.media_type === 'image' && (
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-medium hover:bg-ivory-200">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? '...' : 'Upload'}
                  <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </label>
              )}
            </div>
          </label>
          {previewUrl && (
            <img
              src={previewUrl}
              alt="Preview"
              className="h-36 w-full rounded-lg object-cover border border-ivory-200"
            />
          )}
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Caption</span>
            <textarea
              rows={2}
              value={form.caption}
              onChange={(e) => setForm((p) => ({ ...p, caption: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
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
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-ink-700">Event Date</span>
              <input
                type="date"
                value={form.event_date}
                onChange={(e) => setForm((p) => ({ ...p, event_date: e.target.value }))}
                className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
              />
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save Media Item
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Gallery Item"
        message={`Delete "${deleteTarget?.title}" from the gallery?`}
      />
    </div>
  );
}
