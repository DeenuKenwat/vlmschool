/**
 * Shared formatting, validation, WhatsApp handoff, YouTube thumbnail, and CSV export helpers.
 */

export function generateReferenceCode(prefix = 'VLM') {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  const randomValues = new Uint8Array(4);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(randomValues);
    for (let i = 0; i < 4; i++) {
      suffix += alphabet[randomValues[i] % alphabet.length];
    }
  } else {
    for (let i = 0; i < 4; i++) {
      suffix += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
  }
  return `${prefix}-${year}-${suffix}`;
}

export function normalizeIndianPhone(raw = '') {
  const digits = String(raw).replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(raw = '') {
  const clean = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(clean);
}

export function buildTelHref(phone = '') {
  const clean = String(phone).replace(/[^\d+]/g, '');
  return `tel:${clean}`;
}

export function formatWhatsAppNumber(raw = '') {
  const digits = String(raw).replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits || '919516290000';
}

export function buildWhatsAppUrl(phone, message) {
  const num = formatWhatsAppNumber(phone);
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(email, subject, body) {
  const target = (email || 'vlmenglishschool@gmail.com').trim();
  return `mailto:${target}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildInquiryWhatsAppMessage({
  referenceCode,
  parentName,
  studentName,
  targetClass,
  campusName,
  phone,
  email,
  message,
}) {
  const lines = [
    `Hello V.L.M. Hr. Sec. English School Admissions Desk,`,
    `I am submitting an admission inquiry from your website.`,
    ``,
    `Ref No: ${referenceCode}`,
    `Branch: ${campusName}`,
    `Parent: ${parentName}`,
    `Student: ${studentName}`,
    `Class: ${targetClass}`,
    `Phone: +91 ${normalizeIndianPhone(phone)}`,
  ];
  if (email) lines.push(`Email: ${email}`);
  if (message) lines.push(`Message: ${message}`);
  lines.push(``, `Please guide us with the next steps and campus visit timing.`);
  return lines.join('\n');
}

export function buildInquiryEmailSubject({ referenceCode, studentName, targetClass, campusName }) {
  return `Admission Inquiry (${referenceCode}) — ${studentName} (${targetClass}) | ${campusName}`;
}

export function buildInquiryEmailBody({
  referenceCode,
  parentName,
  studentName,
  targetClass,
  campusName,
  phone,
  email,
  message,
}) {
  const lines = [
    `Namaste V.L.M. Hr. Sec. English School Admissions Desk,`,
    ``,
    `Please find below my admission inquiry details:`,
    ``,
    `Reference Number: ${referenceCode}`,
    `Preferred Campus: ${campusName}`,
    `Parent / Guardian: ${parentName}`,
    `Student Name: ${studentName}`,
    `Applying For Class: ${targetClass}`,
    `Mobile Number: +91 ${normalizeIndianPhone(phone)}`,
  ];
  if (email) lines.push(`Email: ${email}`);
  if (message) lines.push(`Message / Notes: ${message}`);
  lines.push(``, `Kindly share admission details and available campus visit timings.`, ``, `Regards,`, `${parentName}`);
  return lines.join('\n');
}

export function buildGrievanceWhatsAppMessage({
  referenceCode,
  campusName,
  reporterName,
  contact,
  category,
  details,
}) {
  return [
    `Confidential Submission — V.L.M. Grievance Redressal Cell`,
    `Ref No: ${referenceCode}`,
    `Campus: ${campusName}`,
    `Name: ${reporterName}`,
    `Contact: ${contact}`,
    `Category: ${category}`,
    ``,
    `Details:`,
    `${details}`,
  ].join('\n');
}

export function buildGrievanceEmailSubject({ referenceCode, category, campusName }) {
  return `Confidential Grievance (${referenceCode}) — ${category} | ${campusName}`;
}

export function buildGrievanceEmailBody({
  referenceCode,
  campusName,
  reporterName,
  contact,
  category,
  details,
}) {
  return [
    `To the Grievance-Harassment Redressal Cell,`,
    `V.L.M. Hr. Sec. English School, Raipur`,
    ``,
    `Reference Number: ${referenceCode}`,
    `Campus: ${campusName}`,
    `Submitted By: ${reporterName}`,
    `Contact (Phone/Email): ${contact}`,
    `Category: ${category}`,
    ``,
    `Description:`,
    `${details}`,
    ``,
    `Regards,`,
    `${reporterName}`,
  ].join('\n');
}

export function buildAdminReplyWhatsAppMessage({
  referenceCode,
  parentName,
  studentName,
  targetClass,
  campusName,
}) {
  return [
    `Namaste ${parentName},`,
    `Greetings from V.L.M. Hr. Sec. English School (${campusName}).`,
    `Thank you for your admission inquiry (Ref: ${referenceCode}) for ${studentName} applying to ${targetClass}.`,
    `We would be glad to assist you with admission details and schedule a campus visit. Please let us know a convenient time to speak.`,
  ].join('\n');
}

export function extractYouTubeId(url = '') {
  if (!url) return null;
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
  ];
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function getYouTubeThumbnail(url = '') {
  const id = extractYouTubeId(url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

export function getYouTubeEmbedUrl(url = '') {
  const id = extractYouTubeId(url);
  return id ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` : null;
}

export function isUdisePending(code = '') {
  return !code || String(code).includes('PENDING') || String(code).trim() === '';
}

export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return String(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function exportToCsv(filename, rows, columns) {
  const escapeCell = (val) => {
    const str = val === null || val === undefined ? '' : String(val);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const header = columns.map((c) => escapeCell(c.label)).join(',');
  const body = rows.map((row) =>
    columns
      .map((c) => escapeCell(typeof c.value === 'function' ? c.value(row) : row[c.key]))
      .join(',')
  );
  const csv = [header, ...body].join('\r\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function formatStatusLabel(status = '') {
  return String(status)
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (m) => m.toUpperCase());
}
