import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  MessageCircle,
  Mail,
  Printer,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { useSchoolData } from '@/context/SchoolDataContext';
import { CLASS_OPTIONS } from '@/data/seedData';
import { submitInquiry } from '@/services/inquiryService';
import {
  buildInquiryEmailBody,
  buildInquiryEmailSubject,
  buildInquiryWhatsAppMessage,
  buildMailtoUrl,
  buildWhatsAppUrl,
  formatDate,
  generateReferenceCode,
  isValidIndianMobile,
  normalizeIndianPhone,
} from '@/lib/formatters';
import { Button } from '@/components/ui/Primitives';
import { SchoolCrest } from '@/components/ui/SchoolCrest';
import { useToast } from '@/components/ui/ToastContext';

const INITIAL_FORM = {
  parent_name: '',
  student_name: '',
  target_class: 'Nursery',
  campus_id: '',
  phone: '',
  email: '',
  message: '',
};

export function InquiryForm({ source = 'website_form', defaultCampusId = '', compact = false }) {
  const { campuses, settings } = useSchoolData();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const campusSlugParam = searchParams.get('campus');
  const matchedParamCampus = campusSlugParam
    ? campuses.find((c) => c.slug === campusSlugParam)
    : null;

  const [form, setForm] = useState({
    ...INITIAL_FORM,
    campus_id: matchedParamCampus?.id || defaultCampusId || campuses?.[0]?.id || '',
  });
  const [channel, setChannel] = useState('whatsapp');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (matchedParamCampus?.id) {
      setForm((prev) => ({ ...prev, campus_id: matchedParamCampus.id }));
    }
  }, [matchedParamCampus?.id]);

  const effectiveCampusId = form.campus_id || campuses?.[0]?.id || '';
  const selectedCampus = campuses.find((c) => c.id === effectiveCampusId) || campuses[0];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.parent_name.trim() || form.parent_name.trim().length < 2) {
      next.parent_name = 'Please enter parent or guardian name.';
    }
    if (!form.student_name.trim() || form.student_name.trim().length < 2) {
      next.student_name = 'Please enter student name.';
    }
    if (!form.target_class) {
      next.target_class = 'Select a class.';
    }
    if (!effectiveCampusId) {
      next.campus_id = 'Select a preferred campus.';
    }
    if (!isValidIndianMobile(form.phone)) {
      next.phone = 'Enter a valid 10-digit Indian mobile number.';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Enter a valid email address or leave blank.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildLinks = (data, campus) => {
    const campusLabel = `${campus?.short_name || 'Main'} (${campus?.name || 'V.L.M. School'})`;
    const waMessage = buildInquiryWhatsAppMessage({
      referenceCode: data.reference_code,
      parentName: data.parent_name,
      studentName: data.student_name,
      targetClass: data.target_class,
      campusName: campusLabel,
      phone: data.phone,
      email: data.email,
      message: data.message,
    });
    const emailSubject = buildInquiryEmailSubject({
      referenceCode: data.reference_code,
      studentName: data.student_name,
      targetClass: data.target_class,
      campusName: campus?.short_name || 'Raipur',
    });
    const emailBody = buildInquiryEmailBody({
      referenceCode: data.reference_code,
      parentName: data.parent_name,
      studentName: data.student_name,
      targetClass: data.target_class,
      campusName: campusLabel,
      phone: data.phone,
      email: data.email,
      message: data.message,
    });

    return {
      waHref: buildWhatsAppUrl(campus?.whatsapp || settings.mobile_primary, waMessage),
      mailtoHref: buildMailtoUrl(campus?.email || settings.email, emailSubject, emailBody),
    };
  };

  const handleSubmit = async (e, overrideChannel) => {
    e?.preventDefault();
    if (!validate()) return;

    const targetChannel = overrideChannel || channel;
    const reference_code = generateReferenceCode('VLM');
    const cleanPhone = normalizeIndianPhone(form.phone);
    const created_at = new Date().toISOString();

    const payload = {
      reference_code,
      parent_name: form.parent_name.trim(),
      student_name: form.student_name.trim(),
      target_class: form.target_class,
      campus_id: selectedCampus?.id || effectiveCampusId || null,
      campus_name: selectedCampus?.short_name || null,
      phone: cleanPhone,
      email: form.email?.trim() || '',
      message: form.message?.trim() || '',
      source,
      created_at,
    };

    const { waHref, mailtoHref } = buildLinks(payload, selectedCampus);

    // Launch selected channel synchronously inside the user gesture so browsers don't block it
    if (targetChannel === 'email') {
      window.location.href = mailtoHref;
    } else {
      window.open(waHref, '_blank', 'noopener,noreferrer');
    }

    // Render confirmation immediately so slow/unconfigured Firestore never stalls the UI
    setReceipt({
      ...payload,
      campus: selectedCampus,
      waHref,
      mailtoHref,
      channelUsed: targetChannel,
    });

    toast({
      title:
        targetChannel === 'email'
          ? 'Opening Email with your inquiry'
          : 'Opening WhatsApp with your inquiry',
      description: `Reference No: ${reference_code}`,
    });

    // Save to Firestore silently in the background (non-blocking)
    submitInquiry(payload).catch((err) => {
      console.warn('Background inquiry save skipped:', err?.message);
    });
  };

  if (receipt) {
    return (
      <div className="print-area rounded-2xl border border-forest-100 bg-white p-6 sm:p-8 shadow-card">
        <div className="flex flex-col items-center text-center sm:flex-row sm:items-start sm:text-left gap-4 border-b border-ivory-200 pb-5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-forest-50 text-forest-800 no-print">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <div className="print-only">
            <SchoolCrest className="h-12 w-11" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-700">
              Admission Inquiry Ready
            </p>
            <h3 className="mt-1 font-serif text-2xl text-ink-900">
              Reference:{' '}
              <span className="tabular-nums text-forest-800">{receipt.reference_code}</span>
            </h3>
            <p className="mt-1 text-sm text-ink-600">
              {receipt.channelUsed === 'email'
                ? 'Your email app was opened with all details pre-filled. You can also send via WhatsApp or print the slip below.'
                : 'WhatsApp was opened with all details pre-filled. If the tab did not open, click the button below or send via Email.'}
            </p>
          </div>
        </div>

        <dl className="mt-5 grid gap-3 sm:grid-cols-2 text-sm">
          <div className="rounded-lg bg-ivory-100 px-3.5 py-2.5">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
              Parent / Guardian
            </dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{receipt.parent_name}</dd>
          </div>
          <div className="rounded-lg bg-ivory-100 px-3.5 py-2.5">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
              Student Name
            </dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{receipt.student_name}</dd>
          </div>
          <div className="rounded-lg bg-ivory-100 px-3.5 py-2.5">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
              Applying For Class
            </dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{receipt.target_class}</dd>
          </div>
          <div className="rounded-lg bg-ivory-100 px-3.5 py-2.5">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
              Preferred Campus
            </dt>
            <dd className="mt-0.5 font-semibold text-ink-900">
              {receipt.campus?.short_name} — {receipt.campus?.name}
            </dd>
          </div>
          <div className="rounded-lg bg-ivory-100 px-3.5 py-2.5">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
              Mobile Number
            </dt>
            <dd className="mt-0.5 font-semibold tabular-nums text-ink-900">+91 {receipt.phone}</dd>
          </div>
          <div className="rounded-lg bg-ivory-100 px-3.5 py-2.5">
            <dt className="text-[11px] font-medium uppercase tracking-wide text-ink-500">
              Inquiry Date
            </dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{formatDate(receipt.created_at)}</dd>
          </div>
        </dl>

        {receipt.campus?.address && (
          <p className="mt-4 text-xs text-ink-600">
            <strong>Campus Address:</strong> {receipt.campus.address} • Office:{' '}
            {settings.office_phone}
          </p>
        )}

        <div className="no-print mt-6 flex flex-wrap gap-3">
          <a
            href={receipt.waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 min-w-[190px] items-center justify-center gap-2 rounded-lg bg-forest-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-900"
          >
            <MessageCircle className="h-4 w-4 text-gold-300" />
            Send on WhatsApp
          </a>
          <a
            href={receipt.mailtoHref}
            className="inline-flex flex-1 min-w-[190px] items-center justify-center gap-2 rounded-lg border border-forest-800/30 bg-ivory-100 px-5 py-3 text-sm font-semibold text-forest-900 transition-colors hover:border-forest-800 hover:bg-ivory-200"
          >
            <Mail className="h-4 w-4 text-gold-600" />
            Send via Email
          </a>
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => window.print()}
          >
            <Printer className="h-4 w-4" />
            Print Slip
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="lg"
            onClick={() => {
              setReceipt(null);
              setForm({ ...INITIAL_FORM, campus_id: campuses?.[0]?.id || '' });
            }}
          >
            <RotateCcw className="h-4 w-4" />
            New Inquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => handleSubmit(e, channel)}
      noValidate
      className="rounded-2xl border border-ivory-300 bg-white p-6 sm:p-8 shadow-card"
    >
      <div className="mb-5">
        <h3 className="font-serif text-2xl text-ink-900">Admission Inquiry Form</h3>
        <p className="mt-1 text-sm text-ink-600">
          Fill in your details and send directly to our school&apos;s{' '}
          <strong>WhatsApp Desk</strong> or <strong>Email ({settings.email})</strong> with a unique
          reference number.
        </p>
      </div>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2'}`}>
        <Field label="Parent / Guardian Name *" error={errors.parent_name}>
          <input
            type="text"
            name="parent_name"
            value={form.parent_name}
            onChange={handleChange}
            placeholder="e.g., Rajesh Sharma"
            className={inputCls(errors.parent_name)}
            required
          />
        </Field>

        <Field label="Student Name *" error={errors.student_name}>
          <input
            type="text"
            name="student_name"
            value={form.student_name}
            onChange={handleChange}
            placeholder="Student's full name"
            className={inputCls(errors.student_name)}
            required
          />
        </Field>

        <Field label="Applying For Class *" error={errors.target_class}>
          <select
            name="target_class"
            value={form.target_class}
            onChange={handleChange}
            className={inputCls(errors.target_class)}
            required
          >
            {CLASS_OPTIONS.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Preferred Campus *" error={errors.campus_id}>
          <select
            name="campus_id"
            value={effectiveCampusId}
            onChange={handleChange}
            className={inputCls(errors.campus_id)}
            required
          >
            {campuses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.short_name} — {c.is_main ? 'Main Campus' : c.label || 'Branch'}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Mobile Number (10-digit Indian) *" error={errors.phone}>
          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-500">
              +91
            </span>
            <input
              type="tel"
              name="phone"
              inputMode="numeric"
              value={form.phone}
              onChange={handleChange}
              placeholder="98XXXXXXXX"
              className={`${inputCls(errors.phone)} pl-11 tabular-nums`}
              required
            />
          </div>
        </Field>

        <Field label="Email Address (Optional)" error={errors.email}>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="parent@example.com"
            className={inputCls(errors.email)}
          />
        </Field>
      </div>

      <div className="mt-4">
        <Field label="Message / Questions (Optional)">
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={compact ? 2 : 3}
            placeholder="Share transport needs, preferred campus visit day, or questions."
            className={inputCls(false)}
          />
        </Field>
      </div>

      {/* Direct Send Buttons: Branch-Wise WhatsApp OR Email */}
      <div className="mt-6 flex flex-col gap-3 border-t border-ivory-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-ink-600 leading-relaxed">
          <p>
            Branch Desk:{' '}
            <strong className="text-forest-900">{selectedCampus?.short_name}</strong>{' '}
            {selectedCampus?.is_main ? '(Main)' : `(${selectedCampus?.label || 'Branch'})`}
          </p>
          <p className="text-[11.5px] text-ink-500 tabular-nums">
            WhatsApp: +{selectedCampus?.whatsapp || settings.mobile_primary} • Email:{' '}
            {selectedCampus?.email || settings.email}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button
            type="button"
            variant="primary"
            size="lg"
            disabled={submitting}
            onClick={() => {
              setChannel('whatsapp');
              handleSubmit(null, 'whatsapp');
            }}
            className="flex-1 sm:flex-none"
          >
            <MessageCircle className="h-4 w-4 text-gold-300" />
            <span>{submitting && channel === 'whatsapp' ? 'Opening...' : 'Send via WhatsApp'}</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={submitting}
            onClick={() => {
              setChannel('email');
              handleSubmit(null, 'email');
            }}
            className="flex-1 sm:flex-none"
          >
            <Mail className="h-4 w-4 text-gold-600" />
            <span>{submitting && channel === 'email' ? 'Opening...' : 'Send via Email'}</span>
          </Button>
        </div>
      </div>
    </form>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-ink-700">{label}</span>
      {children}
      {error && (
        <span className="mt-1 inline-flex items-center gap-1 text-xs text-red-600">
          <AlertCircle className="h-3 w-3" />
          {error}
        </span>
      )}
    </label>
  );
}

function inputCls(hasError) {
  return `w-full rounded-lg border bg-ivory-50 px-3.5 py-2.5 text-sm text-ink-900 placeholder:text-ink-500/60 transition-colors focus:bg-white focus:outline-none focus:ring-2 ${
    hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
      : 'border-ivory-300 focus:border-forest-800 focus:ring-forest-800/15'
  }`;
}
