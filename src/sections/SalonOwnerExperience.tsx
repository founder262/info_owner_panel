import Button from '@/components/Button';
import OwnerPreview from '@/components/OwnerPreview';
import ScrollReveal from '@/components/ScrollReveal';

export default function SalonOwnerExperience() {
  return (
    <section className="section !bg-white text-ink">
      <div className="shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <ScrollReveal>
          <p className="eyebrow text-terracotta">
            <span className="eyebrow-line bg-terracotta" aria-hidden />
            Salon owner experience
          </p>

          <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold text-ink">
            Give your salon a digital presence.
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
            REZ1 helps salon owners step into the digital space — with a place
            to show who you are, what you do and why customers should visit.
          </p>

          <ul className="mt-6 space-y-4">
            {[
              [
                'Establish your presence',
                'Present your salon with its own profile on the platform.',
              ],
              [
                'Showcase your information',
                'Share the details customers look for before choosing a salon.',
              ],
              [
                'Display your listed services',
                'Keep your services visible and easy to explore.',
              ],
              [
                'Connect with potential customers',
                'Be found by people actively searching for a salon like yours.',
              ],
            ].map(([title, text]) => (
              <li key={title} className="flex gap-4">
                <span
                  className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sage"
                  aria-hidden
                />
                <div>
                  <p className="font-heading text-[14.5px] font-bold text-ink">
                    {title}
                  </p>
                  <p className="mt-0.5 text-[13.5px] leading-relaxed text-taupe">
                    {text}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button to="/salon-owners">
              Explore for Salon Owners
            </Button>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={120}>
          <OwnerPreview />

          <p className="mt-4 text-center text-[12px] text-taupe">
            Illustrative preview of the REZ1 salon owner experience.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}