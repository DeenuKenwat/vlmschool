import React, { useEffect, useState } from 'react';
import { PageHero } from '@/components/sections/PageHero';
import { GalleryGrid } from '@/components/sections/GalleryGrid';
import { getGalleryItems } from '@/services/galleryService';
import { SEED_GALLERY } from '@/data/seedData';

export function Gallery() {
  const [items, setItems] = useState(SEED_GALLERY);

  useEffect(() => {
    getGalleryItems().then((data) => {
      if (data?.length) setItems(data);
    });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="MEDIA ARCHIVE"
        title="Picture, Press & Video Gallery"
        description="Explore school events, campus albums, newspaper press cuttings, and YouTube videos across our Raipur branches."
        breadcrumb="Gallery"
      />
      <section className="py-12 lg:py-16 bg-white">
        <div className="container-school">
          <GalleryGrid items={items} showLoadMore pageSize={8} />
        </div>
      </section>
    </>
  );
}
