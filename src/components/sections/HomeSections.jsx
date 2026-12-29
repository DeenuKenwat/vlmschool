import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Users,
  Sparkles,
  ShieldCheck,
  Building2,
  GraduationCap,
  CheckCircle2,
  Mail,
  Phone,
  MessageCircle,
  ClipboardList,
  FileCheck2,
  WalletCards,
  BookMarked,
  ShieldAlert,
  Quote,
} from 'lucide-react';
import { Button, SectionHeading } from '@/components/ui/Primitives';
import { EditorialReveal, StaggerGroup, StaggerItem } from '@/components/ui/MotionPrimitives';
import { Link000 } from '@/components/ui/skiper-ui/skiper40';
import SpotlightCard from '@/components/SpotlightCard';
import { SchoolCrest } from '@/components/ui/SchoolCrest';
import { LEARNING_PILLARS, PARENT_UTILITY_LINKS } from '@/data/seedData';
import { THEME } from '@/config/theme';
import {
  buildMailtoUrl,
  buildTelHref,
  buildWhatsAppUrl,
  generateReferenceCode,
  isValidIndianMobile,
  normalizeIndianPhone,
} from '@/lib/formatters';
import { submitInquiry } from '@/services/inquiryService';
import { useToast } from '@/components/ui/ToastContext';

const ICONS = {
  BookOpen,
  HeartHandshake,
  Users,
  Sparkles,
  ShieldCheck,
  Building2,
  GraduationCap,
  ClipboardList,
  FileCheck2,
  WalletCards,
  BookMarked,
  ShieldAlert,
};

export function HeroSection({ settings }) {
  const reduce = useReducedMotion();
  const slide = settings?.hero_slides?.[0] || {
    headline_line1: 'Believing in Success.',
    headline_line2: 'Shaping Tomorrow.',
    subtitle:
      'A safe, happy, and structured co-educational English-medium school community in Raipur, Chhattisgarh — nurturing strong foundations, values, and joyful learning.',
    image_url: '/images/hero-students.jpg',
  };

  const traits = [
    { icon: Building2, label: '3 Campuses\nin Raipur' },
    { icon: Users, label: 'Co-Ed English\nMedium' },
    { icon: GraduationCap, label: 'Nursery to\nClass XII' },
    { icon: ShieldCheck, label: 'UDISE\nVerified' },
  ];

  return (
    <section className="relative flex flex-col lg:block overflow-hidden bg-white">
      {/* Right-bleed hero photograph with smooth left white gradient mask */}
      <div className="pointer-events-none relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[68%] h-[200px] sm:h-[300px] lg:h-full">
        <img
          src={slide.image_url || '/images/hero-students.jpg'}
          alt="Co-educational school students studying together in forest-green blazers"
          className="h-full w-full object-cover object-[72%_25%] lg:object-[78%_30%]"
          fetchPriority="high"
        />
        <div className="hidden lg:block hero-photo-fade absolute inset-0" />
        <div className="lg:hidden absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Left editorial copy column */}
      <div className="container-school relative z-10 py-6 sm:py-12 lg:py-20 xl:py-24">
        <div className="max-w-[540px]">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: THEME.motion.easeOutExpo }}
            className="font-serif text-[38px] font-semibold leading-[1.08] tracking-[-0.02em] text-ink-900 sm:text-[50px] lg:text-[56px]"
          >
            <span className="block">{slide.headline_line1}</span>
            <span className="block text-gold-500">{slide.headline_line2}</span>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.1, ease: THEME.motion.easeOutExpo }}
            className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-ink-600 sm:text-[16px]"
          >
            {slide.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: THEME.motion.easeOutExpo }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Button as={Link} to="/admissions" variant="primary" size="lg">
              <span>Admissions Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button as={Link} to="/campuses" variant="outline" size="lg">
              <span>Explore Campuses</span>
            </Button>
          </motion.div>

          {/* 4 circular line-icon institutional traits (exact mirror of reference) */}
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.32 }}
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5 max-w-[460px]"
          >
            {traits.map((trait) => {
              const Icon = trait.icon;
              return (
                <div key={trait.label} className="flex flex-col items-center text-center sm:items-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-forest-800/20 bg-white text-forest-800 shadow-sm">
                    <Icon className="h-[19px] w-[19px]" strokeWidth={1.6} />
                  </div>
                  <span className="mt-2 whitespace-pre-line text-[11px] font-medium leading-tight text-ink-700">
                    {trait.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function TrustBarSection() {
  const items = [
    { title: 'Sundar Nagar', sub: 'UDISE: 22110422517' },
    { title: 'Sejbahar', sub: 'UDISE: 22110420511' },
    { title: 'Khilora', sub: 'Nursery to Class XII' },
  ];

  return (
    <section className="border-y border-ivory-200 bg-white py-6">
      <div className="container-school">
        <p className="text-center font-serif text-[13px] font-medium text-ink-600">
          Serving Families Across Three Campuses in Raipur, Chhattisgarh
        </p>
        <div className="mx-auto mt-5 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 items-center text-center">
          {items.map((item) => (
            <div key={item.title} className="px-2 py-1">
              <p className="font-serif text-[15px] font-semibold text-forest-900">{item.title}</p>
              <p className="mt-0.5 text-[11.5px] font-medium text-ink-500 tabular-nums">
                {item.sub}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LearningPillarsSection() {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container-school">
        <EditorialReveal>
          <SectionHeading
            eyebrow="OUR FOUNDATION"
            title="Pathways to Success"
            description="Five guiding pillars shaping a safe, joyful, and structured learning experience at V.L.M. Hr. Sec. English School."
          />
        </EditorialReveal>

        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {LEARNING_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.icon] || BookOpen;
            return (
              <StaggerItem key={pillar.id}>
                <SpotlightCard
                  theme="light"
                  spotlightColor="#D4A94E"
                  intensity={0.2}
                  borderGlow={0.5}
                  spotlightSize={220}
                  style={{ '--spotlight-card-surface': '#F7F5F0', '--spotlight-card-border': '#EFECE4' }}
                  className="flex h-full flex-col items-center rounded-2xl border border-ivory-200 bg-ivory-100 px-5 py-7 text-center shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-forest-800 text-gold-300 shadow-sm">
                    <Icon className="h-6 w-6" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-5 font-serif text-[17px] font-semibold text-ink-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[13px] leading-relaxed text-ink-600">
                    {pillar.description}
                  </p>
                  <Link000
                    href={pillar.to}
                    className="mt-5 text-[12.5px] font-semibold text-forest-800 hover:text-gold-700"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="ml-1 h-3.5 w-3.5" />
                  </Link000>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function AboutBentoSection({ settings }) {
  return (
    <section className="py-8 lg:py-12 bg-white">
      <div className="container-school">
        <EditorialReveal>
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left Dark Forest Story Card (exact mirror of reference) */}
            <div className="heritage-crest-pattern flex flex-col justify-between rounded-2xl bg-forest-900 p-7 sm:p-8 text-white shadow-panel lg:col-span-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                  ABOUT US
                </p>
                <h2 className="mt-2.5 font-serif text-[28px] sm:text-[32px] font-semibold leading-[1.15]">
                  More Than a School, It’s a Community.
                </h2>
                <p className="mt-4 text-[14px] leading-relaxed text-white/80">
                  {settings.vlm_meaning} We build a safe, happy, and structured environment where
                  home and school work together so every child grows with respect, confidence, and
                  meaningful friendships.
                </p>
              </div>
              <div className="mt-7">
                <Button as={Link} to="/about" variant="gold" size="md">
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Center Feature Visual Card */}
            <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-forest-800 lg:col-span-5">
              <img
                src="/images/campus-exterior.jpg"
                alt="School campus building and sunlit green lawn"
                className="h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-300">
                    Believing in Success
                  </span>
                  <p className="mt-1 font-serif text-xl font-semibold">
                    Joyful Foundational Learning
                  </p>
                  <p className="text-xs text-white/75">
                    Real campus photographs can be uploaded anytime in Admin CMS.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Stacked Heritage Highlight Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:col-span-3">
              <Link
                to="/facilities"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-forest-800 p-6 text-white heritage-crest-pattern transition-colors hover:bg-forest-700"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-gold-300">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-gold-300 transition-transform group-hover:translate-x-1" />
                </div>
                <div className="mt-6">
                  <h3 className="font-serif text-xl font-semibold">Structured Classrooms</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/75">
                    Calm spaces encouraging curiosity, English communication, and steady focus.
                  </p>
                </div>
              </Link>

              <Link
                to="/gallery"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ivory-100 border border-ivory-300 p-6 text-ink-900 transition-colors hover:border-gold-400"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <ArrowRight className="h-4 w-4 text-forest-800 transition-transform group-hover:translate-x-1" />
                </div>
                <div className="mt-6">
                  <h3 className="font-serif text-xl font-semibold">Vibrant Campus Life</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-600">
                    Events, celebrations, newspaper press highlights, and school albums.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}

export function HighlightsBannerSection() {
  // Strictly factual highlights — ZERO invented statistics!
  const facts = [
    { icon: Building2, value: '3 Campuses', label: 'Raipur, Chhattisgarh' },
    { icon: Users, value: 'Co-Ed', label: 'English Medium' },
    { icon: GraduationCap, value: 'Nursery – XII', label: 'Khilora Confirmed' },
    { icon: CheckCircle2, value: '2 Verified', label: 'UDISE Codes Listed' },
    { icon: HeartHandshake, value: 'Home–School', label: 'Parent Partnership' },
  ];

  return (
    <section className="py-8 bg-white">
      <div className="container-school">
        <EditorialReveal>
          <div className="heritage-crest-pattern rounded-2xl bg-forest-900 px-6 py-8 sm:px-10 text-white shadow-panel">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {facts.map((fact) => {
                const Icon = fact.icon;
                return (
                  <div key={fact.value} className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-forest-800/80 text-gold-300">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif text-[19px] sm:text-[21px] font-semibold leading-tight text-white">
                        {fact.value}
                      </p>
                      <p className="mt-0.5 text-[11.5px] text-white/70">{fact.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}

export function LeadershipSection({ messages = [], onSelect }) {
  return (
    <section className="py-16 lg:py-20 bg-white">
      <div className="container-school">
        <EditorialReveal>
          <SectionHeading
            eyebrow="VOICES & PHILOSOPHY"
            title="Leadership & Vision"
            description="Words from school leadership and our guiding home-school partnership commitment."
          />
        </EditorialReveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {messages.slice(0, 3).map((msg) => (
            <article
              key={msg.id}
              className="flex flex-col rounded-2xl border border-ivory-200 bg-ivory-100 p-7 shadow-card transition-all duration-300 hover:shadow-card-hover"
            >
              <Quote className="h-6 w-6 text-gold-500/80" aria-hidden="true" />
              <p className="mt-4 flex-1 text-[14.5px] leading-relaxed text-ink-700">
                “{msg.short_quote}”
              </p>
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-ivory-300 pt-4">
                <div className="flex items-center gap-3 min-w-0">
                  {msg.photo_url ? (
                    <img
                      src={msg.photo_url}
                      alt={msg.name}
                      className="h-10 w-10 rounded-full object-cover border border-gold-300"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-1 ring-gold-300/60">
                      <SchoolCrest className="h-10 w-10" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink-900">{msg.name}</p>
                    <p className="truncate text-[11.5px] text-ink-500">{msg.designation}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelect?.(msg)}
                  className="shrink-0 text-xs font-semibold text-forest-800 hover:text-gold-700 underline underline-offset-4"
                >
                  Read Full
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ParentUtilitySection() {
  return (
    <section className="py-16 bg-ivory-50 border-y border-ivory-200">
      <div className="container-school">
        <EditorialReveal>
          <SectionHeading
            eyebrow="PARENT UTILITY HUB"
            title="Key Policies & Quick Access"
            description="Find admission rules, examination guidelines, fee rules, staff details, and compliance resources in one place."
          />
        </EditorialReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PARENT_UTILITY_LINKS.map((item) => {
            const Icon = ICONS[item.icon] || ClipboardList;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group flex items-start gap-4 rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm transition-all duration-200 hover:border-gold-400 hover:shadow-card"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-forest-800 transition-colors group-hover:bg-forest-800 group-hover:text-gold-300">
                  <Icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center justify-between font-serif text-[17px] font-semibold text-ink-900">
                    <span>{item.title}</span>
                    <ArrowRight className="h-4 w-4 text-gold-600 transition-transform group-hover:translate-x-1" />
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-ink-600">
                    {item.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AdmissionsCtaBanner({ settings }) {
  return (
    <section className="pt-14 pb-6 bg-white">
      <div className="container-school">
        <EditorialReveal>
          <div className="grid overflow-hidden rounded-2xl bg-forest-900 text-white shadow-panel md:grid-cols-12">
            <div className="heritage-crest-pattern flex flex-col justify-center p-8 sm:p-10 md:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                {settings.session_label || 'ADMISSIONS INQUIRIES OPEN'}
              </p>
              <h2 className="mt-2 font-serif text-[30px] sm:text-[36px] font-semibold leading-[1.12]">
                Give Your Child a Strong Start
              </h2>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/75">
                Inquire online for Sundar Nagar (Main Campus), Sejbahar (Branch 1), or Khilora
                (Branch 2) and connect directly with our admissions desk.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button as={Link} to="/admissions" variant="gold" size="lg">
                  <span>Start Inquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <a
                  href={buildTelHref(settings.office_phone)}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white hover:border-gold-300 hover:text-gold-300"
                >
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">{settings.office_phone}</span>
                </a>
              </div>
            </div>

            <div className="relative min-h-[240px] md:col-span-6">
              <img
                src="/images/admissions-cta.jpg"
                alt="Teacher guiding a student with an open workbook"
                className="h-full w-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/20 to-transparent md:block hidden" />
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}

export function StayConnectedStrip({ settings, campuses }) {
  const { toast } = useToast();
  const [phone, setPhone] = useState('');
  const [selectedCampusId, setSelectedCampusId] = useState(campuses?.[0]?.id || '');
  const [sending, setSending] = useState(false);

  const effectiveCampus =
    campuses?.find((c) => c.id === selectedCampusId) || campuses?.[0];

  const handleCallback = (channel) => {
    if (!isValidIndianMobile(phone)) {
      toast({
        title: 'Enter a valid 10-digit mobile number',
        variant: 'error',
      });
      return;
    }

    const cleanPhone = normalizeIndianPhone(phone);
    const refCode = generateReferenceCode('VLM');
    const branchLabel = effectiveCampus?.short_name || 'Main Campus';
    const message = `Hello V.L.M. Hr. Sec. English School (${branchLabel}),\nPlease arrange an admissions callback on +91 ${cleanPhone}.\nRef No: ${refCode}`;

    if (channel === 'email') {
      window.location.href = buildMailtoUrl(
        effectiveCampus?.email || settings.email,
        `Callback Request (${refCode}) — ${branchLabel} | +91 ${cleanPhone}`,
        message
      );
    } else {
      window.open(
        buildWhatsAppUrl(effectiveCampus?.whatsapp || settings.mobile_primary, message),
        '_blank',
        'noopener,noreferrer'
      );
    }

    setPhone('');
    toast({
      title:
        channel === 'email'
          ? `Opening Email (${branchLabel})`
          : `Opening WhatsApp (${branchLabel})`,
      description: `Reference No: ${refCode}`,
    });

    // Save callback inquiry silently in the background (non-blocking)
    submitInquiry({
      reference_code: refCode,
      parent_name: 'Callback Request',
      student_name: 'Pending Details',
      target_class: 'Nursery',
      campus_id: effectiveCampus?.id || null,
      campus_name: branchLabel,
      phone: cleanPhone,
      message: `Quick callback requested via ${channel} for ${branchLabel}.`,
      source: 'callback_strip',
    }).catch(() => {
      // Non-blocking: WhatsApp / Email already opened directly
    });
  };

  return (
    <section className="py-10 bg-ivory-100 border-t border-ivory-200 mt-10">
      <div className="container-school flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white border border-ivory-300 text-gold-600 shadow-sm">
            <Mail className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-semibold text-ink-900">Stay Connected</h3>
            <p className="mt-0.5 text-sm text-ink-600">
              Choose your branch to send a callback request directly on{' '}
              <strong>WhatsApp</strong> or{' '}
              <a
                href={`mailto:${effectiveCampus?.email || settings.email}`}
                className="font-medium text-forest-800 underline underline-offset-2"
              >
                {effectiveCampus?.email || settings.email}
              </a>
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCallback('whatsapp');
          }}
          className="flex w-full max-w-2xl flex-col gap-2.5 sm:flex-row"
        >
          <select
            value={effectiveCampus?.id || ''}
            onChange={(e) => setSelectedCampusId(e.target.value)}
            aria-label="Select branch for callback"
            className="h-11 rounded-lg border border-ivory-300 bg-white px-3 text-sm text-ink-900 focus:border-forest-800 focus:outline-none"
          >
            {campuses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.short_name}
              </option>
            ))}
          </select>
          <input
            type="tel"
            inputMode="numeric"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            aria-label="Mobile number for admissions callback"
            className="h-11 flex-1 rounded-lg border border-ivory-300 bg-white px-4 text-sm text-ink-900 placeholder:text-ink-500/70 focus:border-forest-800 focus:outline-none focus:ring-2 focus:ring-forest-800/15 tabular-nums"
          />
          <div className="flex gap-2 shrink-0">
            <Button
              type="button"
              variant="primary"
              size="md"
              className="h-11 flex-1 sm:flex-none"
              disabled={sending}
              onClick={() => handleCallback('whatsapp')}
            >
              <MessageCircle className="h-4 w-4 text-gold-300" />
              <span>WhatsApp</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              className="h-11 flex-1 sm:flex-none"
              disabled={sending}
              onClick={() => handleCallback('email')}
            >
              <Mail className="h-4 w-4 text-gold-600" />
              <span>Email</span>
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
