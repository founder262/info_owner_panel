import {
Store,
Info,
ListChecks,
Users,
} from 'lucide-react';

import PageMeta from '@/components/PageMeta';
import SectionHeading from '@/components/SectionHeading';
import ScrollReveal from '@/components/ScrollReveal';
import Button from '@/components/Button';
import ImageReveal from '@/components/ImageReveal';
import { StaggerContainer, StaggerItem } from '@/components/Stagger';
import { images } from '@/images';
import PresentationViewer from '@/components/PresentationViewer';

const benefits = [
{
icon: Store,
title: 'Establish a digital presence',
text: 'Give your salon its own space on the REZ1 platform — a profile customers can find and explore.',
},
{
icon: Info,
title: 'Showcase salon information',
text: 'Present the details customers look for: who you are, what your space is like and what makes it worth a visit.',
},
{
icon: ListChecks,
title: 'Display your listed services',
text: 'List the services your salon offers so customers know exactly what they can come in for.',
},
{
icon: Users,
title: 'Connect with potential customers',
text: 'Be discoverable by people actively searching for a salon — and turn their interest into appointments.',
},
];

export default function SalonOwners() {
return (
<>
<PageMeta
  title="Rez1 for Business Owners | Discover Business Benefits"
  description="Bring your salon into the digital space with REZ1. Showcase your salon information, display listed services, promote your salon and share exclusive offers with customers."
  path="/salon-owners"
/>
  {/* =========================================
      SALON OWNER HERO
  ========================================= */}

  <section className="rz-frame relative overflow-hidden bg-ivory">
    <div className="shell grid gap-12 pb-section pt-16 md:pt-24 lg:grid-cols-[1fr_1fr] lg:items-center">

      {/* Hero Content */}
      <div className="max-w-xl lg:order-2">
        <p className="eyebrow text-terracotta rz-fade-up">
          <span
            className="eyebrow-line bg-terracotta"
            aria-hidden
          />
          For salon owners
        </p>

        <h1
          className="rz-fade-up rz-delay-1 mt-5 text-[clamp(1.75rem,4vw,2.875rem)] font-bold"
          style={{ lineHeight: 1.18 }}
        >
          Your business deserves to be discovered.
        </h1>

        <p className="rz-fade-up rz-delay-2 mt-5 text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
          REZ1 brings your salon into the digital space — presenting your
          salon, your services and your availability to customers looking
          for their next appointment.
        </p>

        <div className="mt-8">
          <Button to="/salon-visit-request">
            List Your Salon on REZ1
          </Button>
        </div>

        <div className="mt-4">
  <PresentationViewer
    title="Salon Business Guide"
    pdfUrl="/presentations/salon-guide.pdf"
  />
</div>
      </div>

      {/* Hero Image */}
      <ImageReveal
        asset={images.ownersHero}
        aspect="4 / 3"
        eager
        sizes="(max-width: 1024px) 100vw, 50vw"
      />

    </div>
  </section>

  {/* =========================================
      WHY REZ1
  ========================================= */}

  <section className="section bg-white">
    <div className="shell">
      <SectionHeading
        eyebrow="Why REZ1"
        title="A digital presence that works while you work."
        description="Your craft is in the chair. REZ1 takes care of how customers find you."
      />

      <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 md:mt-16 lg:grid-cols-4 lg:gap-8">
        {benefits.map(({ icon: Icon, title, text }) => (
          <StaggerItem key={title}>
            <article className="group h-full rounded-2xl bg-ivory p-6 transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(36,28,25,0.1)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-sage transition-colors duration-300 group-hover:bg-sage group-hover:text-espresso">
                <Icon size={18} aria-hidden />
              </span>

              <h3 className="mt-5 text-[16.5px] font-bold leading-snug">
                {title}
              </h3>

              <p className="mt-2.5 text-[14px] leading-relaxed text-taupe">
                {text}
              </p>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  </section>

  {/* =========================================
      BUSINESS PRESENCE
  ========================================= */}

  <section className="section bg-ivory">
    <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

      <ScrollReveal>
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden />
          Business presence
        </p>

        <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold">
          Your space, presented properly.
        </h2>

        <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
          A salon is more than a list of services — it is a place with its
          own atmosphere and standard of care. REZ1 gives you the space to
          show that: your information, presented clearly, so customers can
          decide that your salon is the right one.
        </p>

        <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
          And because your presence lives on the REZ1 platform, it is seen
          by people at the exact moment they are looking for a salon.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <ImageReveal
          asset={images.ownersPresence}
          aspect="4 / 3"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </ScrollReveal>

    </div>
  </section>

  {/* =========================================
      YOUR SERVICES
  ========================================= */}

  <section className="section bg-white">
    <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

      <ScrollReveal className="lg:order-2">
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden />
          Your services
        </p>

        <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold">
          Show customers what you do.
        </h2>

        <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
          List the services your salon offers — from cuts and styling to
          treatments and finishing. Customers browsing REZ1 see your list
          exactly as you present it, which means clearer expectations and
          more confident appointments.
        </p>

        <div className="mt-8">
          <Button to="/salon-visit-request" variant="secondary">
            List your salon on REZ1
          </Button>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={120} className="lg:order-1">
        <ImageReveal
          asset={images.ownersServices}
          aspect="4 / 3"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
      </ScrollReveal>

    </div>
  </section>
</>
);
}
