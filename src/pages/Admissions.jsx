import React, { useState } from 'react';
import { ChevronDown, Phone, Mail } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { InquiryForm } from '@/components/sections/InquiryForm';
import { useSchoolData } from '@/context/SchoolDataContext';
import { ADMISSIONS_FAQS } from '@/data/seedData';
import { buildTelHref } from '@/lib/formatters';

export function Admissions() {
  const { settings } = useSchoolData();
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <PageHero
        eyebrow="ADMISSIONS"
        title="Admissions Inquiry & Guidance"
        description="Submit your campus-wise inquiry online for instant reference code generation, WhatsApp routing, and a printable acknowledgment slip."
        breadcrumb="Admissions"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="container-school grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InquiryForm source="admissions_page" />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-forest-900 p-6 text-white heritage-crest-pattern">
              <h3 className="font-serif text-xl font-semibold">Direct Admissions Desk</h3>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Prefer to speak with our office directly? Reach out during school hours:
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
                <a
                  href={buildTelHref(settings.office_phone)}
                  className="flex items-center gap-2.5 tabular-nums hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 text-gold-400" />
                  <span>{settings.office_phone} (Landline)</span>
                </a>
                <a
                  href={buildTelHref(settings.mobile_primary)}
                  className="flex items-center gap-2.5 tabular-nums hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 text-gold-400" />
                  <span>{settings.mobile_primary}</span>
                </a>
                <a
                  href={buildTelHref(settings.mobile_secondary)}
                  className="flex items-center gap-2.5 tabular-nums hover:text-gold-300"
                >
                  <Phone className="h-4 w-4 text-gold-400" />
                  <span>{settings.mobile_secondary}</span>
                </a>
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2.5 break-all hover:text-gold-300"
                >
                  <Mail className="h-4 w-4 text-gold-400 shrink-0" />
                  <span>{settings.email}</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-ivory-300 bg-ivory-100 p-6">
              <h3 className="font-serif text-xl font-semibold text-ink-900">
                Frequently Asked Questions
              </h3>
              <div className="mt-4 divide-y divide-ivory-300">
                {ADMISSIONS_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.q} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-2 text-left text-sm font-semibold text-ink-900"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-gold-600 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2 text-xs leading-relaxed text-ink-600">{faq.a}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
