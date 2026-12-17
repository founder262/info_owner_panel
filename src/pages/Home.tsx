import PageMeta from '@/components/PageMeta';
import SectionHeading from '@/components/SectionHeading';
import Hero from '@/sections/Hero';
import Introduction from '@/sections/Introduction';
import ServiceCategories from '@/sections/ServiceCategories';
import AudienceShowcase from '@/sections/AudienceShowcase';
import PlatformCapabilities from '@/sections/PlatformCapabilities';
import HomeFAQ from '@/sections/HomeFAQ';
import { images } from '@/images';

export default function Home() {
  return (
    <>
      <PageMeta
        title="Rez1 Info | Discover How Rez1 Works"
        description="Discover Rez1, a platform for salon, spa and pet grooming bookings. Explore men's, women's and unisex services, exclusive offers, easy appointments and benefits for customers and salon owners."
        path="/"
      />

      <Hero />

      <Introduction />

      <ServiceCategories />

      <section className="section bg-ivory">
        <div className="shell space-y-16 md:space-y-20">
          <SectionHeading
            eyebrow="Who Rez1 serves"
            title="Benefits for customers and business owners."
            description="REZ1 connects people looking for trusted grooming, beauty, wellness and pet care with businesses ready to showcase their work."
          />

          <AudienceShowcase
            reverse
            eyebrow="Benefits for customers"
            title="Find the right care for every need."
            description="Discover participating salons, spas and pet care businesses. Explore their services, compare what they offer and find the right place for your personal care and wellness needs."
            image={images.homeCustomerPreview}
            ctaTo="/customers"
            ctaLabel="Explore customer benefits"
          />

          <AudienceShowcase
            eyebrow="Benefits for salon & business owners"
            title="Your business deserves to be discovered."
            description="Bring your salon, spa or pet care business into the digital space. Showcase your services, present your facilities, share exclusive offers and help potential customers discover what makes your business special through REZ1."
            image={images.homeOwnerPreview}
            ctaTo="/salon-owners"
            ctaLabel="Explore business owner benefits"
          />
        </div>
      </section>

      <PlatformCapabilities />

      <HomeFAQ />
    </>
  );
}
