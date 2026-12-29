import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, BellRing, Bell, Images, ShieldAlert, ArrowRight, Database } from 'lucide-react';
import { getInquiries } from '@/services/inquiryService';
import { getNotices } from '@/services/noticeService';
import { getGalleryItems } from '@/services/galleryService';
import { getGrievances } from '@/services/grievanceService';
import { getCampuses } from '@/services/campusService';
import { seedFirestoreDatabase } from '@/services/seedFirestore';
import { STATUS_COLORS } from '@/config/theme';
import { formatDate, formatStatusLabel } from '@/lib/formatters';
import { Button, Skeleton } from '@/components/ui/Primitives';
import { useToast } from '@/components/ui/ToastContext';
import { isFirebaseConfigured } from '@/lib/firebase';

export function Dashboard() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [stats, setStats] = useState({
    inquiries: [],
    notices: [],
    gallery: [],
    grievances: [],
    campuses: [],
  });

  const loadAll = async () => {
    setLoading(true);
    const [inquiries, notices, gallery, grievances, campuses] = await Promise.all([
      getInquiries().catch(() => []),
      getNotices({ includeUnpublished: true }).catch(() => []),
      getGalleryItems({ includeUnpublished: true }).catch(() => []),
      getGrievances().catch(() => []),
      getCampuses({ includeInactive: true }).catch(() => []),
    ]);
    setStats({ inquiries, notices, gallery, grievances, campuses });
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const counts = await seedFirestoreDatabase();
      toast({
        title: 'Firestore seeded with V.L.M. data',
        description: `Synced ${counts.campuses} campuses, ${counts.notices} notices, ${counts.documents} docs, ${counts.gallery} gallery items.`,
      });
      await loadAll();
    } catch (err) {
      toast({ title: 'Seed failed', description: err.message, variant: 'error' });
    } finally {
      setSeeding(false);
    }
  };

  const newLeadsCount = stats.inquiries.filter((i) => i.status === 'new').length;
  const activeNoticesCount = stats.notices.filter((n) => n.is_published).length;
  const openGrievancesCount = stats.grievances.filter((g) => g.status !== 'resolved').length;

  const branchBreakdown = stats.campuses.map((c) => ({
    id: c.id,
    name: c.short_name,
    count: stats.inquiries.filter((i) => i.campus_id === c.id || i.campuses?.id === c.id).length,
  }));

  const kpis = [
    { label: 'Total Inquiries', value: stats.inquiries.length, icon: Inbox, to: '/admin/inquiries' },
    { label: 'New Unread Leads', value: newLeadsCount, icon: BellRing, to: '/admin/inquiries' },
    { label: 'Active Notices', value: activeNoticesCount, icon: Bell, to: '/admin/notices' },
    { label: 'Gallery Items', value: stats.gallery.length, icon: Images, to: '/admin/gallery' },
    { label: 'Open Grievances', value: openGrievancesCount, icon: ShieldAlert, to: '/admin/grievances' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            Live snapshot across Sundar Nagar, Sejbahar, and Khilora branches.
          </p>
        </div>
        {isFirebaseConfigured && (
          <Button variant="outline" size="sm" onClick={handleSeed} disabled={seeding}>
            <Database className="h-4 w-4" />
            {seeding ? 'Seeding Firestore...' : 'Seed Default School Data'}
          </Button>
        )}
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-28" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {kpis.map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Link
                key={kpi.label}
                to={kpi.to}
                className="rounded-xl border border-ivory-300 bg-white p-5 shadow-sm hover:border-gold-400 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-ink-500">{kpi.label}</span>
                  <Icon className="h-4 w-4 text-forest-800" />
                </div>
                <p className="mt-3 font-serif text-3xl font-semibold tabular-nums text-ink-900">
                  {kpi.value}
                </p>
              </Link>
            );
          })}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Branch-wise Inquiry Breakdown */}
        <section className="rounded-xl border border-ivory-300 bg-white p-5 shadow-sm lg:col-span-5">
          <h2 className="font-serif text-lg font-semibold text-ink-900">
            Branch-wise Inquiries
          </h2>
          <div className="mt-4 space-y-3">
            {branchBreakdown.map((b) => {
              const pct =
                stats.inquiries.length > 0
                  ? Math.round((b.count / stats.inquiries.length) * 100)
                  : 0;
              return (
                <div key={b.id}>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-ink-800">{b.name}</span>
                    <span className="tabular-nums text-ink-600">
                      {b.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-ivory-200 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-forest-800"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Recent Leads Feed */}
        <section className="rounded-xl border border-ivory-300 bg-white p-5 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-ink-900">Recent Admission Leads</h2>
            <Link
              to="/admin/inquiries"
              className="inline-flex items-center gap-1 text-xs font-semibold text-forest-800 hover:text-gold-700"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {stats.inquiries.length === 0 ? (
            <p className="mt-6 text-sm text-ink-500">
              No admission inquiries recorded yet. New website form submissions appear here.
            </p>
          ) : (
            <div className="mt-4 divide-y divide-ivory-200">
              {stats.inquiries.slice(0, 6).map((inq) => (
                <div key={inq.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                  <div className="min-w-0">
                    <p className="font-semibold text-ink-900 truncate">
                      {inq.student_name}{' '}
                      <span className="font-normal text-ink-500">({inq.target_class})</span>
                    </p>
                    <p className="text-xs text-ink-500">
                      {inq.reference_code} • {inq.campuses?.short_name || 'Campus'} •{' '}
                      {formatDate(inq.created_at)}
                    </p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                      STATUS_COLORS[inq.status] || STATUS_COLORS.new
                    }`}
                  >
                    {formatStatusLabel(inq.status)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
