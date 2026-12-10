import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Customers from '@/pages/Customers';
import SalonOwners from '@/pages/SalonOwners';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import ScrollAnimations from '@/components/ScrollAnimations';
import SalonVisitRequest from '@/pages/SalonVisitRequest';
import SalonPromotion from '@/pages/SalonPromotion';

// Scroll to the top whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

// Main application
export default function App() {
  return (
    <BrowserRouter>
      {/* Global scroll animations */}
      <ScrollAnimations />

      {/* Reset scroll position on navigation */}
      <ScrollToTop />

      <div className="flex min-h-screen flex-col overflow-x-clip">
        {/* Navigation */}
        <Navbar />

        {/* Page content */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/salon-owners" element={<SalonOwners />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/salon-visit-request" element={<SalonVisitRequest />} />
            <Route path="/salon-promotion" element={<SalonPromotion />} />

            {/* Fallback route */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}