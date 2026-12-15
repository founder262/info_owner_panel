import { Compass, Handshake, Sparkles } from 'lucide-react';

import PageMeta from '@/components/PageMeta';
import SectionHeading from '@/components/SectionHeading';
import ScrollReveal from '@/components/ScrollReveal';
import Button from '@/components/Button';
import ImageReveal from '@/components/ImageReveal';
import { images } from '@/images';

export default function About() {
  return (
    <>
      <PageMeta
        title="About REZ1 - Discover Personal Care, Wellness & Pet Care"
        description="Discover REZ1, a platform connecting customers with salons, spas and pet care businesses. Explore services, discover businesses and connect with the right providers."
        path="/about"
      />

      {/* Hero */}
      <section className="rz-frame relative overflow-hidden bg-ivory text-ink">
        <div
          className="pointer-events-none absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-sage/15 blur-[120px]"
          aria-hidden
        />

        <div className="shell relative grid items-center gap-10 pb-section pt-28 md:gap-12 md:pt-32 lg:grid-cols-2 lg:gap-16">

          {/* Hero Content */}
          <div className="max-w-xl">
            <p className="eyebrow rz-fade-up text-terracotta">
              <span className="eyebrow-line bg-terracotta" aria-hidden />
              About REZ1
            </p>

            <h1
              className="rz-fade-up rz-delay-1 mt-5 text-[clamp(1.75rem,4vw,2.875rem)] font-bold text-ink"
              style={{ lineHeight: 1.18 }}
            >
              Connecting people with the care they are looking for.
            </h1>

            <p className="rz-fade-up rz-delay-2 mt-5 max-w-xl text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
              From personal grooming and beauty to wellness and pet care,
              REZ1 brings customers and service providers together through
              one connected platform.
            </p>
          </div>

          {/* Hero Image */}
          <div className="w-full min-w-0">
            <ImageReveal
              asset={images.aboutHero}
              aspect="4 / 3"
              eager
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

        </div>
      </section>

      {/* First Image – What REZ1 Is */}
      <section className="section bg-ivory">
        <div className="shell grid min-w-0 items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-20">

          {/* First Image */}
          <ScrollReveal className="order-2 w-full min-w-0 lg:order-1">
            <div className="mx-auto w-full max-w-[620px]">
              <ImageReveal
                asset={images.aboutSupporting}
                aspect="4 / 3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          {/* First Image Content */}
          <ScrollReveal
            delay={120}
            className="order-1 min-w-0 lg:order-2"
          >
            <p className="eyebrow text-sage">
              <span className="eyebrow-line" aria-hidden />
              What REZ1 is
            </p>

            <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold leading-tight text-ink">
              One platform for personal care, wellness and pet care.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              REZ1 is an online discovery and booking platform that
              connects customers with participating salons, spas and
              pet care businesses. Customers can explore different
              businesses, discover their services and find options
              that suit their individual needs.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              From men's grooming, women's beauty and unisex services
              to spa treatments and pet grooming, REZ1 brings different
              service categories together in one convenient digital space.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              REZ1 does not directly provide salon, spa, beauty or pet
              care services. These are offered by participating businesses.
              Our role is to help customers discover these providers and
              help businesses present their services to potential customers.
            </p>
          </ScrollReveal>

        </div>
      </section>

      {/* Why the Platform Exists */}
      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Why REZ1 exists"
            title="Making it easier to discover the right services."
          />

          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-8">
            {[
              {
                icon: Compass,
                title: 'Discovery should be simple',
                text: 'Finding the right salon, spa or pet care provider can take time. REZ1 brings participating businesses and their services together in one discoverable place.',
              },
              {
                icon: Sparkles,
                title: 'Every business deserves visibility',
                text: 'Whether it is a salon, wellness centre or pet care business, REZ1 helps participating businesses establish their digital presence and showcase what they offer.',
              },
              {
                icon: Handshake,
                title: 'Connecting both sides',
                text: 'Customers get a convenient way to explore services and discover providers, while business owners get an opportunity to reach potential customers.',
              },
            ].map(({ icon: Icon, title, text }, i) => (
              <ScrollReveal key={title} delay={i * 90}>
                <article className="h-full border-t-2 border-espresso/15 pt-6 transition-colors duration-300 hover:border-sage">
                  <Icon
                    size={22}
                    className="text-terracotta"
                    aria-hidden
                  />

                  <h3 className="mt-4 text-[18px] font-bold leading-snug text-ink">
                    {title}
                  </h3>

                  <p className="mt-3 text-[14.5px] leading-relaxed text-taupe">
                    {text}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose Quote */}
      <section className="section bg-espresso text-ivory">
        <div className="shell">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <span
              className="font-heading text-[42px] font-bold leading-none text-sage"
              aria-hidden
            >
              &ldquo;
            </span>

            <p className="mt-2 font-heading text-[clamp(1.25rem,2.8vw,1.75rem)] font-semibold leading-snug text-ivory">
              Our purpose is to bring people and businesses closer,
              making personal care, wellness and pet care easier to discover.
            </p>

            <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.22em] text-ivory/50">
              The REZ1 purpose
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Second Image – Where We Are Going */}
      <section className="section bg-ivory">
        <div className="shell grid min-w-0 items-center gap-8 md:gap-10 lg:grid-cols-2 lg:gap-20">

          {/* Second Image */}
          <ScrollReveal
            delay={120}
            className="order-2 w-full min-w-0 lg:order-2"
          >
            <ImageReveal
              asset={images.aboutReception}
              aspect="4 / 3"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </ScrollReveal>

          {/* Second Image Content */}
          <ScrollReveal className="order-1 min-w-0 lg:order-1">
            <p className="eyebrow text-sage">
              <span className="eyebrow-line" aria-hidden />
              Where we are going
            </p>

            <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold leading-tight text-ink">
              Creating a more connected personal care experience.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              Our vision is to build a connected platform where customers
              can discover participating salons, explore spa and wellness
              experiences, and find trusted pet care providers.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              We want businesses across men's grooming, women's beauty,
              unisex services, spa and pet care to have opportunities
              to establish their digital presence and showcase their
              services to potential customers.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              As REZ1 grows, our focus remains on bringing more service
              providers and customers together through a simple,
              accessible and convenient digital experience.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/customers">
                For customers
              </Button>

              <Button to="/salon-owners" variant="secondary">
                For business owners
              </Button>
            </div>
          </ScrollReveal>

        </div>

        <div className="shell mt-10 text-center">
          <Button to="/contact" variant="secondary">
            Questions about REZ1? Get in touch
          </Button>
        </div>
      </section>
    </>
  );
}