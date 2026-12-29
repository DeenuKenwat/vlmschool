import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useSchoolData } from '@/context/SchoolDataContext';
import { getLeadershipMessages } from '@/services/leadershipService';
import { getGalleryItems } from '@/services/galleryService';
import {
  HeroSection,
  TrustBarSection,
  LearningPillarsSection,
  AboutBentoSection,
  HighlightsBannerSection,
  LeadershipSection,
  ParentUtilitySection,
  AdmissionsCtaBanner,
  StayConnectedStrip,
} from '@/components/sections/HomeSections';
import { CampusCards } from '@/components/sections/CampusCards';
import { LeadershipModal } from '@/components/sections/LeadershipModal';
import { GalleryGrid } from '@/components/sections/GalleryGrid';
import { InquiryForm } from '@/components/sections/InquiryForm';
import { SectionHeading, Button } from '@/components/ui/Primitives';
import { EditorialReveal } from '@/components/ui/MotionPrimitives';
import { SEED_GALLERY, SEED_LEADERSHIP } from '@/data/seedData';

export function Home() {
  const { settings, campuses } = useSchoolData();
  const [leadership, setLeadership] = useState(SEED_LEADERSHIP);
  const [gallery, setGallery] = useState(SEED_GALLERY);
  const [activeMessage, setActiveMessage] = useState(null);

  useEffect(() => {
    let active = true;
    Promise.all([getLeadershipMessages(), getGalleryItems()]).then(([l, g]) => {
      if (!active) return;
      if (l?.length) setLeadership(l);
      if (g?.length) setGallery(g);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <HeroSection settings={settings} />
      <TrustBarSection />
      <LearningPillarsSection />
      <AboutBentoSection settings={settings} />
      <HighlightsBannerSection />

      {/* 3 Interactive Campus Cards */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container-school">
          <EditorialReveal>
            <SectionHeading
              eyebrow="OUR CAMPUSES"
              title="Three Branches Across Raipur"
              description="Visit our Main Campus in Sundar Nagar or our branches in Sejbahar and Khilora. Call, message on WhatsApp, or open directions directly."
            />
          </EditorialReveal>
          <div className="mt-10">
            <CampusCards campuses={campuses} compact />
          </div>
        </div>
      </section>

      <LeadershipSection messages={leadership} onSelect={setActiveMessage} />
      <ParentUtilitySection />

      {/* Spotlight / Media Gallery */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="container-school">
          <EditorialReveal>
            <SectionHeading
              eyebrow="SPOTLIGHT & MEDIA"
              title="Campus Gallery & Press"
              description="Browse events, campus previews, newspaper press cuttings, and video albums."
            />
          </EditorialReveal>
          <div className="mt-8">
            <GalleryGrid items={gallery.slice(0, 8)} />
          </div>
          <div className="mt-8 text-center">
            <Button as={Link} to="/gallery" variant="outline">
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <AdmissionsCtaBanner settings={settings} />

      {/* Inline Dual-Action Admissions Inquiry Section */}
      <section id="admissions-inquiry" className="py-14 bg-white">
        <div className="container-school max-w-4xl">
          <InquiryForm source="home_section" compact />
        </div>
      </section>

      <StayConnectedStrip settings={settings} campuses={campuses} />

      <LeadershipModal message={activeMessage} onClose={() => setActiveMessage(null)} />
    </>
  );
}
