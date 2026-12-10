import HeroChip from '@/components/HeroChip';
import { images } from '@/images';

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-[680px] w-full overflow-hidden bg-espresso text-white sm:min-h-[720px] lg:min-h-[760px]">

      {/* Full Background Image */}
      <div className="absolute inset-0 -z-20">
        <img
          src={images.homeHero.src}
          alt="Modern salon interior"
          className="h-full w-full object-cover object-center"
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
            The online salon booking platform
          </p>

          {/* Main Heading */}
          <h1
            className="rz-fade-up rz-delay-1 mt-5 max-w-3xl text-[clamp(2.15rem,8vw,5rem)] font-bold tracking-tight text-white sm:mt-6 sm:text-[clamp(2.7rem,6vw,4rem)] lg:text-[clamp(3.5rem,6vw,5rem)]"
            style={{ lineHeight: 1.08 }}
          >
            Good style starts with the right place.
          </h1>

          {/* Description */}
          <p className="rz-fade-up rz-delay-2 mt-5 max-w-xl text-[14px] leading-relaxed text-white/85 sm:mt-6 sm:text-base md:text-lg">
            Discover salons, explore their services and find appointments
            that fit your schedule with REZ1.
          </p>

        </div>

        {/* Information Cards */}
        <div className="rz-fade-up rz-delay-3 mt-10 w-full sm:mt-12 lg:mt-14">

          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {/* Salon Discovery */}
            <div className="min-w-0">
              <HeroChip
                icon="search"
                label="Salon discovery"
                value="Find salons near you"
                delay="0.6s"
              />
            </div>

            {/* Listed Services */}
            <div className="min-w-0">
              <HeroChip
                icon="scissors"
                label="Listed services"
                value="Cuts · Colour · Styling"
                delay="1s"
              />
            </div>

            {/* Appointment Availability */}
            <div className="min-w-0 sm:col-span-2 lg:col-span-1">
              <HeroChip
                icon="calendar"
                label="Appointment availability"
                value="Tue 10:00 · Wed 09:00"
                delay="1.4s"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}