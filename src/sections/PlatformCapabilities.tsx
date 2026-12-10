import ScrollReveal from '@/components/ScrollReveal';
import ResponsiveImage from '@/components/ResponsiveImage';
import { StaggerContainer, StaggerItem } from '@/components/Stagger';
import { images } from '@/images';

const capabilities = [
  {
    number: '01',
    title: 'Discover Salons',
    text: 'Browse participating salons and find places that match your style, location and routine.',
    image: images.homeCapabilityDiscovery,
  },
  {
    number: '02',
    title: 'Explore Services',
    text: 'Look through the services each salon lists, so you know exactly what is on offer before you visit.',
    image: images.homeCapabilityServices,
  },
  {
    number: '03',
    title: 'Find Appointments',
    text: 'See when salons have availability and find appointment times that fit around your schedule.',
    image: images.homeCapabilityAppointments,
  },
  {
    number: '04',
    title: 'Book Through REZ1',
    text: 'Confirm your visit through the REZ1 online booking platform — no phone calls, no waiting.',
    image: images.homeCapabilityBooking,
  },
];

export default function PlatformCapabilities() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <ScrollReveal className="max-w-2xl">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden />
            Platform capabilities
          </p>
          <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold">
            Everything starts with discovery.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
            Four simple steps take customers from first search to a confirmed
            chair.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-x-16 lg:gap-x-24">
            {capabilities.map((cap) => (
              <StaggerItem key={cap.number}>
                <article className="group h-full border-t border-espresso/15 pt-6 transition-colors duration-300 hover:border-sage">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <span className="font-heading text-[13px] font-bold tracking-[0.18em] text-terracotta">
                      {cap.number}
                    </span>
                    <h3 className="mt-2 text-[19px] font-bold transition-transform duration-300 ease-soft md:text-[21px]">
                      {cap.title}
                    </h3>
                  </div>
                  <div className="rz-frame w-24 shrink-0 overflow-hidden rounded-lg sm:w-28">
                    <ResponsiveImage
                      asset={cap.image}
                      aspect="7 / 5"
                      sizes="(max-width: 640px) 24vw, 112px"
                      className="transition-transform duration-700 ease-soft group-hover:scale-105"
                    />
                  </div>
                </div>
                <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-taupe">
                  {cap.text}
                </p>
                </article>
              </StaggerItem>
            ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
