import React from 'react';
import { Phone, Mail, Globe } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { CampusCards } from '@/components/sections/CampusCards';
import { InquiryForm } from '@/components/sections/InquiryForm';
import { useSchoolData } from '@/context/SchoolDataContext';
import { buildTelHref } from '@/lib/formatters';

export function Contact() {
  const { settings, campuses } = useSchoolData();

  return (
    <>
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Contact V.L.M. School"
        description="Reach our Raipur office landline, mobile desks, email, or visit Sundar Nagar, Sejbahar, or Khilora campus."
        breadcrumb="Contact"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="container-school space-y-12">
          {/* Quick Contact Strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            <a
              href={buildTelHref(settings.office_phone)}
              className="flex items-center gap-4 rounded-2xl border border-ivory-300 bg-ivory-100 p-5 hover:border-gold-400 transition-colors"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-500">Office Landline &amp; Mobile</p>
                <p className="font-semibold text-ink-900 tabular-nums">{settings.office_phone}</p>
                <p className="text-xs text-ink-600 tabular-nums">
                  {settings.mobile_primary} / {settings.mobile_secondary}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${settings.email}`}
              className="flex items-center gap-4 rounded-2xl border border-ivory-300 bg-ivory-100 p-5 hover:border-gold-400 transition-colors"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-ink-500">Email Desk</p>
                <p className="font-semibold text-ink-900 truncate">{settings.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-ivory-300 bg-ivory-100 p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                <Globe className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-ink-500">Official Domain</p>
                <p className="font-semibold text-ink-900">{settings.domain || 'www.vlmenglishschool.in'}</p>
              </div>
            </div>
          </div>

          <CampusCards campuses={campuses} />

          <div className="max-w-4xl mx-auto">
            <InquiryForm source="contact_page" />
          </div>
        </div>
      </section>
    </>
  );
}
