import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, ShieldCheck, ArrowRight } from 'lucide-react';
import { BrandWordmark } from '@/components/ui/SchoolCrest';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import { Button, Drawer } from '@/components/ui/Primitives';
import { useSchoolData } from '@/context/SchoolDataContext';
import { buildTelHref } from '@/lib/formatters';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { label: 'About', href: '/about' },
  { label: 'Campuses', href: '/campuses' },
  { label: 'Academics', href: '/academics' },
  { label: 'Facilities', href: '/facilities' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const location = useLocation();
  const { settings } = useSchoolData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={cn(
        'no-print sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-ivory-200',
        scrolled && 'shadow-soft'
      )}
    >
      <div className="container-school flex h-[74px] items-center justify-between gap-4">
        {/* Left: Crest & School Wordmark */}
        <Link to="/" aria-label="V.L.M. Hr. Sec. English School Home" className="shrink-0">
          <BrandWordmark variant="dark" logoUrl={settings.logo_url} />
        </Link>

        {/* Center/Right: 6 Primary Nav Items (with Skiper 40 Link000 hover underline) */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.href);
            return (
              <Link000
                key={item.href}
                href={item.href}
                className={cn(
                  'py-1 text-[13.5px] font-medium transition-colors',
                  active
                    ? 'text-forest-800 before:origin-left before:scale-x-100'
                    : 'text-ink-700 hover:text-forest-800'
                )}
              >
                {item.label}
              </Link000>
            );
          })}
        </nav>

        {/* Right: Highlighted Admissions CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <Button
            as={Link}
            to="/admissions"
            variant="primary"
            size="sm"
            className="hidden sm:inline-flex px-4 py-2.5 text-[13px]"
          >
            <span>Admissions</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ivory-300 text-forest-900 hover:bg-ivory-100 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} title="V.L.M. School">
        <div className="flex flex-col gap-1">
          <Link
            to="/"
            className={cn(
              'rounded-lg px-3 py-2.5 text-sm font-medium',
              location.pathname === '/'
                ? 'bg-forest-50 text-forest-800'
                : 'text-ink-700 hover:bg-ivory-100'
            )}
          >
            Home
          </Link>
          {NAV_ITEMS.map((item) => {
            const active = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'rounded-lg px-3 py-2.5 text-sm font-medium',
                  active ? 'bg-forest-50 text-forest-800' : 'text-ink-700 hover:bg-ivory-100'
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/faculty"
            className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ivory-100"
          >
            Faculty Directory
          </Link>
          <Link
            to="/grievance-cell"
            className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 hover:bg-ivory-100"
          >
            <ShieldCheck className="h-4 w-4 text-gold-600" />
            Grievance-Harassment Cell
          </Link>
        </div>

        <div className="mt-6 space-y-3 border-t border-ivory-200 pt-5">
          <Button as={Link} to="/admissions" variant="primary" className="w-full">
            Admissions Inquiry
            <ArrowRight className="h-4 w-4" />
          </Button>
          <a
            href={buildTelHref(settings.office_phone)}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-ivory-300 px-4 py-2.5 text-sm font-medium text-forest-900 hover:bg-ivory-100"
          >
            <Phone className="h-4 w-4 text-gold-600" />
            Call {settings.office_phone}
          </a>
        </div>
      </Drawer>
    </header>
  );
}
