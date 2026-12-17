import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ScrollReveal';
import ImageReveal from '@/components/ImageReveal';
import { images } from '@/images';

export default function Introduction() {
  return (
    <section className="section bg-ivory">
      <div className="shell">

        {/* Mobile and Tablet Eyebrow */}
        <div className="mb-6 lg:hidden">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden />
            What is Rez1?
          </p>
        </div>

        <div className="grid items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-20">

          {/* Introduction Image */}

          <ScrollReveal className="order-2 min-w-0 lg:order-1">
            <div className="mx-auto w-full max-w-[560px]">
              <ImageReveal
                asset={images.homeIntroMain}
                aspect="4 / 3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          {/* Introduction Content */}

          <ScrollReveal delay={120} className="order-3 min-w-0 lg:order-2">
            <div className="max-w-xl">

              {/* Desktop Eyebrow */}
              <p className="eyebrow hidden lg:flex">
                <span className="eyebrow-line" aria-hidden />
                What is Rez1?
              </p>

              <h2 className="mt-0 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold lg:mt-4">
                Discover Rez1 &ndash; bringing customers and businesses closer.
              </h2>

              <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
                REZ1 is an online discovery and booking platform connecting
                customers with salons, spas and pet care businesses.
                Customers can discover participating businesses, explore
                their services and offers, and book appointments that suit
                their schedule &mdash; all in one place.
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
                For business owners, REZ1 provides a digital space to
                showcase their business, present their services and
                facilities, share promotional offers, and help potential
                customers discover what they offer.{' '}
                <Link
                  to="/about"
                  className="font-semibold text-espresso underline decoration-sage underline-offset-4 transition-colors hover:text-terracotta-deep"
                >
                  Learn more about Rez1
                </Link>
                .
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                <div className="border-l-2 border-sage pl-4">
                  <p className="font-heading text-[14px] font-bold text-ink">
                    For customers
                  </p>

                  <p className="mt-1 text-[13.5px] leading-relaxed text-taupe">
                    Discover salons, spas and pet care services in one place.
                  </p>

                  <Link
                    to="/customers"
                    className="mt-2 inline-flex items-center gap-1.5 font-heading text-[12.5px] font-bold text-espresso transition-colors hover:text-sage-deep"
                  >
                    Explore customer benefits
                    <ArrowRight size={13} aria-hidden />
                  </Link>
                </div>

                <div className="border-l-2 border-terracotta pl-4">
                  <p className="font-heading text-[14px] font-bold text-ink">
                    For business owners
                  </p>

                  <p className="mt-1 text-[13.5px] leading-relaxed text-taupe">
                    Build your digital presence and showcase your services.
                  </p>

                  <Link
                    to="/salon-owners"
                    className="mt-2 inline-flex items-center gap-1.5 font-heading text-[12.5px] font-bold text-espresso transition-colors hover:text-terracotta-deep"
                  >
                    Explore business owner benefits
                    <ArrowRight size={13} aria-hidden />
                  </Link>
                </div>

              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
