import { useEffect, useRef, useState } from 'react';
import PageMeta from '@/components/PageMeta';
import ScrollReveal from '@/components/ScrollReveal';
import Button from '@/components/Button';
import PresentationViewer from '@/components/PresentationViewer';
import { trackCategoryView } from '@/utils/analytics';

type Category = 'pets' | 'spa';
type Audience = 'customers' | 'owners';

interface PageContent {
  audience: Audience;
  category: Category;
  title: string;
  description: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  sectionImage: string;
  sectionImageAlt: string;
  background: string;
  accent: string;
  points: string[];
  sectionTitle: string;
  sectionDescription: string;
  video?: string;
  videoPoster?: string;
  videoEyebrow?: string;
  videoTitle?: string;
  videoDescription?: string;
  videoClosing?: string;
}

const content: Record<string, PageContent> = {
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

  const enquiryUrl = `/salon-visit-request?type=${data.category}`;

  const showPetOwnerVideo =
    data.audience === 'owners' &&
    data.category === 'pets' &&
    Boolean(data.video);

  useEffect(() => {
    trackCategoryView(data.category, data.audience);
  }, [data.category, data.audience]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const speedMenuRef = useRef<HTMLDivElement>(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [speedMenuOpen, setSpeedMenuOpen] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  // Close playback speed menu when clicking outside or pressing Escape.
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        speedMenuRef.current &&
        !speedMenuRef.current.contains(event.target as Node)
      ) {
        setSpeedMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSpeedMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;

    if (!video) return;

    const nextMuted = !isMuted;

    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const togglePlay = async () => {
    const video = videoRef.current;

    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const selectPlaybackSpeed = (speed: number) => {
    const video = videoRef.current;

    if (!video) return;

    video.playbackRate = speed;
    setPlaybackRate(speed);
    setSpeedMenuOpen(false);
  };

  const updateVideoProgress = () => {
    const video = videoRef.current;

    if (!video || !video.duration) return;

    setCurrentTime(video.currentTime);
    setVideoDuration(video.duration);

    setVideoProgress(
      (video.currentTime / video.duration) * 100,
    );
  };

  const seekVideo = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const video = videoRef.current;

    if (!video || !video.duration) return;

    const newTime =
      (Number(event.target.value) / 100) * video.duration;

    video.currentTime = newTime;
    setCurrentTime(newTime);
    setVideoProgress(Number(event.target.value));
  };

  const formatTime = (time: number) => {
    if (!Number.isFinite(time)) return '0:00';

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <PageMeta
        path={`/${data.audience === 'customers' ? 'customers' : 'salon-owners'}/${data.category}`}
        title={
          data.category === 'pets'
            ? data.audience === 'customers'
              ? 'Pet Grooming & Care for Customers | Rez1 Info'
              : 'Pet Care Business Owners | Rez1 Info'
            : data.audience === 'customers'
              ? 'Spa & Wellness for Customers | Rez1 Info'
              : 'Spa & Wellness Business Owners | Rez1 Info'
        }
        description={data.description}
      />

      <div className={`overflow-hidden ${data.background}`}>
        {/* HERO SECTION */}

        <section
          className={`rz-frame relative overflow-hidden ${data.background}`}
        >
          <div className="shell grid items-center gap-10 pb-16 pt-12 md:gap-12 md:pb-24 md:pt-16 lg:grid-cols-2">
            {/* Hero Content */}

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

                {/* Owner Enquiry Button */}

                {data.audience === 'owners' && (
                  <div className="mt-8 space-y-4">
                    <div>
                      <Button to={enquiryUrl}>
                        {data.category === 'pets'
                          ? 'List Your Pet Business'
                          : 'List Your Spa'}
                      </Button>
                    </div>

                    <div>
                      {data.category === 'pets' ? (
                        <PresentationViewer
                          title="Pet Care Business Guide"
                          pdfUrl="/presentations/pets-guide.pdf"
                        />
                      ) : (
                        <PresentationViewer
                          title="Spa Business Guide"
                          pdfUrl="/presentations/spa-guide.pdf"
                        />
                      )}
                    </div>
                  </div>
                )}
              </div>
            </ScrollReveal>

            {/* Hero Image */}

            <ScrollReveal
              className="order-2 min-w-0 lg:order-2"
              delay={120}
            >
              <div className="group relative h-[280px] overflow-hidden rounded-[26px] sm:h-[400px] lg:h-[470px]">
                <img
                  src={data.image}
                  alt={data.imageAlt}
                  width={1600}
                  height={data.audience === 'owners' && data.category === 'spa' ? 1168 : 1167}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  fetchPriority="high"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* AUDIENCE CONTENT SECTION */}

        <section className="section bg-white">
          <div className="shell grid min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-20">
            {/* Second Image */}

            <ScrollReveal className="order-2 min-w-0 lg:order-1">
              <div className="group h-[280px] overflow-hidden rounded-[26px] sm:h-[400px] lg:h-[440px]">
                <img
                  src={data.sectionImage}
                  alt={data.sectionImageAlt}
                  width={1600}
                  height={1167}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </ScrollReveal>

            {/* Content */}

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

        {/* PET CARE OWNERS VIDEO SECTION - ABOVE FOOTER */}

        {showPetOwnerVideo && (
          <section className="section bg-[#EEF0E7]">
            <div className="shell grid min-w-0 items-center gap-8 md:gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left Side - Content */}

              <ScrollReveal className="order-1 min-w-0">
                <p className="eyebrow">
                  <span
                    className="eyebrow-line"
                    style={{ backgroundColor: data.accent }}
                    aria-hidden
                  />

                  <span style={{ color: data.accent }}>
                    Discover REZ1
                  </span>
                </p>

                <h2 className="mt-4 text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold leading-tight text-espresso">
                  Give your pet care business the visibility it deserves.
                </h2>

                <p className="mt-5 text-[15px] leading-relaxed text-taupe md:text-[16px]">
                  Showcase your pet care services, introduce your facilities
                  and help more pet owners discover what makes your business
                  special through REZ1.
                </p>

                <p className="mt-4 text-[15px] leading-relaxed text-taupe md:text-[16px]">
                  Bring your business closer to potential customers and create
                  more opportunities to grow your presence in the pet care
                  industry.
                </p>

                <p className="mt-5 font-heading text-[14px] font-bold text-espresso">
                  Your business. Your services. More opportunities to be discovered.
                </p>
              </ScrollReveal>

              {/* Right Side - Promotional Video */}

              <ScrollReveal
                delay={120}
                className="order-2 min-w-0"
              >
                <div className="relative z-10 w-full">
                  {/* Video Wrapper - Does not clip the speed dropdown */}

                  <div className="group relative aspect-video w-full rounded-[26px] bg-espresso shadow-[0_15px_40px_rgba(0,0,0,0.15)]">
                    {/* Video Image Clipping Container */}

                    <div className="absolute inset-0 overflow-hidden rounded-[26px]">
                      <video
                        ref={videoRef}
                        src={data.video}
                        poster={data.videoPoster}
                        autoPlay
                        muted={isMuted}
                        loop
                        playsInline
                        preload="metadata"
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onTimeUpdate={updateVideoProgress}
                        onLoadedMetadata={updateVideoProgress}
                        aria-label="REZ1 pet care business promotional video"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* REZ1 Badge */}

                    <div className="absolute left-4 top-4 z-10 flex items-center gap-2 rounded-full bg-ivory/95 px-4 py-2 shadow-md backdrop-blur-sm">
                      <span className="h-2 w-2 rounded-full bg-sage" />

                      <span className="text-[11px] font-bold text-espresso">
                        REZ1 Pet Care Promotion
                      </span>
                    </div>

                    {/* Custom Video Controls */}

                    <div className="absolute inset-x-0 bottom-0 z-20 rounded-b-[26px] bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 pb-3 pt-12 sm:px-4">
                      {/* Control Row */}

                      <div className="flex min-w-0 items-center gap-1.5 sm:gap-3">
                        {/* Play / Pause */}

                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={isPlaying ? 'Pause video' : 'Play video'}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/20"
                        >
                          {isPlaying ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M7 5h4v14H7zM15 5h4v14h-4z" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5"
                              fill="currentColor"
                              aria-hidden="true"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          )}
                        </button>

                        {/* Time */}

                        <span className="whitespace-nowrap text-[10px] font-medium text-white sm:text-[11px]">
                          {formatTime(currentTime)} / {formatTime(videoDuration)}
                        </span>

                        {/* Sound Toggle */}

                        <button
                          type="button"
                          onClick={toggleSound}
                          aria-label={isMuted ? 'Enable sound' : 'Mute sound'}
                          className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-white/20"
                        >
                          {isMuted ? (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                              <path d="m17 9 4 6m0-6-4 6" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 24 24"
                              className="h-5 w-5"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                              <path d="M19 5a10 10 0 0 1 0 14" />
                            </svg>
                          )}
                        </button>

                        {/* Playback Speed Menu */}

                        <div
                          ref={speedMenuRef}
                          className="relative z-[100] shrink-0"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setSpeedMenuOpen((previous) => !previous)
                            }
                            aria-label="Change video playback speed"
                            aria-expanded={speedMenuOpen}
                            aria-haspopup="true"
                            className="flex h-9 min-w-[54px] items-center justify-center gap-1 rounded-md border border-white/30 bg-black/50 px-2 text-[11px] font-bold text-white transition hover:bg-white/20"
                          >
                            {playbackRate}x

                            <svg
                              viewBox="0 0 24 24"
                              className={`h-3 w-3 transition-transform ${
                                speedMenuOpen ? 'rotate-180' : ''
                              }`}
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              aria-hidden="true"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>

                          {/* Speed Dropdown - Opens Above the Controls */}

                          {speedMenuOpen && (
                            <div
                              role="menu"
                              className="absolute bottom-full right-0 z-[110] mb-2 w-28 overflow-hidden rounded-lg border border-white/20 bg-[#241C19] p-1 shadow-2xl"
                            >
                              {[0.5, 1, 1.25, 1.5, 2].map((speed) => (
                                <button
                                  key={speed}
                                  type="button"
                                  role="menuitem"
                                  onClick={() => selectPlaybackSpeed(speed)}
                                  className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-xs font-semibold transition ${
                                    playbackRate === speed
                                      ? 'bg-[#A3AD91] text-[#241C19]'
                                      : 'text-white hover:bg-white/15'
                                  }`}
                                >
                                  <span>{speed}x</span>

                                  {playbackRate === speed && (
                                    <span aria-hidden="true">✓</span>
                                  )}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Video Progress Bar */}

                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="0.1"
                        value={videoProgress}
                        onChange={seekVideo}
                        aria-label="Video progress"
                        className="mt-2 h-1.5 w-full cursor-pointer accent-[#A3AD91]"
                        style={{
                          accentColor: '#A3AD91',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        )}
      </div>
    </>
  );
}