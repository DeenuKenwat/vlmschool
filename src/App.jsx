import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ToastProvider } from '@/components/ui/ToastContext';
import { SchoolDataProvider } from '@/context/SchoolDataContext';
import { AuthProvider } from '@/admin/AuthContext';
import { PublicLayout } from '@/components/layout/PublicLayout';

import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Campuses } from '@/pages/Campuses';
import { Academics } from '@/pages/Academics';
import { Facilities } from '@/pages/Facilities';
import { Gallery } from '@/pages/Gallery';
import { Faculty } from '@/pages/Faculty';
import { GrievanceCell } from '@/pages/GrievanceCell';
import { Admissions } from '@/pages/Admissions';
import { Contact } from '@/pages/Contact';
import { NotFound } from '@/pages/NotFound';

import { AdminLogin } from '@/admin/AdminLogin';
import { AdminLayout } from '@/admin/AdminLayout';
import { Dashboard } from '@/admin/Dashboard';
import { InquiriesManager } from '@/admin/InquiriesManager';
import { GrievancesManager } from '@/admin/GrievancesManager';
import { NoticesManager } from '@/admin/NoticesManager';
import { CampusesManager } from '@/admin/CampusesManager';
import { GalleryManager } from '@/admin/GalleryManager';
import { FacultyManager } from '@/admin/FacultyManager';
import { DocumentsManager } from '@/admin/DocumentsManager';
import { LeadershipManager } from '@/admin/LeadershipManager';
import { SiteSettingsManager } from '@/admin/SiteSettingsManager';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <SchoolDataProvider>
          <AuthProvider>
            <BrowserRouter>
              <Routes>
                {/* Public Website */}
                <Route element={<PublicLayout />}>
                  <Route index element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/campuses" element={<Campuses />} />
                  <Route path="/academics" element={<Academics />} />
                  <Route path="/facilities" element={<Facilities />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/faculty" element={<Faculty />} />
                  <Route path="/grievance-cell" element={<GrievanceCell />} />
                  <Route path="/admissions" element={<Admissions />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="*" element={<NotFound />} />
                </Route>

                {/* Protected Admin CMS */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="inquiries" element={<InquiriesManager />} />
                  <Route path="grievances" element={<GrievancesManager />} />
                  <Route path="notices" element={<NoticesManager />} />
                  <Route path="campuses" element={<CampusesManager />} />
                  <Route path="gallery" element={<GalleryManager />} />
                  <Route path="faculty" element={<FacultyManager />} />
                  <Route path="documents" element={<DocumentsManager />} />
                  <Route path="leadership" element={<LeadershipManager />} />
                  <Route path="settings" element={<SiteSettingsManager />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </SchoolDataProvider>
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
