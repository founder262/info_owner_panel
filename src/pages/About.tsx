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
        title="About - REZ1"
        description="REZ1 is an online salon booking platform that connects customers with participating salons. Learn what REZ1 is and why the platform exists."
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
              A platform built around one simple connection.
            </h1>

            <p className="rz-fade-up rz-delay-2 mt-5 max-w-xl text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
              Between the people looking for a great salon and the salons
              waiting to welcome them.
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
              The platform between customers and salons.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              REZ1 is an online salon booking platform that brings
              customers and participating salons together in one place.
              It gives customers a convenient way to discover salons,
              explore their services and find suitable appointment times.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              For salon owners, REZ1 provides an opportunity to establish
              a digital presence and showcase their business to customers
              looking for salon services.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              REZ1 itself is not a salon and does not provide beauty or
              grooming services. Those services are provided by the
              participating salons. REZ1 brings customers and salons
              together through a connected digital platform.
            </p>
          </ScrollReveal>

        </div>
      </section>

      {/* Why the Platform Exists */}
      <section className="section bg-white">
        <div className="shell">
          <SectionHeading
            eyebrow="Why REZ1 exists"
            title="Finding a salon should feel as good as the visit."
          />

          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-3 md:gap-8">
            {[
              {
                icon: Compass,
                title: 'Discovery was scattered',
                text: 'Salons live on word of mouth, walk-ins and scattered listings. REZ1 brings participating salons together in one discoverable place.',
              },
              {
                icon: Sparkles,
                title: 'Good salons deserve visibility',
                text: 'A salon needs to be discovered before customers can experience its services. REZ1 helps salons establish their digital presence.',
              },
              {
                icon: Handshake,
                title: 'Both sides benefit',
                text: 'Customers can discover salons and explore their services, while salon owners get an opportunity to connect with potential customers.',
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
              Our purpose is simple: connect customers with the right salons,
              and salons with the right customers.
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
              Building better connections, one salon at a time.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              REZ1 aims to create a platform where customers can discover
              participating salons more easily and explore the services
              available to them.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              We want salon owners to have more opportunities to establish
              their digital presence, showcase their services and reach
              customers who are looking for their next salon visit.
            </p>

            <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              Our focus is on making the connection between customers
              and salons more convenient through REZ1.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button to="/customers">
                For customers
              </Button>

              <Button to="/salon-owners" variant="secondary">
                For salon owners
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