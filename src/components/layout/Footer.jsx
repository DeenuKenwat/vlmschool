import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ShieldCheck, ExternalLink } from 'lucide-react';
import { BrandWordmark } from '@/components/ui/SchoolCrest';
import { useSchoolData } from '@/context/SchoolDataContext';
import { buildTelHref, isUdisePending } from '@/lib/formatters';

export function Footer() {
  const { settings, campuses } = useSchoolData();

  return (
    <footer className="no-print bg-forest-900 text-white">
      <div className="container-school py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Column 1: Brand Crest, Tagline & Central Contact */}
          <div className="lg:col-span-3">
            <BrandWordmark variant="light" showTagline logoUrl={settings.logo_url} />
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-white/70">
              Inspired by Vaibhav Laxmi Mata — a safe, happy, and structured co-educational
              English-medium school community in Raipur, Chhattisgarh.
            </p>
            <div className="mt-5 space-y-2.5 text-[13px] text-white/80">
              <a
                href={buildTelHref(settings.office_phone)}
                className="flex items-center gap-2 hover:text-gold-300 transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                <span className="tabular-nums">{settings.office_phone}</span>
              </a>
              <a
                href={`mailto:${settings.email}`}
                className="flex items-center gap-2 hover:text-gold-300 transition-colors break-all"
              >
                <Mail className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                <span>{settings.email}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-[15px] font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-[13px] text-white/75">
              <li>
                <Link to="/about" className="hover:text-gold-300 transition-colors">
                  History &amp; Vision
                </Link>
              </li>
              <li>
                <Link to="/academics#fee-rules" className="hover:text-gold-300 transition-colors">
                  Academic Fee Rules
                </Link>
              </li>
              <li>
                <Link to="/academics#exam-policy" className="hover:text-gold-300 transition-colors">
                  Exam &amp; Assessment
                </Link>
              </li>
              <li>
                <Link to="/faculty" className="hover:text-gold-300 transition-colors">
                  Faculty Directory
                </Link>
              </li>
              <li>
                <Link to="/grievance-cell" className="inline-flex items-center gap-1 hover:text-gold-300 transition-colors">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
                  Grievance Cell
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-gold-300 transition-colors">
                  Admissions Inquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Columns 3–5: Three Distinct Raipur Campus Address Columns */}
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7">
            {campuses.slice(0, 3).map((campus) => {
              const pendingUdise = isUdisePending(campus.udise_code);
              return (
                <div
                  key={campus.id}
                  className="rounded-xl border border-white/10 bg-forest-800/45 p-4"
                >
                  <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                    {campus.is_main ? 'Main Campus' : campus.label || 'Branch Campus'}
                  </span>
                  <h4 className="mt-1 font-serif text-[15px] font-semibold text-white">
                    {campus.short_name}
                  </h4>
                  <p className="mt-0.5 text-[11.5px] text-white/60">{campus.name}</p>

                  <div className="mt-3 space-y-2 text-[12.5px] text-white/75">
                    <p className="flex items-start gap-2 leading-snug">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-400" />
                      <span>{campus.address}</span>
                    </p>
                    <p className="text-[11.5px] text-white/65">
                      <span className="font-medium text-white/85">UDISE:</span>{' '}
                      {pendingUdise ? (
                        <span className="italic text-gold-300/90">Pending verification</span>
                      ) : (
                        <span className="tabular-nums">{campus.udise_code}</span>
                      )}
                    </p>
                    <a
                      href={buildTelHref(campus.phone)}
                      className="flex items-center gap-2 tabular-nums hover:text-gold-300 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-gold-400" />
                      <span>{campus.phone}</span>
                    </a>
                    {campus.map_url && (
                      <a
                        href={campus.map_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 pt-0.5 text-[11.5px] text-gold-300 hover:text-gold-200"
                      >
                        <span>View on Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar with clearance for mobile sticky action bar */}
      <div className="border-t border-white/10">
        <div className="container-school flex flex-col items-center justify-between gap-2 py-5 pb-20 text-center md:flex-row md:pb-6 md:text-left">
          <p className="text-[13px] text-white/70">
            © 2026 V.L.M. Hr. Sec. English School, Raipur. All rights reserved.
          </p>
          <p className="text-sm text-white/75 text-center md:text-right">
            {settings.credit_url ? (
              <a
                href={settings.credit_url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-gold-300"
              >
                Designed By <span aria-label="love">❤️</span> Deena
              </a>
            ) : (
              <span>
                Designed By <span aria-label="love">❤️</span> Deena
              </span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
