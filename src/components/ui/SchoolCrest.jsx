import React from 'react';
import { cn } from '@/lib/utils';

export const DEFAULT_LOGO_URL = '/images/vlm-logo.png';

/**
 * Official V.L.M. Hr. Sec. English School logo emblem.
 * Uses the transparent PNG crest everywhere (Navbar, Footer, Campus cards,
 * Leadership fallback, Faculty, Print Slip, Admin sidebar & login).
 */
export function SchoolCrest({ className = 'h-11 w-11', variant = 'dark', src }) {
  const logoSrc = src || DEFAULT_LOGO_URL;
  return (
    <img
      src={logoSrc}
      alt="V.L.M. Hr. Sec. English School Logo"
      className={cn(
        'shrink-0 object-contain select-none',
        variant === 'light' && 'drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)]',
        className
      )}
    />
  );
}

export function BrandWordmark({ variant = 'dark', showTagline = false, logoUrl }) {
  const isLight = variant === 'light';
  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 text-left">
      <SchoolCrest
        className="h-11 w-11 sm:h-12 sm:w-12"
        variant={variant}
        src={logoUrl}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-[19px] sm:text-[21px] font-semibold tracking-[0.04em]',
            isLight ? 'text-white' : 'text-forest-900'
          )}
        >
          V.L.M.
        </span>
        <span
          className={cn(
            'mt-1 text-[9.5px] sm:text-[10px] font-medium tracking-[0.14em] uppercase',
            isLight ? 'text-gold-300' : 'text-ink-600'
          )}
        >
          Hr. Sec. English School
        </span>
        {showTagline && (
          <span
            className={cn(
              'mt-1 text-[11px] italic',
              isLight ? 'text-white/75' : 'text-gold-700'
            )}
          >
            Believing in Success
          </span>
        )}
      </span>
    </span>
  );
}
