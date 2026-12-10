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
        title="Salon Booking & Promotions - REZ1"
        description="Discover salons, explore services, book appointments and promote your salon with REZ1. One platform connecting customers and salon businesses."
        path="/"
      />

      <Hero />

      <Introduction />

      <section className="section bg-ivory pt-0 md:pt-0">
        <div className="shell space-y-16 md:space-y-20">
          <AudienceShowcase
            reverse
            eyebrow="For customers"
            title="Find a place that gets your style."
            description="Explore participating salons, discover their listed services and understand the booking experience through REZ1."
            image={images.homeCustomerPreview}
          />

          <AudienceShowcase
            eyebrow="For salon owners"
            title="Your business deserves to be discovered."
            description="Bring your salon into the digital space and connect with potential customers through REZ1."
            image={images.homeOwnerPreview}
          />
        </div>
      </section>

      <PlatformCapabilities />
    </>
  );
}