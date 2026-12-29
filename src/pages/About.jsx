import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Compass, Sparkles, ShieldCheck } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { LeadershipModal } from '@/components/sections/LeadershipModal';
import { Button, SectionHeading, Badge } from '@/components/ui/Primitives';
import { useSchoolData } from '@/context/SchoolDataContext';
import { getLeadershipMessages } from '@/services/leadershipService';
import { SEED_LEADERSHIP } from '@/data/seedData';
import { SchoolCrest } from '@/components/ui/SchoolCrest';

export function About() {
  const { settings } = useSchoolData();
  const [messages, setMessages] = useState(SEED_LEADERSHIP);
  const [activeMsg, setActiveMsg] = useState(null);

  useEffect(() => {
    getLeadershipMessages().then((data) => {
      if (data?.length) setMessages(data);
    });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="ABOUT OUR SCHOOL"
        title="History, Vision & Leadership"
        description={`Inspired by ${settings.vlm_full_form} — ${settings.tagline}. A safe, happy, and structured co-educational English-medium community in Raipur.`}
        breadcrumb="About"
      />

      {/* Heritage & Meaning */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="container-school grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7">
            <Badge variant="gold">Vaibhav Laxmi Mata (V.L.M.)</Badge>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-semibold text-ink-900">
              Building Strong Foundations with Warmth &amp; Structure
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-700">
              V.L.M. Hr. Sec. English School carries the name of{' '}
              <strong>Vaibhav Laxmi Mata</strong>, revered as a symbol of wealth, love, material and
              spiritual prosperity, fortune, and beauty. Our focus is simple and sincere: creating a
              safe, happy, and well-structured learning community where students form meaningful
              friendships and build steady academic habits.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-700">
              Through a strong home-school partnership with parents, every child is treated with
              respect. We encourage self-esteem, imagination, clear English communication, and
              cooperative teamwork from the earliest years onwards.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-ivory-100 border border-ivory-200 p-4 text-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                  Board Affiliation
                </p>
                <p className="mt-1 font-medium text-ink-900">{settings.board_affiliation}</p>
              </div>
              <div className="rounded-xl bg-ivory-100 border border-ivory-200 p-4 text-sm">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-500">
                  Established Year
                </p>
                <p className="mt-1 font-medium text-ink-900">{settings.established_year}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-ivory-300 bg-forest-900 p-6 text-white heritage-crest-pattern shadow-panel">
              <div className="flex items-center gap-4">
                <SchoolCrest className="h-16 w-16" variant="light" />
                <div>
                  <h3 className="font-serif text-2xl font-semibold">V.L.M. Ethos</h3>
                  <p className="text-xs uppercase tracking-[0.16em] text-gold-300">
                    Believing in Success
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-4 text-sm text-white/85">
                <li className="flex items-start gap-3">
                  <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                  <span>Respectful, welcoming classrooms where parents and teachers collaborate.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Compass className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                  <span>Clear academic structure guiding learners from Nursery upwards.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                  <span>Encouraging imagination, communication skills, and joyful curiosity.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                  <span>Active Grievance-Harassment Redressal Cell across all branches.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="py-14 bg-ivory-50 border-t border-ivory-200">
        <div className="container-school">
          <SectionHeading
            eyebrow="LEADERSHIP"
            title="Principal's Desk & Management"
            description="Profiles, portraits, and full messages are editable directly from Admin → Leadership Messages."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {messages.map((msg) => (
              <article
                key={msg.id}
                className="flex flex-col rounded-2xl border border-ivory-300 bg-white p-6 shadow-card"
              >
                <div className="flex items-center gap-3.5">
                  {msg.photo_url ? (
                    <img
                      src={msg.photo_url}
                      alt={msg.name}
                      className="h-14 w-14 rounded-full object-cover border border-gold-300"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-1 ring-gold-300">
                      <SchoolCrest className="h-12 w-12" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink-900">{msg.name}</h3>
                    <p className="text-xs font-medium text-gold-700">{msg.designation}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-700">
                  “{msg.short_quote}”
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveMsg(msg)}
                  className="mt-5 w-full"
                >
                  Read Full Message
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button as={Link} to="/campuses" variant="primary">
              Explore Our 3 Campuses
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <LeadershipModal message={activeMsg} onClose={() => setActiveMsg(null)} />
    </>
  );
}
