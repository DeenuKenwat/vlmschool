import React, { useEffect, useMemo, useState } from 'react';
import { Search, GraduationCap } from 'lucide-react';
import { PageHero } from '@/components/sections/PageHero';
import { Badge, EmptyState } from '@/components/ui/Primitives';
import { SchoolCrest } from '@/components/ui/SchoolCrest';
import { useSchoolData } from '@/context/SchoolDataContext';
import { getFaculty } from '@/services/facultyService';
import { SEED_FACULTY } from '@/data/seedData';

export function Faculty() {
  const { campuses } = useSchoolData();
  const [staff, setStaff] = useState(SEED_FACULTY);
  const [query, setQuery] = useState('');
  const [campusFilter, setCampusFilter] = useState('all');

  useEffect(() => {
    getFaculty().then((data) => {
      if (data?.length) setStaff(data);
    });
  }, []);

  const campusNameMap = useMemo(() => {
    const map = {};
    campuses.forEach((c) => {
      map[c.id] = c.short_name;
    });
    return map;
  }, [campuses]);

  const filtered = useMemo(() => {
    return staff.filter((member) => {
      const matchesCampus =
        campusFilter === 'all' || member.campus_id === campusFilter || member.campuses?.id === campusFilter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        member.name?.toLowerCase().includes(q) ||
        member.designation?.toLowerCase().includes(q) ||
        member.department?.toLowerCase().includes(q);
      return matchesCampus && matchesQuery;
    });
  }, [staff, query, campusFilter]);

  return (
    <>
      <PageHero
        eyebrow="EDUCATORS & STAFF"
        title="Faculty Directory"
        description="Dedicated educators and branch coordinators across Sundar Nagar, Sejbahar, and Khilora. Update staff profiles anytime inside Admin → Faculty Manager."
        breadcrumb="Faculty"
      />

      <section className="py-12 lg:py-16 bg-white">
        <div className="container-school">
          {/* Search + Branch Filter */}
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name, designation, or department..."
                className="w-full rounded-lg border border-ivory-300 bg-ivory-50 py-2.5 pl-10 pr-4 text-sm text-ink-900 focus:border-forest-800 focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={campusFilter}
              onChange={(e) => setCampusFilter(e.target.value)}
              aria-label="Filter faculty by campus"
              className="rounded-lg border border-ivory-300 bg-ivory-50 px-3.5 py-2.5 text-sm text-ink-900 focus:border-forest-800 focus:outline-none"
            >
              <option value="all">All Campuses</option>
              {campuses.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.short_name}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={GraduationCap}
              title="No matching faculty records"
              description="Try clearing the search filter, or add staff profiles in Admin → Faculty Manager."
            />
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((member) => {
                const branchLabel =
                  member.campuses?.short_name || campusNameMap[member.campus_id] || 'All Campuses';
                return (
                  <article
                    key={member.id}
                    className="flex flex-col items-center rounded-2xl border border-ivory-300 bg-ivory-100 p-6 text-center shadow-card"
                  >
                    {member.photo_url ? (
                      <img
                        src={member.photo_url}
                        alt={member.name}
                        loading="lazy"
                        className="h-20 w-20 rounded-full object-cover border-2 border-gold-300"
                      />
                    ) : (
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white p-1 shadow-sm ring-1 ring-gold-300">
                        <SchoolCrest className="h-16 w-16" />
                      </div>
                    )}
                    <h3 className="mt-4 font-serif text-lg font-semibold text-ink-900">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-gold-700 mt-0.5">
                      {member.designation}
                    </p>
                    {member.department && (
                      <p className="text-xs text-ink-600 mt-1">{member.department}</p>
                    )}
                    {member.qualification && (
                      <p className="text-[11px] text-ink-500 mt-1">{member.qualification}</p>
                    )}
                    <Badge variant="forest" className="mt-3">
                      {branchLabel}
                    </Badge>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
