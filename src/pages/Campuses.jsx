import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, ExternalLink, Clock, GraduationCap, Bus, ShieldCheck, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { CampusCards } from '@/components/sections/CampusCards';
import { useSchoolData } from '@/context/SchoolDataContext';
import { Badge } from '@/components/ui/Primitives';
import { buildTelHref, buildWhatsAppUrl, isUdisePending } from '@/lib/formatters';

export function Campuses() {
  const { campuses } = useSchoolData();
  const [selectedSlug, setSelectedSlug] = useState(campuses?.[0]?.slug || 'sundar-nagar');
  const activeCampus = campuses.find((c) => c.slug === selectedSlug) || campuses[0];

  return (
    <>
      <PageHero
        eyebrow="THREE RAIPUR BRANCHES"
        title="Our Campuses"
        description="V.L.M. Hr. Sec. English School serves families across Sundar Nagar (Main Campus), Sejbahar (Branch 1), and Khilora (Branch 2)."
        breadcrumb="Campuses"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="container-school">
          {/* Interactive Branch Switcher */}
          <div className="mb-8 flex flex-wrap gap-2">
            {campuses.map((campus) => {
              const active = campus.slug === activeCampus?.slug;
              return (
                <button
                  key={campus.id}
                  type="button"
                  onClick={() => setSelectedSlug(campus.slug)}
                  className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors border ${
                    active
                      ? 'bg-forest-800 text-white border-forest-800'
                      : 'bg-ivory-100 text-ink-700 border-ivory-300 hover:border-forest-800/40'
                  }`}
                >
                  {campus.short_name}{' '}
                  <span className="opacity-70 text-xs">
                    ({campus.is_main ? 'Main' : campus.label || 'Branch'})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Branch Detail Panel + Map */}
          {activeCampus && (
            <div className="grid gap-6 lg:grid-cols-12 rounded-2xl border border-ivory-300 bg-ivory-100 p-6 sm:p-8 shadow-card">
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="gold">
                    {activeCampus.is_main ? 'Main Campus' : activeCampus.label || 'Branch'}
                  </Badge>
                  {isUdisePending(activeCampus.udise_code) ? (
                    <Badge variant="warning">UDISE: Pending verification</Badge>
                  ) : (
                    <Badge variant="forest" className="tabular-nums">
                      <ShieldCheck className="h-3 w-3" />
                      UDISE: {activeCampus.udise_code}
                    </Badge>
                  )}
                </div>

                <div>
                  <h2 className="font-serif text-3xl font-semibold text-ink-900">
                    {activeCampus.short_name}
                  </h2>
                  <p className="text-sm text-ink-600 mt-0.5">{activeCampus.name}</p>
                </div>

                <div className="space-y-3 text-sm text-ink-700 pt-2">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{activeCampus.address}</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>
                      <strong>Classes:</strong> {activeCampus.class_range || 'Nursery onwards'}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>
                      <strong>Timings:</strong>{' '}
                      {activeCampus.timings || 'Pending verification (editable in Admin)'}
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <Bus className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>
                      <strong>Transport:</strong>{' '}
                      {activeCampus.transport_note || 'Contact campus desk for route availability.'}
                    </span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-4">
                  <a
                    href={buildTelHref(activeCampus.phone)}
                    className="inline-flex items-center gap-2 rounded-lg border border-ivory-300 bg-white px-4 py-2.5 text-sm font-semibold text-forest-900 hover:border-forest-800"
                  >
                    <Phone className="h-4 w-4 text-forest-800" />
                    <span className="tabular-nums">{activeCampus.phone}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      activeCampus.whatsapp || activeCampus.phone,
                      `Hello V.L.M. ${activeCampus.short_name} Campus, I would like to schedule a campus visit.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-forest-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-forest-900"
                  >
                    <MessageCircle className="h-4 w-4 text-gold-300" />
                    WhatsApp Desk
                  </a>
                  <a
                    href={activeCampus.map_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-ivory-300 bg-white px-4 py-2.5 text-sm font-semibold text-forest-900 hover:border-gold-500"
                  >
                    <ExternalLink className="h-4 w-4 text-gold-600" />
                    Open Google Maps
                  </a>
                  <Link
                    to={`/admissions?campus=${activeCampus.slug}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-gold-400 px-4 py-2.5 text-sm font-semibold text-forest-950 hover:bg-gold-300"
                  >
                    <span>Admission Inquiry ({activeCampus.short_name})</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 overflow-hidden rounded-xl border border-ivory-300 bg-white min-h-[280px]">
                <iframe
                  title={`Map for V.L.M. ${activeCampus.short_name} Campus`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(
                    activeCampus.map_embed_query || activeCampus.address
                  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  loading="lazy"
                  className="h-full min-h-[280px] w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          )}

          {/* Side-by-side overview */}
          <div className="mt-14">
            <h3 className="mb-6 font-serif text-2xl font-semibold text-ink-900">
              All Campus Contacts at a Glance
            </h3>
            <CampusCards campuses={campuses} />
          </div>
        </div>
      </section>
    </>
  );
}
