import React, { useEffect, useState } from 'react';
import { ShieldAlert, Trash2 } from 'lucide-react';
import { getGrievances, updateGrievance, deleteGrievance } from '@/services/grievanceService';
import { STATUS_COLORS } from '@/config/theme';
import { formatDate, formatStatusLabel } from '@/lib/formatters';
import { ConfirmDialog, EmptyState } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';

const GRV_STATUSES = ['submitted', 'under_review', 'resolved'];

export function GrievancesManager() {
  const { toast } = useToast();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    getGrievances()
      .then(setRows)
      .catch((err) =>
        toast({ title: 'Load failed', description: err.message, variant: 'error' })
      )
      .finally(() => setLoading(false));
  }, []);

  const handleStatus = async (id, status) => {
    try {
      await updateGrievance(id, { status });
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      toast({ title: 'Grievance status updated' });
    } catch (err) {
      toast({ title: 'Update failed', description: err.message, variant: 'error' });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteGrievance(deleteTarget.id);
      setRows((prev) => prev.filter((r) => r.id !== deleteTarget.id));
      setDeleteTarget(null);
      toast({ title: 'Submission deleted' });
    } catch (err) {
      toast({ title: 'Delete failed', description: err.message, variant: 'error' });
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
          Grievance Submissions
        </h1>
        <p className="text-sm text-ink-600">
          Confidential submissions protected by admin-only Firestore Security Rules.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-ink-500">Loading submissions...</p>
      ) : rows.length === 0 ? (
        <EmptyState
          icon={ShieldAlert}
          title="No grievance submissions"
          description="Submitted concerns from the Grievance-Harassment Redressal Cell page appear here."
        />
      ) : (
        <div className="space-y-3">
          {rows.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-ivory-300 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold tabular-nums text-forest-800">
                    {item.reference_code} • {item.category} •{' '}
                    {item.campuses?.short_name || 'All Campuses'}
                  </p>
                  <h3 className="mt-1 text-sm font-semibold text-ink-900">
                    {item.reporter_name}{' '}
                    <span className="font-normal text-ink-500">({item.phone_or_email})</span>
                  </h3>
                  <p className="text-[11px] text-ink-500">{formatDate(item.created_at)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) => handleStatus(item.id, e.target.value)}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                      STATUS_COLORS[item.status] || STATUS_COLORS.submitted
                    }`}
                  >
                    {GRV_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {formatStatusLabel(s)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="rounded-md border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                    aria-label="Delete grievance"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-line rounded-lg bg-ivory-50 p-3 text-sm text-ink-700">
                {item.details}
              </p>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Delete Grievance Submission"
        message={`Permanently delete ${deleteTarget?.reference_code}?`}
      />
    </div>
  );
}
