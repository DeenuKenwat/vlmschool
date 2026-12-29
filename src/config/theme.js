/**
 * Central design tokens aligned to the V.L.M. Hr. Sec. English School
 * heritage forest-green & antique-gold visual system.
 */
export const THEME = {
  colors: {
    forestDark: '#0D2E23',
    forestPrimary: '#0E3226',
    forestMid: '#164535',
    goldPrimary: '#C99A40',
    goldSoft: '#D4A94E',
    goldBorder: '#E2C278',
    ivoryCard: '#F7F5F0',
    ivoryBorder: '#E6E1D6',
    ink: '#11241D',
    inkMuted: '#4A5550',
    white: '#FFFFFF',
  },
  motion: {
    // MotionSites choreography curves
    easeOutExpo: [0.16, 1, 0.3, 1],
    easeOutQuint: [0.22, 1, 0.36, 1],
    easeReveal: [0.25, 0.1, 0.25, 1],
    durationShort: 0.22,
    durationEditorial: 0.65,
    durationHero: 0.78,
  },
  viewport: {
    once: true,
    margin: '-64px',
  },
};

export const STATUS_COLORS = {
  new: 'bg-amber-50 text-amber-800 border-amber-200',
  contacted: 'bg-sky-50 text-sky-800 border-sky-200',
  campus_visited: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  enrolled: 'bg-forest-800 text-ivory-50 border-forest-800',
  closed: 'bg-stone-100 text-stone-600 border-stone-200',
  submitted: 'bg-amber-50 text-amber-800 border-amber-200',
  under_review: 'bg-sky-50 text-sky-800 border-sky-200',
  resolved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};
