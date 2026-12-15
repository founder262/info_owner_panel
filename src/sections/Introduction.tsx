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
            What REZ1 does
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
                What REZ1 does
              </p>

              <h2 className="mt-0 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold lg:mt-4">
                Bringing customers and businesses closer.
              </h2>

              <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
                REZ1 is an online discovery and booking platform connecting
                customers with salons, spas and pet care businesses.
                Customers can discover participating businesses, explore
                their services and find options that suit their needs —
                all in one place.
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
                For business owners, REZ1 provides a digital space to
                showcase their business, present their services and
                facilities, and help potential customers discover what
                they offer.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">

                <div className="border-l-2 border-sage pl-4">
                  <p className="font-heading text-[14px] font-bold text-ink">
                    For customers
                  </p>

                  <p className="mt-1 text-[13.5px] leading-relaxed text-taupe">
                    Discover salons, spas and pet care services in one place.
                  </p>
                </div>

                <div className="border-l-2 border-terracotta pl-4">
                  <p className="font-heading text-[14px] font-bold text-ink">
                    For business owners
                  </p>

                  <p className="mt-1 text-[13.5px] leading-relaxed text-taupe">
                    Build your digital presence and showcase your services.
                  </p>
                </div>

              </div>
            </div>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}