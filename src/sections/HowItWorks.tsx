import VideoPlayer from '@/components/VideoPlayer';
import ScrollReveal from '@/components/ScrollReveal';

export default function HowItWorks() {
  return (
    <section className="section bg-ivory">
      <div className="shell">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center">
            <span className="eyebrow-line" aria-hidden />
            How it works
          </p>
          <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold">
            Two journeys, one platform.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
            See how REZ1 works for customers and for salon owners.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-2 lg:gap-14">
          <ScrollReveal>
            <VideoPlayer
              src="/videos/customers/customer-explainer.mp4"
              poster="/images/videos/customers/customer-thumbnail.webp"
              title="Your next salon visit starts here."
              description="Discover how customers explore salons, view listed services and use the REZ1 booking platform."
            />
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <VideoPlayer
              src="/videos/salon-owners/salon-owner-explainer.mp4"
              poster="/images/videos/salon-owners/owner-thumbnail.webp"
              title="Bring your salon into REZ1."
              description="Understand how salon owners establish their digital presence and connect with customers through REZ1."
            />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
