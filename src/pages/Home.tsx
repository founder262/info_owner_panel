import PageMeta from '@/components/PageMeta';
import Hero from '@/sections/Hero';
import Introduction from '@/sections/Introduction';
import AudienceShowcase from '@/sections/AudienceShowcase';
import PlatformCapabilities from '@/sections/PlatformCapabilities';
import { images } from '@/images';

export default function Home() {
  return (
    <>
      <PageMeta
        title="Personal Care Booking & Discovery - REZ1"
        description="Discover salons, spas and pet care businesses with REZ1. Explore services, find suitable providers and discover convenient booking options on one platform."
        path="/"
      />

      <Hero />

      <Introduction />

      <section className="section bg-ivory pt-0 md:pt-0">
        <div className="shell space-y-16 md:space-y-20">
          <AudienceShowcase
            reverse
            eyebrow="For customers"
            title="Find the right care for every need."
            description="Discover participating salons, spas and pet care businesses. Explore their services, compare what they offer and find the right place for your personal care and wellness needs."
            image={images.homeCustomerPreview}
          />

          <AudienceShowcase
            eyebrow="For business owners"
            title="Your business deserves to be discovered."
            description="Bring your salon, spa or pet care business into the digital space. Showcase your services, present your facilities and help potential customers discover what makes your business special through REZ1."
            image={images.homeOwnerPreview}
          />
        </div>
      </section>

      <PlatformCapabilities />
    </>
  );
}