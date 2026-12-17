import HeroChip from '@/components/HeroChip';
import { images } from '@/images';

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] w-full overflow-hidden bg-espresso text-white sm:min-h-[720px] lg:min-h-[760px]">

      {/* Full Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src={images.homeHero.src}
          alt={images.homeHero.alt}
          width={images.homeHero.width}
          height={images.homeHero.height}
          className="h-full w-full object-cover object-center"
          decoding="sync"
          fetchPriority="high"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#241C19]/90 via-[#241C19]/65 to-[#241C19]/30" />

      {/* Bottom Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#241C19]/75 via-transparent to-[#241C19]/20" />

      {/* Hero Content */}
      <div className="shell relative z-10 flex w-full flex-col justify-center py-28 sm:py-32 lg:py-36">

        {/* Heading and Description */}
        <div className="w-full max-w-3xl lg:-translate-y-6">

          {/* Eyebrow */}
          <p className="rz-fade-up eyebrow text-sage">
            <span className="eyebrow-line bg-sage" aria-hidden />
            Rez1 Info &middot; Salon, Spa &amp; Pet Care Platform
          </p>

          {/* Main Heading */}
          <h1
            className="rz-fade-up rz-delay-1 mt-5 max-w-3xl text-[clamp(2.15rem,8vw,5rem)] font-bold tracking-tight text-white sm:mt-6 sm:text-[clamp(2.7rem,6vw,4rem)] lg:text-[clamp(3.5rem,6vw,5rem)]"
            style={{ lineHeight: 1.08 }}
          >
            Good care starts with the right place.
          </h1>

          {/* Description */}
          <p className="rz-fade-up rz-delay-2 mt-5 max-w-xl text-[14px] leading-relaxed text-white/85 sm:mt-6 sm:text-base md:text-lg">
            Discover Rez1 — your guide to how the REZ1 platform connects
            customers and business owners across men&apos;s, women&apos;s and
            unisex salons, spa &amp; wellness, and pet grooming services.
          </p>

        </div>

        {/* Information Cards */}
        <div className="rz-fade-up rz-delay-3 mt-10 w-full sm:mt-12 lg:mt-14">

          <div className="grid w-full grid-cols-1 gap-2.5 sm:gap-3 md:grid-cols-3 md:gap-3 lg:gap-4">

            {/* Find Services */}
            <div className="w-full min-w-0">
              <HeroChip
                icon="search"
                label="Service discovery"
                value="Find services near you"
                delay="0.6s"
                className="min-h-[76px] w-full px-4 py-4 sm:min-h-[68px]"
              />
            </div>

            {/* Business Categories */}
            <div className="w-full min-w-0">
              <HeroChip
                icon="scissors"
                label="Business categories"
                value="Men · Women · Unisex · Spa · Pet Care"
                delay="1s"
                className="min-h-[76px] w-full px-4 py-4 sm:min-h-[68px]"
              />
            </div>

            {/* Slot Booking */}
            <div className="w-full min-w-0">
              <HeroChip
                icon="calendar"
                label="Slot booking"
                value="Available 24/7"
                delay="1.4s"
                className="min-h-[76px] w-full px-4 py-4 sm:min-h-[68px]"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
