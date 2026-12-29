import React, { useEffect, useState } from 'react';
import { Save, Upload } from 'lucide-react';
import { getSiteSettings, updateSiteSettings, uploadAsset } from '@/services/settingsService';
import { Button } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

export function SiteSettingsManager() {
  const { toast } = useToast();
  const [form, setForm] = useState(null);
  const [committeeJson, setCommitteeJson] = useState('[]');
  const [heroSlide, setHeroSlide] = useState({
    headline_line1: '',
    headline_line2: '',
    subtitle: '',
    image_url: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getSiteSettings().then((s) => {
      setForm(s);
      setCommitteeJson(JSON.stringify(s.grievance_committee || [], null, 2));
      setHeroSlide(
        s.hero_slides?.[0] || {
          headline_line1: 'Believing in Success.',
          headline_line2: 'Shaping Tomorrow.',
          subtitle: '',
          image_url: '/images/hero-students.jpg',
        }
      );
    });
  }, []);

  if (!form) return <p className="text-sm text-ink-500">Loading settings...</p>;

  const handleUpload = async (field, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const { publicUrl } = await uploadAsset('school-media', file, 'branding');
      if (field === 'logo_url') {
        setForm((p) => ({ ...p, logo_url: publicUrl }));
      } else {
        setHeroSlide((p) => ({ ...p, image_url: publicUrl }));
      }
      toast({ title: 'Image uploaded' });
    } catch (err) {
      toast({ title: 'Upload failed', description: err.message, variant: 'error' });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    let parsedCommittee = [];
    try {
      parsedCommittee = JSON.parse(committeeJson);
    } catch {
      toast({ title: 'Grievance Committee JSON is invalid', variant: 'error' });
      return;
    }

    setSaving(true);
    try {
      await updateSiteSettings({
        school_name: form.school_name,
        tagline: form.tagline,
        logo_url: form.logo_url || null,
        office_phone: form.office_phone,
        mobile_primary: form.mobile_primary,
        mobile_secondary: form.mobile_secondary,
        email: form.email,
        board_affiliation: form.board_affiliation,
        established_year: form.established_year,
        credit_url: form.credit_url?.trim() || null,
        hero_slides: [heroSlide],
        social_links: form.social_links || {},
        grievance_committee: parsedCommittee,
      });
      toast({ title: 'Site settings saved' });
    } catch (err) {
      toast({ title: 'Save failed', description: err.message, variant: 'error' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Site Settings
          </h1>
          <p className="text-sm text-ink-600">
            Manage branding, contact numbers, hero banner, credit URL, and Grievance Committee.
          </p>
        </div>
        <Button type="submit" disabled={saving}>
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Settings'}
        </Button>
      </div>

      {/* General & Contact */}
      <section className="rounded-xl border border-ivory-300 bg-white p-5 space-y-4">
        <h2 className="font-serif text-lg font-semibold">General &amp; Contact</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">School Name</span>
            <input
              value={form.school_name || ''}
              onChange={(e) => setForm((p) => ({ ...p, school_name: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Tagline</span>
            <input
              value={form.tagline || ''}
              onChange={(e) => setForm((p) => ({ ...p, tagline: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Office Landline</span>
            <input
              value={form.office_phone || ''}
              onChange={(e) => setForm((p) => ({ ...p, office_phone: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Email</span>
            <input
              value={form.email || ''}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Mobile Primary</span>
            <input
              value={form.mobile_primary || ''}
              onChange={(e) => setForm((p) => ({ ...p, mobile_primary: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Mobile Secondary</span>
            <input
              value={form.mobile_secondary || ''}
              onChange={(e) => setForm((p) => ({ ...p, mobile_secondary: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Board Affiliation</span>
            <input
              value={form.board_affiliation || ''}
              onChange={(e) => setForm((p) => ({ ...p, board_affiliation: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Established Year</span>
            <input
              value={form.established_year || ''}
              onChange={(e) => setForm((p) => ({ ...p, established_year: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-ink-700">
            Footer Credit URL (optional link for &quot;Designed By ❤️ Deena&quot;)
          </span>
          <input
            value={form.credit_url || ''}
            onChange={(e) => setForm((p) => ({ ...p, credit_url: e.target.value }))}
            placeholder="Leave empty for plain text, or enter https://..."
            className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
          />
        </label>

        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-ink-700">Custom Logo Upload</span>
          <div className="flex gap-2">
            <input
              value={form.logo_url || ''}
              onChange={(e) => setForm((p) => ({ ...p, logo_url: e.target.value }))}
              placeholder="Optional custom logo URL"
              className="flex-1 rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-medium hover:bg-ivory-200">
              <Upload className="h-3.5 w-3.5" />
              Logo
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload('logo_url', e)} />
            </label>
          </div>
        </label>
      </section>

      {/* Hero Section */}
      <section className="rounded-xl border border-ivory-300 bg-white p-5 space-y-4">
        <h2 className="font-serif text-lg font-semibold">Hero Banner</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">Headline Line 1</span>
            <input
              value={heroSlide.headline_line1}
              onChange={(e) => setHeroSlide((p) => ({ ...p, headline_line1: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-semibold text-ink-700">
              Headline Line 2 (Gold)
            </span>
            <input
              value={heroSlide.headline_line2}
              onChange={(e) => setHeroSlide((p) => ({ ...p, headline_line2: e.target.value }))}
              className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
          </label>
        </div>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-ink-700">Subtitle</span>
          <textarea
            rows={2}
            value={heroSlide.subtitle}
            onChange={(e) => setHeroSlide((p) => ({ ...p, subtitle: e.target.value }))}
            className="w-full rounded-lg border border-ivory-300 px-3 py-2 text-sm"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold text-ink-700">Hero Photo</span>
          <div className="flex gap-2">
            <input
              value={heroSlide.image_url}
              onChange={(e) => setHeroSlide((p) => ({ ...p, image_url: e.target.value }))}
              className="flex-1 rounded-lg border border-ivory-300 px-3 py-2 text-sm"
            />
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-xs font-medium hover:bg-ivory-200">
              <Upload className="h-3.5 w-3.5" />
              Upload
              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleUpload('hero', e)} />
            </label>
          </div>
        </label>
      </section>

      {/* Grievance Committee */}
      <section className="rounded-xl border border-ivory-300 bg-white p-5 space-y-3">
        <h2 className="font-serif text-lg font-semibold">Grievance Committee Members (JSON)</h2>
        <textarea
          rows={8}
          value={committeeJson}
          onChange={(e) => setCommitteeJson(e.target.value)}
          className="w-full rounded-lg border border-ivory-300 bg-ivory-50 p-3 font-mono text-xs"
        />
      </section>
    </form>
  );
}
