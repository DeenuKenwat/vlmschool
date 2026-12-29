import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Phone, ShieldAlert, FileText, Users, ArrowRight } from 'lucide-react';
import { useSchoolData } from '@/context/SchoolDataContext';
import { buildTelHref } from '@/lib/formatters';
import { Modal } from '@/components/ui/Primitives';

export function AnnouncementBar() {
  const { tickerNotices, settings } = useSchoolData();
  const [activeNotice, setActiveNotice] = useState(null);

  const primaryItems =
    tickerNotices?.length > 0
      ? tickerNotices
      : [
          {
            id: 'fallback',
            title: 'Admissions Inquiries Open — Sundar Nagar, Sejbahar & Khilora Campuses',
            content: 'Reach our admissions desk at 0771-4912999 or submit an online inquiry.',
          },
        ];

  return (
    <div className="no-print relative z-40 bg-forest-900 text-white border-b border-white/10">
      <div className="container-school flex h-9 items-center justify-between gap-4 text-[11.5px]">
        {/* Left: Live Announcement Ticker */}
        <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
          <Bell className="h-3.5 w-3.5 shrink-0 text-gold-400" aria-hidden="true" />
          <div className="min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent_0%,#000_2%,#000_92%,transparent_100%)]">
            <div className="ticker-track flex w-max items-center gap-8 whitespace-nowrap">
              {[...primaryItems, ...primaryItems].map((notice, idx) => (
                <button
                  key={`${notice.id}-${idx}`}
                  type="button"
                  onClick={() => setActiveNotice(notice)}
                  className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-gold-300"
                >
                  <span className="font-medium">{notice.title}</span>
                  {notice.attachment_url && <FileText className="h-3 w-3 text-gold-300" />}
                  <span className="text-gold-400/60">|</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Utility Portal Shortcuts (matching reference top strip) */}
        <div className="hidden shrink-0 items-center gap-4 md:flex text-white/85">
          <Link
            to="/grievance-cell"
            className="inline-flex items-center gap-1 transition-colors hover:text-gold-300"
          >
            <ShieldAlert className="h-3.5 w-3.5 text-gold-400" />
            <span>Grievance Cell</span>
          </Link>
          <Link
            to="/faculty"
            className="inline-flex items-center gap-1 transition-colors hover:text-gold-300"
          >
            <Users className="h-3.5 w-3.5 text-gold-400" />
            <span>Faculty</span>
          </Link>
          <a
            href={buildTelHref(settings.office_phone)}
            className="inline-flex items-center gap-1 tabular-nums transition-colors hover:text-gold-300"
          >
            <Phone className="h-3.5 w-3.5 text-gold-400" />
            <span>{settings.office_phone}</span>
          </a>
          <Link
            to="/admissions"
            className="inline-flex items-center gap-1 font-semibold text-gold-300 transition-colors hover:text-gold-200"
          >
            <span>Apply Now</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      <Modal
        open={Boolean(activeNotice)}
        onClose={() => setActiveNotice(null)}
        title={activeNotice?.category || 'School Notice'}
        maxWidth="max-w-lg"
      >
        {activeNotice && (
          <div>
            <h4 className="font-serif text-xl text-ink-900">{activeNotice.title}</h4>
            {activeNotice.publish_date && (
              <p className="mt-1 text-xs text-ink-500">Published: {activeNotice.publish_date}</p>
            )}
            <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink-700">
              {activeNotice.content}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {activeNotice.attachment_url && (
                <a
                  href={activeNotice.attachment_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-forest-800 px-4 py-2 text-xs font-medium text-white hover:bg-forest-900"
                >
                  <FileText className="h-3.5 w-3.5" />
                  Download Attachment (PDF)
                </a>
              )}
              <Link
                to="/admissions"
                onClick={() => setActiveNotice(null)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-ivory-300 px-4 py-2 text-xs font-medium text-ink-900 hover:bg-ivory-100"
              >
                Admissions Inquiry
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
