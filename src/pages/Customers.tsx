import {
  Search,
  Store,
  ListChecks,
  CalendarDays,
} from 'lucide-react';

import PageMeta from '@/components/PageMeta';
import SectionHeading from '@/components/SectionHeading';
import ScrollReveal from '@/components/ScrollReveal';
import ImageReveal from '@/components/ImageReveal';
import { StaggerContainer, StaggerItem } from '@/components/Stagger';
import { images } from '@/images';

const steps = [
  {
    icon: Search,
    title: 'Discover participating salons',
    text: 'Start by browsing salons that are part of the REZ1 platform, each with its own profile and details.',
  },
  {
    icon: Store,
    title: 'Explore individual salon profiles',
    text: 'Open a salon to see its information — the details that help you decide if the place fits you.',
  },
  {
    icon: ListChecks,
    title: 'View services listed by salons',
    text: 'Each salon lists its own services, so you can see exactly what is offered before you choose.',
  },
  {
    icon: CalendarDays,
    title: 'Understand appointment availability',
    text: 'See when a salon has open appointment times and find one that fits your week.',
  },
];

export default function Customers() {
  return (
    <>
      <PageMeta
        title="Rez1 for Customers | Explore Services and Benefits"
        description="Discover participating men's, women's and unisex salons, explore salon profiles, view listed services and find appointments that fit your schedule with REZ1."
        path="/customers"
      />

      {/* =========================================
          CUSTOMER HERO
      ========================================= */}

      <section className="rz-frame relative overflow-hidden bg-ivory text-ink">
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-sage/15 blur-[110px]"
          aria-hidden
        />

        <div className="shell relative grid gap-10 pb-section pt-16 md:gap-12 md:pt-24 lg:grid-cols-[1fr_0.9fr] lg:items-center">

          {/* Hero Content */}
          <div className="max-w-xl">
            <p className="eyebrow rz-fade-up text-terracotta">
              <span
                className="eyebrow-line bg-terracotta"
                aria-hidden
              />
              For customers
            </p>

            <h1
              className="rz-fade-up rz-delay-1 mt-5 text-[clamp(1.75rem,4vw,2.875rem)] font-bold text-ink"
              style={{ lineHeight: 1.18 }}
            >
              Find a place that gets your style.
            </h1>

            <p className="rz-fade-up rz-delay-2 mt-5 max-w-md text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
              REZ1 makes it simple to discover salons, understand what each one
              offers and find appointments that work for you.
            </p>
          </div>

          {/* Hero Image */}
          <div className="w-full min-w-0">
            <ImageReveal
              asset={images.customersHero}
              aspect="4 / 3"
              eager
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </div>

        </div>
      </section>

      {/* =========================================
          SALON PROFILES
      ========================================= */}

      <section className="section bg-ivory">
        <div className="shell grid min-w-0 items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-20">

          {/* Salon Profile Content */}
          <ScrollReveal
            delay={120}
            className="order-1 min-w-0 lg:order-2"
          >
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden />
              Salon profiles
            </p>

            <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold text-ink">
              Every salon tells its own story.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              No two salons are the same. On REZ1, each participating salon has
              a profile that presents its information and services — so you can
              compare places properly and choose the one that feels right.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              The services you see are listed by the salons themselves, which
              means what you read reflects what they actually offer.
            </p>
          </ScrollReveal>

          {/* Salon Image */}
          <ScrollReveal
            className="order-2 w-full min-w-0 lg:order-1"
          >
            <div className="mx-auto w-full max-w-[620px]">
              <ImageReveal
                asset={images.customersProfilesMain}
                aspect="4 / 3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* =========================================
          WHAT YOU CAN DO
      ========================================= */}

      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="What you can do"
            title="Everything you need to find your salon."
            description="REZ1 keeps the discovery process clear from start to finish."
          />

          <StaggerContainer className="mt-12 grid gap-10 sm:grid-cols-2 md:mt-16 lg:gap-x-16">
            {steps.map(({ icon: Icon, title, text }) => (
              <StaggerItem key={title}>
                <article className="flex h-full gap-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-espresso shadow-sm ring-1 ring-espresso/10">
                    <Icon size={18} aria-hidden />
                  </span>

                  <div>
                    <h3 className="text-[17px] font-bold md:text-[18px]">
                      {title}
                    </h3>

                    <p className="mt-2 text-[14.5px] leading-relaxed text-taupe">
                      {text}
                    </p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =========================================
          CUSTOMER BOOKING JOURNEY VIDEO
      ========================================= */}

      <section className="section bg-ivory">
        <div className="shell grid min-w-0 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Customer Journey Description */}
          <ScrollReveal>
            <p className="eyebrow text-sage">
              <span className="eyebrow-line" aria-hidden />
              Your salon journey
            </p>

            <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold leading-tight text-ink">
              From finding your salon to enjoying your next visit.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              Discover participating salons on REZ1, explore their profiles
              and services, and find a salon that matches your preferences.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              Check available appointment times, choose a slot that suits
              your schedule and confirm your booking through the REZ1 platform.
            </p>
          </ScrollReveal>

          {/* Customer Explainer Video */}
          <ScrollReveal delay={120} className="min-w-0">
            <div className="w-full overflow-hidden rounded-[26px] bg-espresso shadow-sm">
              <video
                className="block aspect-video w-full object-cover"
                src="/videos/customers/customer-explainer.mp4"
                poster="/images/videos/customers/customer-thumbnail.webp"
                autoPlay
                muted
                loop
                playsInline
                controls={false}
                disablePictureInPicture
                disableRemotePlayback
                preload="auto"
                aria-label="Discovering and booking salons through REZ1"
              >
                Your browser does not support video playback.
              </video>
            </div>

            <h3 className="mt-4 text-xl font-bold text-ink">
              Your next salon visit starts here.
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-taupe">
              Discover salons, explore services and find an appointment
              that works for you with REZ1.
            </p>
          </ScrollReveal>

        </div>
      </section>
    </>
  );
}