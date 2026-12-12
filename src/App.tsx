import { useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';

import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollAnimations from '@/components/ScrollAnimations';
import CategorySwitcher from '@/components/CategorySwitcher';

import Home from '@/pages/Home';
import Customers from '@/pages/Customers';
import SalonOwners from '@/pages/SalonOwners';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import SalonVisitRequest from '@/pages/SalonVisitRequest';
import SalonPromotion from '@/pages/SalonPromotion';

import PetsCustomer from '@/pages/PetsCustomer';
import SpaCustomer from '@/pages/SpaCustomer';
import PetsOwners from '@/pages/PetsOwners';
import SpaOwners from '@/pages/SpaOwners';

type Audience = 'customers' | 'owners';
type Category = 'salon' | 'pets' | 'spa';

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

/* =========================================
   GLOBAL CATEGORY SELECTOR
========================================= */

function AudienceCategoryBar() {
  const { pathname } = useLocation();

  const isCustomerPage =
    pathname === '/customers' ||
    pathname.startsWith('/customers/');

  const isOwnerPage =
    pathname === '/salon-owners' ||
    pathname.startsWith('/salon-owners/');

  if (!isCustomerPage && !isOwnerPage) {
    return null;
  }

  const audience: Audience = isCustomerPage
    ? 'customers'
    : 'owners';

  let active: Category = 'salon';

  if (pathname.endsWith('/pets')) {
    active = 'pets';
  } else if (pathname.endsWith('/spa')) {
    active = 'spa';
  }

  return (
    <>
      {/* Space reserved for the fixed navbar */}
      <div
        className="h-16 md:h-[72px]"
        aria-hidden="true"
      />

      {/* Sticky category selector */}
      <div
        className="
          sticky top-16 z-40 w-full
          border-b border-espresso/10
          bg-ivory/95
          py-3 shadow-sm backdrop-blur-md
          md:top-[72px] md:py-4
        "
      >
        <div className="shell">
          <CategorySwitcher
            audience={audience}
            active={active}
          />
        </div>
      </div>
    </>
  );
}

/* =========================================
   MAIN APPLICATION
========================================= */

export default function App() {
  return (
    <BrowserRouter>
      <ScrollAnimations />
      <ScrollToTop />

      <div className="flex min-h-screen flex-col overflow-x-clip">
        {/* Main navigation */}
        <Navbar />

        {/* Global selector for customer and owner pages */}
        <AudienceCategoryBar />

        {/* Page content */}
        <main className="flex-1">
          <Routes>
            {/* General pages */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />

            {/* Customer pages */}
            <Route
              path="/customers"
              element={<Customers />}
            />
            <Route
              path="/customers/pets"
              element={<PetsCustomer />}
            />
            <Route
              path="/customers/spa"
              element={<SpaCustomer />}
            />

            {/* Business owner pages */}
            <Route
              path="/salon-owners"
              element={<SalonOwners />}
            />
            <Route
              path="/salon-owners/pets"
              element={<PetsOwners />}
            />
            <Route
              path="/salon-owners/spa"
              element={<SpaOwners />}
            />

            {/* Other pages */}
            <Route
              path="/salon-visit-request"
              element={<SalonVisitRequest />}
            />
            <Route
              path="/salon-promotion"
              element={<SalonPromotion />}
            />

            {/* Fallback */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}