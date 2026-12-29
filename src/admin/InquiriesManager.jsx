import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Download,
  Printer,
  Phone,
  MessageCircle,
  StickyNote,
  Trash2,
  Inbox,
} from 'lucide-react';
import { getInquiries, updateInquiry, deleteInquiry } from '@/services/inquiryService';
import { getCampuses } from '@/services/campusService';
import {
  buildAdminReplyWhatsAppMessage,
  buildTelHref,
  buildWhatsAppUrl,
  exportToCsv,
  formatDate,
  formatStatusLabel,
} from '@/lib/formatters';
import { STATUS_COLORS } from '@/config/theme';
import { Button, ConfirmDialog, EmptyState, Modal } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

const STATUSES = ['new', 'contacted', 'campus_visited', 'enrolled', 'closed'];

export function InquiriesManager() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);
  const [campuses, setCampuses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [campusFilter, setCampusFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [notesModal, setNotesModal] = useState(null);
  const [notesDraft, setNotesDraft] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const [inq, camp] = await Promise.all([getInquiries(), getCampuses({ includeInactive: true })]);
      setRows(inq);
      setCampuses(camp);
    } catch (err) {
      toast({ title: 'Failed to load inquiries', description: err.message, variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    return rows.filter((row) => {
      if (campusFilter !== 'all' && row.campus_id !== campusFilter && row.campuses?.id !== campusFilter) {
        return false;
      }
      if (statusFilter !== 'all' && row.status !== statusFilter) return false;
      if (dateFrom && row.created_at && row.created_at.slice(0, 10) < dateFrom) return false;
      if (dateTo && row.created_at && row.created_at.slice(0, 10) > dateTo) return false;
      const q = query.trim().toLowerCase();
      if (q) {
        const hay = `${row.reference_code} ${row.parent_name} ${row.student_name} ${row.phone} ${row.target_class}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [rows, query, campusFilter, statusFilter, dateFrom, dateTo]);

  const handleStatusChange = async (id, status) => {
    try {
      await updateInquiry(id, { status });
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      toast({ title: 'Status updated' });
    } catch (err) {
      toast({ title: 'Update failed', description: err.message, variant: 'error' });
    }
  };

  const handleSaveNotes = async () => {
    if (!notesModal) return;
    try {
      await updateInquiry(notesModal.id, { admin_notes: notesDraft });
      setRows((prev) =>
        prev.map((r) => (r.id === notesModal.id ? { ...r, admin_notes: notesDraft } : r))
      );
      setNotesModal(null);
      toast({ title: 'Admin notes saved' });
    } catch (err) {
      toast({ title: 'Save failed', description: err.message, variant: 'error' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteInquiry(deleteTarget.id);
      setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      setDeleteTarget(null);
      toast({ title: 'Inquiry deleted' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err.message, variant: 'error' });
    }
  };

  const handleExportCsv = () => {
    exportToCsv(`vlm-admission-inquiries-${new Date().toISOString().slice(0, 10)}.csv`, filtered, [
      { label: 'Reference Code', key: 'reference_code' },
      { label: 'Date', value: (r) => formatDate(r.created_at) },
      { label: 'Campus', value: (r) => r.campuses?.short_name || '' },
      { label: 'Parent Name', key: 'parent_name' },
      { label: 'Student Name', key: 'student_name' },
      { label: 'Class', key: 'target_class' },
      { label: 'Phone', key: 'phone' },
      { label: 'Email', key: 'email' },
      { label: 'Status', value: (r) => formatStatusLabel(r.status) },
      { label: 'Message', key: 'message' },
      { label: 'Admin Notes', key: 'admin_notes' },
    ]);
  };

  return (
    <div className="space-y-5">
      <div className="no-print flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Admission Leads CRM
          </h1>
          <p className="text-sm text-ink-600">
            {filtered.length} matching inquiries
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExportCsv} disabled={!filtered.length}>
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="primary" size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />
            Print Inquiry Sheet
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="no-print grid gap-3 rounded-xl border border-ivory-300 bg-white p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ref, parent, student, phone..."
            className="w-full rounded-lg border border-ivory-300 bg-ivory-50 py-2 pl-9 pr-3 text-sm focus:border-forest-800 focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={campusFilter}
          onChange={(e) => setCampusFilter(e.target.value)}
          className="rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm focus:border-forest-800 focus:outline-none"
        >
          <option value="all">All Campuses</option>
          {campuses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.short_name}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-ivory-300 bg-ivory-50 px-3 py-2 text-sm focus:border-forest-800 focus:outline-none"
        >
          <option value="all">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {formatStatusLabel(s)}
            </option>
          ))}
        </select>
        <div className="flex gap-2 sm:col-span-2">
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            aria-label="From date"
            className="w-1/2 min-w-0 rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-2 text-xs"
          />
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            aria-label="To date"
            className="w-1/2 min-w-0 rounded-lg border border-ivory-300 bg-ivory-50 px-2.5 py-2 text-xs"
          />
        </div>
      </div>

      {/* Print-Only Header */}
      <div className="print-only mb-4">
        <h2 className="font-serif text-xl font-bold">
          V.L.M. Hr. Sec. English School — Admission Inquiry Sheet
        </h2>
        <p className="text-xs">Printed on: {formatDate(new Date().toISOString())} | Total: {filtered.length}</p>
      </div>

      {/* Table */}
      <div className="print-area overflow-x-auto rounded-xl border border-ivory-300 bg-white shadow-sm">
        {loading ? (
          <div className="p-8 text-center text-sm text-ink-500">Loading inquiries...</div>
        ) : filtered.length === 0 ? (
          <div className="p-6">
            <EmptyState
              icon={Inbox}
              title="No inquiries match your filters"
              description="Try clearing filters or wait for new parent submissions from the website."
            />
          </div>
        ) : (
          <table className="w-full min-w-[900px] text-left text-xs">
            <thead className="bg-forest-900 text-white uppercase tracking-wider text-[10.5px]">
              <tr>
                <th className="px-3.5 py-3">Ref / Date</th>
                <th className="px-3.5 py-3">Student &amp; Class</th>
                <th className="px-3.5 py-3">Parent &amp; Phone</th>
                <th className="px-3.5 py-3">Campus</th>
                <th className="px-3.5 py-3">Status</th>
                <th className="no-print px-3.5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200">
              {filtered.map((row) => {
                const waUrl = buildWhatsAppUrl(
                  row.phone,
                  buildAdminReplyWhatsAppMessage({
                    referenceCode: row.reference_code,
                    parentName: row.parent_name,
                    studentName: row.student_name,
                    targetClass: row.target_class,
                    campusName: row.campuses?.short_name || 'Raipur',
                  })
                );

                return (
                  <tr key={row.id} className="hover:bg-ivory-50">
                    <td className="px-3.5 py-3 align-top">
                      <p className="font-semibold tabular-nums text-forest-900">
                        {row.reference_code}
                      </p>
                      <p className="text-[11px] text-ink-500">{formatDate(row.created_at)}</p>
                    </td>
                    <td className="px-3.5 py-3 align-top">
                      <p className="font-semibold text-ink-900">{row.student_name}</p>
                      <p className="text-[11px] text-ink-600">{row.target_class}</p>
                    </td>
                    <td className="px-3.5 py-3 align-top">
                      <p className="font-medium text-ink-900">{row.parent_name}</p>
                      <p className="tabular-nums text-[11px] text-ink-600">+91 {row.phone}</p>
                    </td>
                    <td className="px-3.5 py-3 align-top text-ink-700">
                      {row.campuses?.short_name || 'Unassigned'}
                    </td>
                    <td className="px-3.5 py-3 align-top">
                      <select
                        value={row.status}
                        onChange={(e) => handleStatusChange(row.id, e.target.value)}
                        aria-label={`Status for ${row.reference_code}`}
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-medium focus:outline-none ${
                          STATUS_COLORS[row.status] || STATUS_COLORS.new
                        }`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {formatStatusLabel(s)}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="no-print px-3.5 py-3 align-top">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={buildTelHref(`+91${row.phone}`)}
                          title="Call parent"
                          className="rounded-md border border-ivory-300 p-1.5 text-forest-800 hover:bg-forest-50"
                        >
                          <Phone className="h-3.5 w-3.5" />
                        </a>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="WhatsApp reply"
                          className="rounded-md bg-forest-800 p-1.5 text-gold-300 hover:bg-forest-900"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setNotesModal(row);
                            setNotesDraft(row.admin_notes || '');
                          }}
                          title="Admin notes"
                          className="rounded-md border border-ivory-300 p-1.5 text-ink-700 hover:bg-ivory-200"
                        >
                          <StickyNote className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(row)}
                          title="Delete lead"
                          className="rounded-md border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Notes Modal */}
      <Modal
        open={Boolean(notesModal)}
        onClose={() => setNotesModal(null)}
        title={`Notes — ${notesModal?.reference_code || ''}`}
        maxWidth="max-w-lg"
      >
        {notesModal && (
          <div className="space-y-4">
            <div className="rounded-lg bg-ivory-100 p-3 text-xs text-ink-700">
              <p>
                <strong>Parent Message:</strong> {notesModal.message || 'No message provided.'}
              </p>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-ink-700">
                Private Admin Notes
              </span>
              <textarea
                rows={4}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Call outcome, campus visit date, document verification status..."
                className="w-full rounded-lg border border-ivory-300 p-3 text-sm focus:border-forest-800 focus:outline-none"
              />
            </label>
            <div className="flex justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => setNotesModal(null)}>
                Cancel
              </Button>
              <Button variant="primary" size="sm" onClick={handleSaveNotes}>
                Save Notes
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Admission Inquiry"
        message={`Delete inquiry ${deleteTarget?.reference_code} for ${deleteTarget?.student_name}?`}
      />
    </div>
  );
}
