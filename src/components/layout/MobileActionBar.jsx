import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { useSchoolData } from '@/context/SchoolDataContext';
import { buildTelHref, buildWhatsAppUrl } from '@/lib/formatters';

/**
 * Discreet mobile-only sticky bottom quick-action bar.
 * Footer uses pb-20 md:pb-6 so copyright and credit remain completely unobstructed.
 */
export function MobileActionBar() {
  const { settings, campuses } = useSchoolData();
  const mainWhatsapp = campuses?.[0]?.whatsapp || settings.mobile_primary;
  const waUrl = buildWhatsAppUrl(
    mainWhatsapp,
    'Hello V.L.M. Hr. Sec. English School, Raipur. I would like to inquire about admissions.'
  );

  return (
    <div className="mobile-action-bar no-print fixed inset-x-0 bottom-0 z-30 border-t border-ivory-300 bg-white/95 p-2.5 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={buildTelHref(settings.office_phone)}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-forest-800/25 bg-ivory-100 text-[13px] font-semibold text-forest-900 active:scale-[0.98]"
        >
          <Phone className="h-4 w-4 text-forest-800" />
          <span>Call Now</span>
        </a>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-forest-800 text-[13px] font-semibold text-white active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4 text-gold-300" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
