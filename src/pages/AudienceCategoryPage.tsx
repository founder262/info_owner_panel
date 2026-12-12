import PageMeta from '@/components/PageMeta';
import ScrollReveal from '@/components/ScrollReveal';

type Category = 'pets' | 'spa';
type Audience = 'customers' | 'owners';

interface PageContent {
  audience: Audience;
  category: Category;
  title: string;
  description: string;
  eyebrow: string;

  // Hero image
  image: string;
  imageAlt: string;

  // Second section image
  sectionImage: string;
  sectionImageAlt: string;

  background: string;
  accent: string;
  points: string[];
  sectionTitle: string;
  sectionDescription: string;

  // Optional owner video section
  video?: string;
  videoPoster?: string;
  videoEyebrow?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoClosing?: string;
}

const content: Record<string, PageContent> = {
  // ==========================================
  // CUSTOMERS - PETS
  // ==========================================

  'customers-pets': {
    audience: 'customers',
    category: 'pets',
    eyebrow: 'For Pet Owners',

    title: 'Find the right care for your beloved pets.',

    description:
      'Discover pet care providers, explore their services and find a place that suits your pet’s grooming and care needs.',

    image: '/images/pets/pets-customer-hero.webp',
    imageAlt: 'Pet owner spending time with a well-groomed pet',

    sectionImage: '/images/pets/pets-customer-care.webp',
    sectionImageAlt: 'Professional pet grooming and care service',

    background: 'bg-[#EEF0E7]',
    accent: '#879477',

    points: [
      'Discover pet care providers.',
      'Explore grooming and care services.',
      'Compare provider profiles and offerings.',
      'Find a suitable place for your pet.',
    ],

    sectionTitle: 'Care that starts with the right choice.',

    sectionDescription:
      'Explore participating pet care businesses and understand the services they offer before deciding where to take your pet.',
  },

  // ==========================================
  // OWNERS - PETS
  // ==========================================

  'owners-pets': {
    audience: 'owners',
    category: 'pets',
    eyebrow: 'For Pet Business Owners',

    title: 'Give your pet care business room to grow.',

    description:
      'Present your pet care business on REZ1 and help pet owners discover your services, facilities and what makes your business special.',

    image: '/images/pets/pets-owner-hero.webp',
    imageAlt: 'Pet grooming business owner inside a professional grooming studio',

    sectionImage: '/images/pets/pets-owner-facilities.webp',
    sectionImageAlt: 'Professional pet groomer providing grooming services to a dog',

    background: 'bg-[#EEF0E7]',
    accent: '#879477',

    points: [
      'Build an online presence for your business.',
      'Showcase your pet care services.',
      'Present your business information clearly.',
      'Help more pet owners discover your offerings.',
    ],

    sectionTitle: 'Let pet owners discover what you offer.',

    sectionDescription:
      'Give your business a dedicated space to present its services and help potential customers understand the care you provide.',

    video: '/videos/pets/pets-owner-intro.mp4',
    videoPoster: '/images/videos/pets-owner-video-poster.webp',

    videoEyebrow: 'DISCOVER REZ1',

    videoTitle: 'Your pet care business deserves to be seen.',

    videoDescription:
      'Show the world what makes your pet care business special.',

    videoClosing:
      'Your business. Your services. More opportunities to be discovered.',
  },

  // ==========================================
  // CUSTOMERS - SPA
  // ==========================================

  'customers-spa': {
    audience: 'customers',
    category: 'spa',
    eyebrow: 'For Customers',

    title: 'Make time for relaxation and wellness.',

    description:
      'Discover spas, explore wellness treatments and find experiences that suit your preferences and personal care needs.',

    image: '/images/spa/spa-customer-hero.webp',
    imageAlt: 'Customer enjoying a relaxing wellness experience at a spa',

    sectionImage: '/images/spa/spa-customer-treatment.webp',
    sectionImageAlt: 'Peaceful spa treatment room with professional wellness facilities',

    background: 'bg-[#F1EAE0]',
    accent: '#C47D62',

    points: [
      'Discover participating spas.',
      'Explore treatments and wellness services.',
      'Compare spa profiles and offerings.',
      'Find a spa that suits your preferences.',
    ],

    sectionTitle: 'Your next wellness experience starts here.',

    sectionDescription:
      'Explore spa businesses and their listed treatments so you can make a more informed choice about your next wellness visit.',
  },

  // ==========================================
  // OWNERS - SPA
  // ==========================================

  'owners-spa': {
    audience: 'owners',
    category: 'spa',
    eyebrow: 'For Spa Owners',

    title: 'Let more people discover your spa.',

    description:
      'Showcase your spa business, present your treatments and make it easier for potential customers to understand what you offer.',

    image: '/images/spa/spa-owner-hero.webp',
    imageAlt: 'Spa business owner inside a modern spa reception area',

    sectionImage: '/images/spa/spa-owner-facilities.webp',
    sectionImageAlt: 'Professional spa therapist preparing a wellness treatment room',

    background: 'bg-[#F1EAE0]',
    accent: '#C47D62',

    points: [
      'Create an online presence for your spa.',
      'Showcase your treatments and services.',
      'Present your spa information and facilities.',
      'Help potential customers discover your business.',
    ],

    sectionTitle: 'Give your spa its own space on REZ1.',

    sectionDescription:
      'Present your business in a clear and welcoming way, helping customers explore your spa and understand the experiences you offer.',

    video: '/videos/spa/spa-owner-intro.mp4',
    videoPoster: '/images/videos/spa-owner-video-poster.webp',

    videoEyebrow: 'DISCOVER REZ1',

    videoTitle: 'Let your spa experience reach more people.',

    videoDescription:
      'Give customers a closer look at the experience your spa offers.',

    videoClosing:
      'Your space. Your treatments. Your presence on REZ1.',
  },
};

export default function AudienceCategoryPage({
  page,
}: {
  page: keyof typeof content;
}) {
  const data = content[page];

  return (
    <>
      <PageMeta
        path={`/${data.audience === 'customers' ? 'customers' : 'salon-owners'}/${data.category}`}
        title={`${data.category === 'pets' ? 'Pet Care' : 'Spa & Wellness'} — REZ1`}
        description={data.description}
      />

      <main className={`overflow-hidden ${data.background}`}>

        {/* ==========================================
            HERO SECTION
        ========================================== */}

        <section className={`rz-frame relative overflow-hidden ${data.background}`}>
          <div className="shell grid items-center gap-10 pb-16 pt-12 md:gap-12 md:pb-24 md:pt-16 lg:grid-cols-2">

            {/* Hero Content - Left on Desktop */}

            <ScrollReveal className="order-1 min-w-0 lg:order-1">
              <div className="max-w-xl">
                <p className="eyebrow mb-5">
                  <span
                    className="eyebrow-line"
                    style={{ backgroundColor: data.accent }}
                    aria-hidden
                  />

                  <span style={{ color: data.accent }}>
                    {data.eyebrow}
                  </span>
                </p>

                <h1 className="text-[clamp(1.9rem,4vw,3.25rem)] font-bold leading-[1.15] text-espresso">
                  {data.title}
                </h1>

                <p className="mt-6 max-w-lg text-[15px] leading-8 text-taupe md:text-[16.5px]">
                  {data.description}
                </p>
              </div>
            </ScrollReveal>

            {/* Hero Image - Right on Desktop */}

            <ScrollReveal
              className="order-2 min-w-0 lg:order-2"
              delay={120}
            >
              <div className="group relative h-[280px] overflow-hidden rounded-[26px] sm:h-[400px] lg:h-[470px]">
                <img
                  src={data.image}
                  alt={data.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  fetchPriority="high"
                />
              </div>
            </ScrollReveal>

          </div>
        </section>

        {/* ==========================================
            AUDIENCE CONTENT SECTION
        ========================================== */}

        <section className="section bg-white">
          <div className="shell grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-20">

            {/* Second Image - Left on Desktop */}

            <ScrollReveal className="order-2 min-w-0 lg:order-1">
              <div className="group h-[280px] overflow-hidden rounded-[26px] sm:h-[400px] lg:h-[440px]">
                <img
                  src={data.sectionImage}
                  alt={data.sectionImageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </ScrollReveal>

            {/* Content - Right on Desktop */}

            <ScrollReveal
              delay={120}
              className="order-1 min-w-0 lg:order-2"
            >
              <p className="eyebrow">
                <span
                  className="eyebrow-line"
                  style={{ backgroundColor: data.accent }}
                  aria-hidden
                />

                <span style={{ color: data.accent }}>
                  {data.eyebrow}
                </span>
              </p>

              <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold leading-tight text-espresso">
                {data.sectionTitle}
              </h2>

              <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
                {data.sectionDescription}
              </p>

              <ul className="mt-7 space-y-4">
                {data.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[14.5px] leading-relaxed text-taupe md:text-[15px]"
                  >
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: data.accent }}
                    />

                    {point}
                  </li>
                ))}
              </ul>
            </ScrollReveal>

          </div>
        </section>

        {/* ==========================================
            OWNER VIDEO SECTION
            Only visible on Pet Owners and Spa Owners
        ========================================== */}

        {data.audience === 'owners' && data.video && (
  <section
    className={`section ${
      data.category === 'pets'
        ? 'bg-[#EEF0E7]'
        : 'bg-[#F7F3EC]'
    }`}
  >
            <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

              {/* Video Section Content - Left */}

              <ScrollReveal className="min-w-0">
                <p className="eyebrow">
                  <span
                    className="eyebrow-line"
                    style={{ backgroundColor: data.accent }}
                    aria-hidden
                  />

                  <span style={{ color: data.accent }}>
                    {data.videoEyebrow}
                  </span>
                </p>

                <h2 className="mt-5 max-w-xl text-[clamp(1.7rem,3.5vw,2.7rem)] font-bold leading-[1.15] text-espresso">
                  {data.videoTitle}
                </h2>

                <p className="mt-6 max-w-lg text-[16px] leading-8 text-taupe">
                  {data.videoDescription}
                </p>

                <p className="mt-6 max-w-lg text-[14px] font-medium leading-7 text-espresso">
                  {data.videoClosing}
                </p>
              </ScrollReveal>

              {/* Video Player - Right */}

              <ScrollReveal
                className="min-w-0"
                delay={120}
              >
                <div className="group relative aspect-video overflow-hidden rounded-[26px] bg-espresso shadow-lg">
                  <video
                    className="h-full w-full object-cover"
                    controls
                    playsInline
                    preload="metadata"
                    poster={data.videoPoster}
                    controlsList="nodownload"
                  >
                    <source
                      src={data.video}
                      type="video/mp4"
                    />

                    Your browser does not support HTML video.
                  </video>
                </div>
              </ScrollReveal>

            </div>
          </section>
        )}

      </main>
    </>
  );
}