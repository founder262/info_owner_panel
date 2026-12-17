import { Link } from 'react-router-dom';
import {
  Scissors,
  Sparkles,
  Users,
  Flower2,
  PawPrint,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import { StaggerContainer, StaggerItem } from '@/components/Stagger';

const categories = [
  {
    icon: Scissors,
    title: "Men's Salon Services",
    description:
      "Discover men's salons and barbershops offering haircuts, beard grooming, styling, and personal care tailored to your routine.",
    to: '/customers',
    linkLabel: "Explore men's salon discovery",
  },
  {
    icon: Sparkles,
    title: "Women's Salon Services",
    description:
      "Explore women's salons featuring hair styling, colouring, beauty treatments, and listed care services from participating providers.",
    to: '/customers',
    linkLabel: "Explore women's salon discovery",
  },
  {
    icon: Users,
    title: 'Unisex Salon Services',
    description:
      'Browse inclusive unisex salons presenting clear service menus, studio profiles, and convenient appointment availability.',
    to: '/customers',
    linkLabel: 'Explore unisex salon profiles',
  },
  {
    icon: Flower2,
    title: 'Spa and Wellness',
    description:
      'Find participating spas and wellness centres, compare relaxing treatments, and discover experiences suited to your preferences.',
    to: '/customers/spa',
    linkLabel: 'Explore spa and wellness on Rez1',
  },
  {
    icon: PawPrint,
    title: 'Pet Grooming and Care',
    description:
      'Locate trusted pet grooming and care studios, review their listed grooming services, and choose the right care for your pets.',
    to: '/customers/pets',
    linkLabel: 'Explore pet grooming and care',
  },
];

export default function ServiceCategories() {
  return (
    <section className="section bg-white">
      <div className="shell">
        <SectionHeading
          eyebrow="Service categories"
          title="Discover services across every care category."
          description="Rez1 brings men's, women's and unisex salons together with spa wellness and pet grooming businesses on one discovery platform."
        />

        <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {categories.map(({ icon: Icon, title, description, to, linkLabel }) => (
            <StaggerItem key={title}>
              <article className="group flex h-full flex-col justify-between rounded-2xl bg-ivory p-6 transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(36,28,25,0.08)]">
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-sage transition-colors duration-300 group-hover:bg-sage group-hover:text-espresso">
                    <Icon size={18} aria-hidden />
                  </span>

                  <h3 className="mt-5 text-[18px] font-bold leading-snug text-ink">
                    {title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-taupe">
                    {description}
                  </p>
                </div>

                <div className="mt-5 pt-2">
                  <Link
                    to={to}
                    className="inline-flex items-center gap-1.5 font-heading text-[13px] font-bold text-espresso transition-colors hover:text-terracotta-deep"
                  >
                    {linkLabel}
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden
                    />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
