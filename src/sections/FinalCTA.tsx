import Button from '@/components/Button';
import ScrollReveal from '@/components/ScrollReveal';

export default function FinalCTA() {
  return (
    <section className="section bg-sage">
      <div className="shell">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center text-espresso/70">
            <span className="eyebrow-line bg-espresso/60" aria-hidden />
            Get to know REZ1
          </p>
          <h2 className="mt-4 text-[clamp(1.625rem,3.4vw,2.375rem)] font-bold text-espresso">
            Let&apos;s bring customers and salons closer.
          </h2>
        </ScrollReveal>

        <div className="mt-10 grid gap-5 md:mt-12 md:grid-cols-2 md:gap-6">
          <ScrollReveal delay={80}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-espresso p-7 text-ivory md:p-9">
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-sage">
                  For customers
                </p>
                <p className="mt-3 font-heading text-[18px] font-bold leading-snug text-ivory md:text-[20px]">
                  Discover the REZ1 customer experience.
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-ivory/65">
                  Find participating salons and see how booking works.
                </p>
              </div>
              <div className="mt-7">
                <Button to="/customers" variant="primary">
                  Customer experience
                </Button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={160}>
            <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-7 md:p-9">
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta">
                  For salon owners
                </p>
                <p className="mt-3 font-heading text-[18px] font-bold leading-snug text-ink md:text-[20px]">
                  Explore what REZ1 can offer your salon.
                </p>
                <p className="mt-3 text-[14px] leading-relaxed text-taupe">
                  Bring your salon into the digital space with REZ1.
                </p>
              </div>
              <div className="mt-7">
                <Button to="/salon-owners" variant="secondary">
                  Salon owner experience
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
