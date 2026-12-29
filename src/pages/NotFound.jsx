import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Primitives';
import { SchoolCrest } from '@/components/ui/SchoolCrest';

export function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 py-20 text-center">
      <SchoolCrest className="h-20 w-20 mb-4" />
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">404</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-ink-900">Page Not Found</h1>
      <p className="mt-3 max-w-md text-sm text-ink-600">
        The page you requested could not be found. Return to the V.L.M. School homepage or explore
        our campuses and admissions inquiry desk.
      </p>
      <div className="mt-6 flex gap-3">
        <Button as={Link} to="/" variant="primary">
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Button>
        <Button as={Link} to="/admissions" variant="outline">
          Admissions Inquiry
        </Button>
      </div>
    </section>
  );
}
