import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { getCampuses } from '@/services/campusService';
import { getSiteSettings } from '@/services/settingsService';
import { getNotices } from '@/services/noticeService';
import { SEED_CAMPUSES, SEED_NOTICES, SEED_SETTINGS } from '@/data/seedData';

const SchoolDataContext = createContext(null);

export function SchoolDataProvider({ children }) {
  const [settings, setSettings] = useState(SEED_SETTINGS);
  const [campuses, setCampuses] = useState(SEED_CAMPUSES);
  const [tickerNotices, setTickerNotices] = useState(
    SEED_NOTICES.filter((n) => n.show_in_ticker)
  );
  const [loaded, setLoaded] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [s, c, n] = await Promise.all([
        getSiteSettings(),
        getCampuses(),
        getNotices({ tickerOnly: true }),
      ]);
      if (s) setSettings(s);
      if (c?.length) setCampuses(c);
      if (n) setTickerNotices(n);
    } catch (err) {
      console.warn('SchoolDataProvider refresh failed:', err);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <SchoolDataContext.Provider value={{ settings, campuses, tickerNotices, loaded, refresh }}>
      {children}
    </SchoolDataContext.Provider>
  );
}

export function useSchoolData() {
  const ctx = useContext(SchoolDataContext);
  if (!ctx) throw new Error('useSchoolData must be used inside SchoolDataProvider');
  return ctx;
}
