import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Image as ImageIcon, Newspaper, Video, Maximize2 } from 'lucide-react';
import { Lightbox, Modal, EmptyState, Badge } from '@/components/ui/Primitives';
import { getYouTubeEmbedUrl, getYouTubeThumbnail, formatDate } from '@/lib/formatters';

const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'events', label: 'Events' },
  { id: 'campus', label: 'Campus' },
  { id: 'newspaper', label: 'Newspaper Press' },
  { id: 'videos', label: 'Videos' },
];

export function GalleryGrid({ items = [], showLoadMore = false, pageSize = 8 }) {
  const [activeTab, setActiveTab] = useState('all');
  const [visibleCount, setVisibleCount] = useState(pageSize);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);

  const filtered = useMemo(() => {
    if (activeTab === 'all') return items;
    return items.filter((item) => item.category === activeTab);
  }, [items, activeTab]);

  const imageItems = useMemo(
    () => filtered.filter((item) => item.media_type !== 'video'),
    [filtered]
  );

  const shown = showLoadMore ? filtered.slice(0, visibleCount) : filtered;

  const handleOpen = (item) => {
    if (item.media_type === 'video') {
      setActiveVideo(item);
    } else {
      const idx = imageItems.findIndex((i) => i.id === item.id);
      setLightboxIdx(idx >= 0 ? idx : 0);
    }
  };

  return (
    <div>
      {/* Filter tabs with shared animated active pill */}
      <div
        className="mb-8 flex flex-wrap items-center justify-center gap-2"
        role="tablist"
        aria-label="Gallery categories"
      >
        {CATEGORIES.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab.id);
                setVisibleCount(pageSize);
              }}
              className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors ${
                isActive ? 'text-white' : 'bg-ivory-100 text-ink-700 hover:bg-ivory-200 border border-ivory-300'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="galleryActiveTab"
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-full bg-forest-800"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No media items in this category yet"
          description="School administrators can upload photographs, newspaper clippings, and YouTube videos inside Admin → Gallery Manager."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((item) => {
            const thumb =
              item.thumbnail_url ||
              (item.media_type === 'video' ? getYouTubeThumbnail(item.media_url) : item.media_url) ||
              '/images/hero-students.jpg';
            const CatIcon =
              item.category === 'newspaper'
                ? Newspaper
                : item.media_type === 'video'
                  ? Video
                  : ImageIcon;

            return (
              <article
                key={item.id}
                onClick={() => handleOpen(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpen(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View ${item.title}`}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-ivory-300 bg-ivory-100 shadow-card transition-all duration-300 hover:shadow-card-hover hover:-translate-y-0.5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest-900">
                  {item.is_placeholder_cover ? (
                    <div
                      className={`flex h-full w-full flex-col items-center justify-center px-5 text-center heritage-crest-pattern ${
                        item.category === 'newspaper'
                          ? 'bg-ivory-200 text-forest-900'
                          : item.category === 'videos'
                            ? 'bg-forest-950 text-white'
                            : 'bg-forest-800 text-white'
                      }`}
                    >
                      <CatIcon
                        className={`h-10 w-10 mb-2 ${
                          item.category === 'newspaper' ? 'text-forest-800' : 'text-gold-300'
                        }`}
                        strokeWidth={1.5}
                      />
                      <span
                        className={`text-[10.5px] font-semibold uppercase tracking-[0.16em] ${
                          item.category === 'newspaper' ? 'text-gold-700' : 'text-gold-300'
                        }`}
                      >
                        {item.category === 'videos' ? 'YouTube Archive' : 'Album Ready for Upload'}
                      </span>
                    </div>
                  ) : (
                    <>
                      <img
                        src={thumb}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/65 via-transparent to-transparent" />
                    </>
                  )}
                  <span className="absolute left-3 top-3">
                    <Badge variant="gold" className="bg-white/95 text-forest-900 border-white/80">
                      <CatIcon className="h-3 w-3" />
                      {item.category}
                    </Badge>
                  </span>
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-forest-900/85 text-gold-300 backdrop-blur-sm transition-transform group-hover:scale-105">
                    {item.media_type === 'video' ? (
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </span>
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-[16px] font-semibold leading-snug text-ink-900">
                    {item.title}
                  </h4>
                  {item.caption && (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-600">
                      {item.caption}
                    </p>
                  )}
                  {item.event_date && (
                    <p className="mt-2 text-[11px] font-medium text-ink-500">
                      {formatDate(item.event_date)}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {showLoadMore && filtered.length > visibleCount && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + pageSize)}
            className="rounded-lg border border-forest-800/30 bg-white px-6 py-2.5 text-sm font-medium text-forest-900 hover:bg-ivory-100"
          >
            Load More ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}

      {/* Photo Lightbox */}
      <Lightbox
        item={lightboxIdx !== null ? imageItems[lightboxIdx] : null}
        items={imageItems}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(dir) => {
          setLightboxIdx((prev) => {
            if (prev === null || imageItems.length === 0) return null;
            return (prev + dir + imageItems.length) % imageItems.length;
          });
        }}
      />

      {/* Lazy YouTube Video Modal */}
      <Modal
        open={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title || 'School Video'}
        maxWidth="max-w-3xl"
      >
        {activeVideo && (() => {
          const embedUrl = getYouTubeEmbedUrl(activeVideo.media_url);
          return embedUrl ? (
            <div>
              <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
                <iframe
                  src={embedUrl}
                  title={activeVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              {activeVideo.caption && (
                <p className="mt-3 text-sm text-ink-600">{activeVideo.caption}</p>
              )}
            </div>
          ) : (
            <div className="rounded-xl bg-ivory-100 p-6 text-center">
              <Video className="mx-auto h-10 w-10 text-forest-700" />
              <h4 className="mt-3 font-serif text-lg text-ink-900">Video Link Pending Upload</h4>
              <p className="mt-1 text-sm text-ink-600">
                Add a YouTube URL in <strong>Admin → Gallery Manager</strong> to enable instant
                lazy-loaded playback here.
              </p>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
