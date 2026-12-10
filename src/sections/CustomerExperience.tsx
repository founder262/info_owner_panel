import Button from '@/components/Button';
import CustomerPreview from '@/components/CustomerPreview';
import ScrollReveal from '@/components/ScrollReveal';

export default function CustomerExperience() {
  return (
    <section className="section bg-espresso text-ivory">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <ScrollReveal>
          <p className="eyebrow text-sage">
            <span className="eyebrow-line bg-sage" aria-hidden />
            Customer experience
          </p>

          <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold text-ivory">
            A simpler way to discover your next salon.
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-ivory/70 md:text-[16px]">
            From the first search to the moment you pick a time, REZ1 keeps the
            experience clear: discover salons, open a salon profile, browse its
            listed services and see when appointments are available.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              'Salon discovery made simple',
              'Real salon profiles with real information',
              'Services listed by the salon itself',
              'Clear view of appointment availability',
            ].map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[14.5px] text-ivory/90"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-sage"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button to="/customers">Explore Customer Experience</Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <CustomerPreview />

          <p className="mt-4 text-center text-[12px] text-ivory/50">
            Illustrative preview of the REZ1 customer experience.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}