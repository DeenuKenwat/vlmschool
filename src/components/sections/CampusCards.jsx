import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Clock,
  GraduationCap,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import SpotlightCard from '@/components/SpotlightCard';
import { Badge } from '@/components/ui/Primitives';
import { buildTelHref, buildWhatsAppUrl, isUdisePending } from '@/lib/formatters';
import { SchoolCrest } from '@/components/ui/SchoolCrest';

export function CampusCards({ campuses = [], compact = false }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {campuses.map((campus) => {
        const pendingUdise = isUdisePending(campus.udise_code);
        const waUrl = buildWhatsAppUrl(
          campus.whatsapp || campus.phone,
          `Hello V.L.M. ${campus.short_name} Campus Admissions Desk, I would like to inquire about admissions.`
        );

        return (
          <SpotlightCard
            key={campus.id}
            theme="light"
            spotlightColor="#D4A94E"
            intensity={0.22}
            borderGlow={0.55}
            spotlightSize={280}
            style={{ '--spotlight-card-surface': '#F7F5F0', '--spotlight-card-border': '#E6E1D6' }}
            className="flex flex-col rounded-2xl border border-ivory-300 bg-ivory-100 p-0 shadow-card transition-shadow duration-300 hover:shadow-card-hover"
          >
            {/* Header visual plaque (uses real DB image if uploaded, else dignified heritage card) */}
            <div className="relative overflow-hidden bg-forest-900 px-6 py-6 text-white heritage-crest-pattern">
              {campus.image_url ? (
                <>
                  <img
                    src={campus.image_url}
                    alt={`${campus.name} — ${campus.short_name}`}
                    className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-900/72 to-forest-900/52" />
                </>
              ) : null}
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold-400/20 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-300 border border-gold-400/30">
                    {campus.is_main ? 'Main Campus' : campus.label || 'Branch Campus'}
                  </span>
                  <h3 className="mt-2.5 font-serif text-2xl font-semibold text-white">
                    {campus.short_name}
                  </h3>
                  <p className="mt-0.5 text-xs text-white/75">{campus.name}</p>
                </div>
                <SchoolCrest className="h-14 w-14" variant="light" />
              </div>
            </div>

            {/* Body details */}
            <div className="flex flex-1 flex-col p-6">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {pendingUdise ? (
                  <Badge variant="warning">UDISE: Pending verification</Badge>
                ) : (
                  <Badge variant="forest" className="tabular-nums">
                    <ShieldCheck className="h-3 w-3" />
                    UDISE: {campus.udise_code}
                  </Badge>
                )}
              </div>

              <div className="space-y-3 text-[13.5px] text-ink-700 flex-1">
                <p className="flex items-start gap-2.5 leading-relaxed">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{campus.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                  <span>{campus.class_range || 'Nursery onwards'}</span>
                </p>
                {!compact && campus.timings && (
                  <p className="flex items-start gap-2.5 text-[13px] text-ink-600">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <span>{campus.timings}</span>
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="mt-6 grid grid-cols-3 gap-2 border-t border-ivory-300 pt-4">
                <a
                  href={buildTelHref(campus.phone)}
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-ivory-300 bg-white px-2 text-xs font-semibold text-forest-900 transition-colors hover:border-forest-800 hover:bg-forest-50"
                  aria-label={`Call ${campus.short_name} campus`}
                >
                  <Phone className="h-3.5 w-3.5 text-forest-800" />
                  <span>Call</span>
                </a>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-forest-800 px-2 text-xs font-semibold text-white transition-colors hover:bg-forest-900"
                  aria-label={`WhatsApp ${campus.short_name} campus`}
                >
                  <MessageCircle className="h-3.5 w-3.5 text-gold-300" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={campus.map_url || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border border-ivory-300 bg-white px-2 text-xs font-semibold text-forest-900 transition-colors hover:border-gold-500 hover:bg-gold-50"
                  aria-label={`Open ${campus.short_name} campus in Google Maps`}
                >
                  <ExternalLink className="h-3.5 w-3.5 text-gold-600" />
                  <span>Maps</span>
                </a>
              </div>
              <Link
                to={`/admissions?campus=${campus.slug}`}
                className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-forest-50 py-2 text-xs font-semibold text-forest-800 transition-colors hover:bg-forest-100"
              >
                <span>Inquire for {campus.short_name}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SpotlightCard>
        );
      })}
    </div>
  );
}
