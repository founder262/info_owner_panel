import ScrollReveal from '@/components/ScrollReveal';
import ImageReveal from '@/components/ImageReveal';
import { images } from '@/images';

export default function Introduction() {
  return (
    <section className="section bg-ivory">
      <div className="shell grid items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-20">

        {/* Introduction image — first on mobile */}
        <ScrollReveal className="order-1 lg:order-1">
          <div className="mx-auto w-full max-w-[560px]">
            <ImageReveal
              asset={images.homeIntroMain}
              aspect="4 / 3"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </ScrollReveal>

        {/* Introduction content — below image on mobile */}
        <ScrollReveal delay={120} className="order-2 lg:order-2">
          <p className="eyebrow">
            <span className="eyebrow-line" aria-hidden />
            What REZ1 does
          </p>

          <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold">
            Bringing salons and customers closer.
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
            REZ1 is an online booking platform for salons. Customers discover
            participating salons, explore what each one offers and find
            appointment times that fit their schedule — all in one place.
          </p>

          <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16.5px]">
            For salons, REZ1 opens a digital door: a place to present your
            salon, list your services and be found by people actively looking
            for their next appointment.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="border-l-2 border-sage pl-4">
              <p className="font-heading text-[14px] font-bold text-ink">
                For customers
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-taupe">
                A clearer way to find the right salon.
              </p>
            </div>

            <div className="border-l-2 border-terracotta pl-4">
              <p className="font-heading text-[14px] font-bold text-ink">
                For salons
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-taupe">
                A digital presence that works for you.
              </p>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}