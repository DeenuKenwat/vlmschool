import React from 'react';
import { Link } from 'react-router-dom';
import { School, Smile, Library, Trophy, ShieldCheck, Bus, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { Button, Badge } from '@/components/ui/Primitives';
import { SEED_FACILITIES } from '@/data/seedData';
import SpotlightCard from '@/components/SpotlightCard';

const ICON_MAP = { School, Smile, Library, Trophy, ShieldCheck, Bus };

export function Facilities() {
  return (
    <>
      <PageHero
        eyebrow="LEARNING ENVIRONMENT"
        title="Campus Facilities & Student Support"
        description="Safe, happy, and structured spaces designed to nurture foundational learning, creativity, teamwork, and wellbeing."
        breadcrumb="Facilities"
      />

      <section className="py-14 bg-white">
        <div className="container-school">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SEED_FACILITIES.map((fac) => {
              const Icon = ICON_MAP[fac.icon] || School;
              return (
                <SpotlightCard
                  key={fac.id}
                  theme="light"
                  spotlightColor="#D4A94E"
                  intensity={0.2}
                  borderGlow={0.5}
                  style={{ '--spotlight-card-surface': '#F7F5F0', '--spotlight-card-border': '#E6E1D6' }}
                  className="rounded-2xl border border-ivory-300 bg-ivory-100 p-7 shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-800 text-gold-300">
                      <Icon className="h-6 w-6" strokeWidth={1.6} />
                    </div>
                    <Badge variant="gold">{fac.category}</Badge>
                  </div>
                  <h2 className="mt-5 font-serif text-xl font-semibold text-ink-900">
                    {fac.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-600">{fac.description}</p>
                </SpotlightCard>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl border border-ivory-300 bg-ivory-50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-ink-900">
                Experience a Campus in Person
              </h3>
              <p className="mt-1 text-sm text-ink-600">
                Specific facility availability (labs, library, transport routes) can be confirmed
                during your visit to Sundar Nagar, Sejbahar, or Khilora.
              </p>
            </div>
            <Button as={Link} to="/admissions" variant="primary" size="lg" className="shrink-0">
              <span>Book a Visit Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
