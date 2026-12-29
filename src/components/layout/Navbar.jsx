import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone, ShieldCheck, ArrowRight, MessageCircle, Users } from 'lucide-react';
import { BrandWordmark, SchoolCrest } from '@/components/ui/SchoolCrest';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import { Button, Drawer } from '@/components/ui/Primitives';
import { useSchoolData } from '@/context/SchoolDataContext';
import { buildTelHref, buildWhatsAppUrl } from '@/lib/formatters';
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
  const { settings, campuses } = useSchoolData();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer automatically on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Close drawer automatically when resizing to desktop width (lg >= 1024px)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const closeDrawer = () => setMobileOpen(false);
  const waHref = buildWhatsAppUrl(
    campuses?.[0]?.whatsapp || settings.mobile_primary,
    'Hello V.L.M. Hr. Sec. English School, Raipur. I would like to inquire about admissions.'
  );

  return (
    <>
      <header
        className={cn(
          'no-print sticky top-0 z-30 w-full bg-white/95 backdrop-blur-md transition-shadow duration-200 border-b border-ivory-200',
          scrolled && 'shadow-soft'
        )}
      >
        <div className="container-school flex h-[74px] items-center justify-between gap-3">
          {/* Left: Official School Logo & Wordmark */}
          <Link to="/" aria-label="V.L.M. Hr. Sec. English School Home" className="shrink-0">
            <BrandWordmark variant="dark" logoUrl={settings.logo_url} />
          </Link>

          {/* Center/Right: 6 Primary Nav Items (Desktop lg+) */}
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

          {/* Right: Admissions CTA + Mobile/Tablet Hamburger */}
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
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-ivory-300 bg-white text-forest-900 transition-colors hover:bg-ivory-100 active:scale-[0.97] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header> AND portaled to document.body so backdrop-blur never clips it */}
      <Drawer
        id="mobile-nav-drawer"
        open={mobileOpen}
        onClose={closeDrawer}
        title={
          <span className="inline-flex items-center gap-2.5">
            <SchoolCrest className="h-8 w-8" src={settings.logo_url} />
            <span className="font-serif text-base font-semibold text-forest-900">
              V.L.M. School
            </span>
          </span>
        }
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          <Link
            to="/"
            onClick={closeDrawer}
            className={cn(
              'rounded-lg px-3.5 py-3 text-[15px] font-medium transition-colors',
              location.pathname === '/'
                ? 'bg-forest-50 text-forest-800'
                : 'text-ink-800 hover:bg-ivory-100'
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
                onClick={closeDrawer}
                className={cn(
                  'rounded-lg px-3.5 py-3 text-[15px] font-medium transition-colors',
                  active ? 'bg-forest-50 text-forest-800' : 'text-ink-800 hover:bg-ivory-100'
                )}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="my-2 border-t border-ivory-200" />
          <Link
            to="/faculty"
            onClick={closeDrawer}
            className={cn(
              'flex items-center gap-2.5 rounded-lg px-3.5 py-3 text-[14.5px] font-medium transition-colors',
              location.pathname.startsWith('/faculty')
                ? 'bg-forest-50 text-forest-800'
                : 'text-ink-700 hover:bg-ivory-100'
            )}
          >
            <Users className="h-4 w-4 text-gold-600" />
            Faculty Directory
          </Link>
          <Link
            to="/grievance-cell"
            onClick={closeDrawer}
            className={cn(
              'flex items-center gap-2.5 rounded-lg px-3.5 py-3 text-[14.5px] font-medium transition-colors',
              location.pathname.startsWith('/grievance-cell')
                ? 'bg-forest-50 text-forest-800'
                : 'text-ink-700 hover:bg-ivory-100'
            )}
          >
            <ShieldCheck className="h-4 w-4 text-gold-600" />
            Grievance-Harassment Cell
          </Link>
        </nav>

        <div className="mt-6 space-y-2.5 border-t border-ivory-200 pt-5">
          <Button as={Link} to="/admissions" onClick={closeDrawer} variant="primary" className="w-full h-11">
            <span>Admissions Inquiry</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeDrawer}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-forest-800/25 bg-forest-50 px-4 text-sm font-semibold text-forest-900 hover:bg-forest-100"
          >
            <MessageCircle className="h-4 w-4 text-forest-800" />
            WhatsApp Admissions
          </a>
          <a
            href={buildTelHref(settings.office_phone)}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-ivory-300 px-4 text-sm font-medium text-forest-900 hover:bg-ivory-100 tabular-nums"
          >
            <Phone className="h-4 w-4 text-gold-600" />
            Call {settings.office_phone}
          </a>
        </div>
      </Drawer>
    </>
  );
}
