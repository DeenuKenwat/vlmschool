import React, { useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, AlertCircle, Mail, MessageCircle } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { Button } from '@/components/ui/Primitives';
import { useSchoolData } from '@/context/SchoolDataContext';
import { submitGrievance } from '@/services/grievanceService';
import { useToast } from '@/components/ui/ToastContext';
import {
  buildGrievanceEmailBody,
  buildGrievanceEmailSubject,
  buildGrievanceWhatsAppMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  generateReferenceCode,
} from '@/lib/formatters';

const CATEGORIES = [
  'Student Safety / Wellbeing',
  'Harassment Redressal',
  'Academic / Examination',
  'Transport / Facilities',
  'Staff / General Grievance',
];

export function GrievanceCell() {
  const { settings, campuses } = useSchoolData();
  const { toast } = useToast();
  const [form, setForm] = useState({
    campus_id: campuses?.[0]?.id || '',
    reporter_name: '',
    phone_or_email: '',
    category: CATEGORIES[0],
    details: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);

  const committee = Array.isArray(settings.grievance_committee)
    ? settings.grievance_committee
    : [];

  const handleSubmit = async (channel = 'email') => {
    if (!form.reporter_name.trim() || !form.phone_or_email.trim() || form.details.trim().length < 10) {
      setError('Please enter your name, contact phone/email, and details (at least 10 characters).');
      return;
    }
    setError('');

    const reference_code = generateReferenceCode('GRV');
    const chosenCampus = campuses.find((c) => c.id === form.campus_id) || campuses[0];
    const campusLabel = chosenCampus?.short_name || 'All Campuses';

    const emailSubject = buildGrievanceEmailSubject({
      referenceCode: reference_code,
      category: form.category,
      campusName: campusLabel,
    });
    const emailBody = buildGrievanceEmailBody({
      referenceCode: reference_code,
      campusName: campusLabel,
      reporterName: form.reporter_name.trim(),
      contact: form.phone_or_email.trim(),
      category: form.category,
      details: form.details.trim(),
    });
    const waText = buildGrievanceWhatsAppMessage({
      referenceCode: reference_code,
      campusName: campusLabel,
      reporterName: form.reporter_name.trim(),
      contact: form.phone_or_email.trim(),
      category: form.category,
      details: form.details.trim(),
    });

    const mailtoHref = buildMailtoUrl(chosenCampus?.email || settings.email, emailSubject, emailBody);
    const waHref = buildWhatsAppUrl(chosenCampus?.whatsapp || settings.mobile_primary, waText);

    if (channel === 'whatsapp') {
      window.open(waHref, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = mailtoHref;
    }

    setSubmittedRef({
      reference_code,
      mailtoHref,
      waHref,
      channel,
    });
    toast({
      title: channel === 'whatsapp' ? 'Opening WhatsApp' : 'Opening Email',
      description: `Reference: ${reference_code}`,
    });

    // Save confidential report silently in the background (non-blocking)
    submitGrievance({
      ...form,
      reference_code,
      campus_id: chosenCampus?.id || form.campus_id || null,
      campus_name: chosenCampus?.short_name || null,
    }).catch((err) => {
      console.warn('Background grievance save skipped:', err?.message);
    });
  };

  return (
    <>
      <PageHero
        eyebrow="CHILD SAFETY & COMPLIANCE"
        title="Grievance-Harassment Redressal Cell"
        description="Committed to maintaining a respectful, safe, and dignified environment for students, parents, and staff across all three Raipur campuses."
        breadcrumb="Grievance Cell"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="container-school grid gap-10 lg:grid-cols-12">
          {/* Policy & Committee Table */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-ivory-300 bg-ivory-100 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-ink-900">
                  Our Redressal Commitment
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-700">
                Every concern submitted through this portal is treated confidentially and stored
                with strict Firestore Security Rules — only authenticated school administrators can
                view or act upon submissions. Public users cannot browse submitted grievances.
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-700">
                For urgent safety matters, please also call the main office directly at{' '}
                <strong className="text-forest-900">{settings.office_phone}</strong> or email{' '}
                <strong className="text-forest-900">{settings.email}</strong>.
              </p>
            </div>

            <div>
              <h3 className="font-serif text-xl font-semibold text-ink-900 mb-3">
                Redressal Committee Members
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-ivory-300">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-forest-900 text-white text-[11px] uppercase tracking-wider">
                    <tr>
                      <th className="px-3 py-2.5 font-medium">Role</th>
                      <th className="px-3 py-2.5 font-medium">Name</th>
                      <th className="px-3 py-2.5 font-medium">Campus</th>
                      <th className="px-3 py-2.5 font-medium">Contact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ivory-200 bg-white">
                    {committee.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-3 py-2.5 font-medium text-ink-900">{row.role}</td>
                        <td className="px-3 py-2.5 text-ink-700">{row.name}</td>
                        <td className="px-3 py-2.5 text-ink-600">{row.campus}</td>
                        <td className="px-3 py-2.5 text-ink-700 tabular-nums break-all">{row.contact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-xs text-ink-500">
                Committee member names and direct contact details are editable anytime inside Admin →
                Site Settings.
              </p>
            </div>
          </div>

          {/* Confidential Submission Form */}
          <div className="lg:col-span-6">
            {submittedRef ? (
              <div className="rounded-2xl border border-forest-100 bg-ivory-50 p-8 text-center shadow-card">
                <CheckCircle2 className="mx-auto h-12 w-12 text-forest-800" />
                <h3 className="mt-4 font-serif text-2xl font-semibold text-ink-900">
                  Confidential Report Submitted
                </h3>
                <p className="mt-2 text-sm text-ink-700">
                  Reference Number:{' '}
                  <strong className="tabular-nums text-forest-900">
                    {submittedRef.reference_code}
                  </strong>
                </p>
                <p className="mt-2 text-xs text-ink-500">
                  {submittedRef.channel === 'whatsapp'
                    ? 'WhatsApp was opened with your report details.'
                    : 'Your email client was opened with your report details.'}{' '}
                  You can resend using either option below.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <a
                    href={submittedRef.mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-forest-800 px-4 py-2.5 text-xs font-semibold text-white hover:bg-forest-900"
                  >
                    <Mail className="h-3.5 w-3.5 text-gold-300" />
                    Send via Email
                  </a>
                  <a
                    href={submittedRef.waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-ivory-300 bg-white px-4 py-2.5 text-xs font-semibold text-forest-900 hover:bg-ivory-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-forest-800" />
                    Send via WhatsApp
                  </a>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  className="mt-4"
                  onClick={() => {
                    setSubmittedRef(null);
                    setForm({
                      campus_id: campuses?.[0]?.id || '',
                      reporter_name: '',
                      phone_or_email: '',
                      category: CATEGORIES[0],
                      details: '',
                    });
                  }}
                >
                  Submit Another Report
                </Button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit('email');
                }}
                className="rounded-2xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-card space-y-4"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
                  <Lock className="h-3.5 w-3.5" />
                  Confidential Filing Form
                </div>
                <h3 className="font-serif text-2xl font-semibold text-ink-900">
                  Submit a Grievance or Concern
                </h3>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-700">
                    Campus *
                  </span>
                  <select
                    value={form.campus_id}
                    onChange={(e) => setForm((p) => ({ ...p, campus_id: e.target.value }))}
                    className="w-full rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm focus:border-forest-800 focus:bg-white focus:outline-none"
                  >
                    {campuses.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.short_name} — {c.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-700">
                    Your Name (Parent / Student / Staff) *
                  </span>
                  <input
                    type="text"
                    value={form.reporter_name}
                    onChange={(e) => setForm((p) => ({ ...p, reporter_name: e.target.value }))}
                    placeholder="Full name"
                    required
                    className="w-full rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm focus:border-forest-800 focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-700">
                    Phone Number or Email *
                  </span>
                  <input
                    type="text"
                    value={form.phone_or_email}
                    onChange={(e) => setForm((p) => ({ ...p, phone_or_email: e.target.value }))}
                    placeholder="So the committee can follow up confidentially"
                    required
                    className="w-full rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm focus:border-forest-800 focus:bg-white focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-700">
                    Concern Category *
                  </span>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                    className="w-full rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm focus:border-forest-800 focus:bg-white focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink-700">
                    Detailed Description *
                  </span>
                  <textarea
                    rows={4}
                    value={form.details}
                    onChange={(e) => setForm((p) => ({ ...p, details: e.target.value }))}
                    placeholder="Share factual details, date/time if applicable, and any requested follow-up."
                    required
                    className="w-full rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm focus:border-forest-800 focus:bg-white focus:outline-none"
                  />
                </label>

                {error && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {error}
                  </p>
                )}

                <p className="text-[11.5px] text-ink-500 tabular-nums">
                  Routed to{' '}
                  <strong className="text-ink-700">
                    {(campuses.find((c) => c.id === form.campus_id) || campuses[0])?.short_name}
                  </strong>{' '}
                  • Email:{' '}
                  {(campuses.find((c) => c.id === form.campus_id) || campuses[0])?.email ||
                    settings.email}{' '}
                  • WhatsApp: +
                  {(campuses.find((c) => c.id === form.campus_id) || campuses[0])?.whatsapp ||
                    settings.mobile_primary}
                </p>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <Button
                    type="button"
                    variant="primary"
                    size="lg"
                    disabled={submitting}
                    onClick={() => handleSubmit('email')}
                  >
                    <Mail className="h-4 w-4 text-gold-300" />
                    {submitting ? 'Opening...' : 'Send via Email'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    disabled={submitting}
                    onClick={() => handleSubmit('whatsapp')}
                  >
                    <MessageCircle className="h-4 w-4 text-forest-800" />
                    {submitting ? 'Opening...' : 'Send via WhatsApp'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
