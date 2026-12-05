/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AccommodationPage } from './pages/AccommodationPage';
import { RoomDetailPage } from './pages/RoomDetailPage';
import { DiningPage } from './pages/DiningPage';
import { DiningDetailPage } from './pages/DiningDetailPage';
import { WellnessPage } from './pages/WellnessPage';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { WeddingsPage } from './pages/WeddingsPage';
import { MeetingsPage } from './pages/MeetingsPage';
import { OffersPage } from './pages/OffersPage';
import { EventsNewsPage } from './pages/EventsNewsPage';
import { TravelGuidePage } from './pages/TravelGuidePage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/accommodation" element={<AccommodationPage />} />
            <Route path="/accommodation/:slug" element={<RoomDetailPage />} />
            <Route path="/dining" element={<DiningPage />} />
            <Route path="/dining/:slug" element={<DiningDetailPage />} />
            <Route path="/wellness" element={<WellnessPage />} />
            <Route path="/amenities" element={<AmenitiesPage />} />
            <Route path="/weddings-celebrations" element={<WeddingsPage />} />
            <Route path="/meetings-events" element={<MeetingsPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/events" element={<EventsNewsPage />} />
            <Route path="/news" element={<EventsNewsPage />} />
            <Route path="/experiences" element={<EventsNewsPage />} />
            <Route path="/experiences-at-the-centrum" element={<EventsNewsPage />} />
            <Route path="/travel-guide" element={<TravelGuidePage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
            <Route path="/terms-and-conditions" element={<PolicyPage type="terms" />} />
            <Route path="/refund-policy" element={<PolicyPage type="refund" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
