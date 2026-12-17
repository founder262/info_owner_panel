import {
  Tags,
  Eye,
} from 'lucide-react';

import PageMeta from '@/components/PageMeta';
import ScrollReveal from '@/components/ScrollReveal';
import Button from '@/components/Button';

export default function SalonPromotion() {
  return (
    <>
      <PageMeta
        title="Promote Your Salon & Exclusive Offers | Rez1 Info"
        description="Promote your salon through REZ1. Advertise your salon business and share exclusive offers with customers discovering services on the REZ1 platform."
        path="/salon-promotion"
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="shell grid items-center gap-12 pb-16 pt-32 md:pb-24 md:pt-36 lg:grid-cols-2 lg:gap-16">

          <ScrollReveal className="max-w-xl min-w-0">
            <p className="eyebrow text-sage">
              <span className="eyebrow-line" aria-hidden />
              Grow your salon with REZ1
            </p>

            <h1 className="mt-6 text-[clamp(2.3rem,5vw,4.4rem)] font-bold leading-[1.08] tracking-tight text-ink">
              More visibility.
              <br />
              More possibilities.
              <br />
              <span className="text-[#A3AD91]">
                Your salon, promoted.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-taupe md:text-[17px]">
              Give your salon more opportunities to be discovered.
              Promote your business through advertisements and share
              special offers with customers using the REZ1 Owner Panel.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/salon-visit-request">
                Promote Your Salon
              </Button>

              <Button to="/contact" variant="secondary">
                Contact REZ1
              </Button>
            </div>
          </ScrollReveal>

          {/* Hero Video */}
          <ScrollReveal delay={120} className="relative min-w-0">
            <div className="relative w-full overflow-hidden rounded-[26px] bg-espresso shadow-sm">

              <video
  className="block aspect-video w-full object-cover"
  autoPlay
  muted
  loop
  playsInline
  controls
  controlsList="nodownload nofullscreen noremoteplayback"
  disablePictureInPicture
  disableRemotePlayback
  preload="auto"
  poster="/images/videos/salon-promotion-poster.jpg"
  aria-label="REZ1 salon promotion video"
  onContextMenu={(event) => event.preventDefault()}
>
  <source
    src="/videos/salon-promotion/salon-promotion.mp4"
    type="video/mp4"
  />

  Your browser does not support video playback.
</video>

              <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full bg-ivory/95 px-4 py-2 text-xs font-semibold text-ink shadow-lg">
                <span className="h-2 w-2 rounded-full bg-sage" />
                REZ1 Salon Promotion
              </div>

            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* Introduction */}
      <section className="section bg-white">
        <div className="shell grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          <ScrollReveal>
            <p className="eyebrow">
              <span className="eyebrow-line" aria-hidden />
              A new way to get noticed
            </p>

            <h2 className="mt-5 text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight text-ink">
              Your salon should be seen by the people looking for it.
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={100}>
            <p className="text-[15px] leading-relaxed text-taupe md:text-[17px]">
              Being listed on a platform is one step. Giving customers
              more reasons to notice your salon is another.
            </p>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[17px]">
              REZ1 gives salon owners promotional opportunities through
              the Owner Panel. You can advertise your salon in the Customer
              Panel and create special offers to share with customers.
            </p>
          </ScrollReveal>

        </div>
      </section>

      {/* Advertising Section */}
      <section className="section bg-ivory">
        <div className="shell grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-20">

          {/* Image */}
          <ScrollReveal className="order-1 min-w-0 lg:order-1">
            <div className="w-full overflow-hidden rounded-[26px] bg-white p-3 shadow-sm sm:p-4">
              <img
                src="/images/salon-promotion/salon-advertising.webp"
                alt="Modern salon interior showcased for customer discovery on REZ1"
                width={1200}
                height={896}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[20px] object-cover transition-transform duration-700 hover:scale-[1.03]"
              />

              <p className="px-2 pb-2 pt-4 text-center text-[11px] text-taupe">
                Showcase your salon to customers discovering REZ1.
              </p>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal delay={120} className="order-2 min-w-0 lg:order-2">
            <p className="eyebrow text-terracotta">
              <span className="eyebrow-line bg-terracotta" aria-hidden />
              Salon advertising
            </p>

            <h2 className="mt-5 text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight text-ink">
              Put your salon in front of more customers.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              Salon owners can run advertisements through the REZ1 Owner
              Panel. These advertisements can be displayed in the REZ1
              Customer Panel, helping customers discover the salon.
            </p>

            <div className="mt-7 space-y-4">
              {[
                'Promote your salon through the REZ1 platform.',
                'Showcase your business to customers browsing REZ1.',
                'Create more opportunities for customers to discover your salon.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/25 text-espresso">
                    <Eye size={12} />
                  </span>

                  <p className="text-sm leading-relaxed text-ink">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </section>

      {/* Special Offers Section */}
      <section className="section bg-white">
        <div className="shell grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-20">

          {/* Image */}
          <ScrollReveal
            delay={120}
            className="order-1 min-w-0 lg:order-2"
          >
            <div className="w-full overflow-hidden rounded-[26px] bg-ivory p-3 shadow-sm sm:p-4">
              <img
                src="/images/salon-promotion/special-offers.webp"
                alt="Professional hairstylist providing a salon service promoted on REZ1"
                width={1200}
                height={896}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[20px] object-cover transition-transform duration-700 hover:scale-[1.03]"
              />

              <p className="px-2 pb-2 pt-4 text-center text-[11px] text-taupe">
                Create offers that give customers another reason to visit.
              </p>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal className="order-2 min-w-0 lg:order-1">
            <p className="eyebrow text-sage">
              <span className="eyebrow-line" aria-hidden />
              Special offers
            </p>

            <h2 className="mt-5 text-[clamp(1.8rem,3.5vw,2.8rem)] font-bold leading-tight text-ink">
              Give customers another reason to choose your salon.
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
              Create special offers through your REZ1 Owner Panel and
              share them with customers browsing the platform.
            </p>

            <div className="mt-7 space-y-4">
              {[
                'Create promotional offers for your salon.',
                'Share your offers with customers through REZ1.',
                'Keep your salon promotions visible to potential customers.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage/25 text-espresso">
                    <Tags size={12} />
                  </span>

                  <p className="text-sm leading-relaxed text-ink">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

        </div>
      </section>
    </>
  );
}