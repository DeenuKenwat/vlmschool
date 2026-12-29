import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Download, ArrowRight, ClipboardList, WalletCards, FileCheck2, BookMarked } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { Badge, Button, EmptyState } from '@/components/ui/Primitives';
import { getDocuments } from '@/services/documentService';
import { SEED_DOCUMENTS } from '@/data/seedData';

const CATEGORY_LABELS = {
  admission: { label: 'Admission Rules', anchor: 'admission-rules', icon: ClipboardList },
  fees: { label: 'Academic Fee Rules', anchor: 'fee-rules', icon: WalletCards },
  examination: { label: 'Examination & Assessment', anchor: 'exam-policy', icon: FileCheck2 },
  rules: { label: 'School Rules', anchor: 'school-rules', icon: BookMarked },
  calendar: { label: 'Academic Calendar', anchor: 'calendar', icon: FileText },
  grievance: { label: 'Grievance Charter', anchor: 'grievance', icon: FileText },
  mandatory: { label: 'Mandatory Public Info', anchor: 'mandatory', icon: FileText },
};

export function Academics() {
  const [documents, setDocuments] = useState(SEED_DOCUMENTS);
  const [filterCat, setFilterCat] = useState('all');

  useEffect(() => {
    getDocuments().then((docs) => {
      if (docs?.length) setDocuments(docs);
    });
  }, []);

  const visibleDocs =
    filterCat === 'all' ? documents : documents.filter((d) => d.category === filterCat);

  return (
    <>
      <PageHero
        eyebrow="CURRICULUM & POLICIES"
        title="Academics, Rules & Downloads"
        description="Structured co-educational English-medium education from Nursery onwards (Nursery to Class XII confirmed at Khilora). Access policies, fee guidelines, and downloadable PDFs."
        breadcrumb="Academics"
      />

      {/* Core Academic Policy Anchors */}
      <section className="py-12 bg-white">
        <div className="container-school grid gap-6 md:grid-cols-2">
          <div id="admission-rules" className="scroll-mt-24 rounded-2xl border border-ivory-300 bg-ivory-100 p-6">
            <ClipboardList className="h-6 w-6 text-forest-800" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink-900">
              Admission Process &amp; Rules
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Admissions inquiries are accepted across Sundar Nagar, Sejbahar, and Khilora
              branches. Parents are encouraged to submit an inquiry online, bring basic student
              identification records during the campus visit, and confirm class seat availability
              directly with the admissions desk.
            </p>
            <Button as={Link} to="/admissions" variant="primary" size="sm" className="mt-4">
              Submit Inquiry
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>

          <div id="exam-policy" className="scroll-mt-24 rounded-2xl border border-ivory-300 bg-ivory-100 p-6">
            <FileCheck2 className="h-6 w-6 text-forest-800" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink-900">
              Examination &amp; Assessment
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Continuous evaluation supports steady academic foundations without undue pressure.
              Term assessment circulars and board guidelines are uploaded in the Downloads library
              below as soon as published by the school office.
            </p>
          </div>

          <div id="fee-rules" className="scroll-mt-24 rounded-2xl border border-ivory-300 bg-ivory-100 p-6">
            <WalletCards className="h-6 w-6 text-forest-800" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink-900">
              Academic Fee Rules
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Official campus-wise fee schedules and payment timelines are managed through the Admin
              CMS. Until PDF charts are uploaded, please confirm exact fees directly at the campus
              office or call <strong>0771-4912999</strong>.
            </p>
          </div>

          <div id="school-rules" className="scroll-mt-24 rounded-2xl border border-ivory-300 bg-ivory-100 p-6">
            <BookMarked className="h-6 w-6 text-forest-800" />
            <h2 className="mt-3 font-serif text-2xl font-semibold text-ink-900">
              School Rules &amp; Conduct
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-700">
              Regular attendance, punctual arrival, neat uniform, and mutual respect help maintain a
              safe, happy, and structured campus community where every learner thrives.
            </p>
          </div>
        </div>
      </section>

      {/* Downloadable PDFs Library */}
      <section className="py-12 bg-ivory-50 border-t border-ivory-200">
        <div className="container-school">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-600">
                DOWNLOADS LIBRARY
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-ink-900">
                Circulars, Policies &amp; Mandatory Info
              </h2>
            </div>

            <select
              value={filterCat}
              onChange={(e) => setFilterCat(e.target.value)}
              aria-label="Filter documents by category"
              className="rounded-lg border border-ivory-300 bg-white px-3.5 py-2 text-sm text-ink-900 focus:border-forest-800 focus:outline-none"
            >
              <option value="all">All Categories</option>
              {Object.entries(CATEGORY_LABELS).map(([key, meta]) => (
                <option key={key} value={key}>
                  {meta.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {visibleDocs.length === 0 ? (
              <div className="md:col-span-2">
                <EmptyState
                  icon={FileText}
                  title="No documents in this category"
                  description="School administrators can upload official PDFs under Admin → Documents Manager."
                />
              </div>
            ) : (
              visibleDocs.map((doc) => (
                <article
                  key={doc.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="forest">
                        {CATEGORY_LABELS[doc.category]?.label || doc.category}
                      </Badge>
                      {doc.academic_year && (
                        <span className="text-[11px] text-ink-500">{doc.academic_year}</span>
                      )}
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-semibold text-ink-900">
                      {doc.title}
                    </h3>
                    {doc.description && (
                      <p className="mt-1 text-xs leading-relaxed text-ink-600">{doc.description}</p>
                    )}
                  </div>
                  <div className="shrink-0">
                    {doc.file_url ? (
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-forest-800 px-4 py-2 text-xs font-semibold text-white hover:bg-forest-900"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-ivory-300 bg-ivory-50 px-3.5 py-2 text-xs font-medium text-ink-500">
                        PDF Pending Upload
                      </span>
                    )}
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
