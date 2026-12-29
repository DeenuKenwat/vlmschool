import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function PageHero({ eyebrow, title, description, breadcrumb }) {
  return (
    <section className="heritage-crest-pattern bg-forest-900 py-12 sm:py-16 text-white">
      <div className="container-school">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-white/65">
            <Link to="/" className="hover:text-gold-300 transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-gold-300 font-medium">{breadcrumb}</span>
          </nav>
        )}
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-2 font-serif text-[32px] sm:text-[42px] font-semibold leading-[1.12] tracking-[-0.015em]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/75">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
