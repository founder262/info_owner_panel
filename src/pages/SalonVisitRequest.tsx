import { useRef, useState } from 'react';
import { Mail } from 'lucide-react';

import PageMeta from '@/components/PageMeta';
import ScrollReveal from '@/components/ScrollReveal';
import ImageReveal from '@/components/ImageReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { images } from '@/images';

import { trackContactClick } from '@/utils/analytics';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  buildMailtoUrl,
  buildWhatsAppUrl,
  type SubmissionChannel,
} from '@/utils/contact';

type BusinessType = 'salon' | 'pets' | 'spa';

const businessNames: Record<BusinessType, string> = {
  salon: 'Salon',
  pets: 'Pet Care',
  spa: 'Spa',
};

const pageContent = {
  heading: "Let's grow your business with REZ1.",

  description:
    "Meet our team and discover how your business can become part of the REZ1 platform. Whether you run a salon, pet care business or spa, we'll help you establish your digital presence, showcase your services and explore opportunities to reach more customers.",

  partnershipTitle: 'More than just a business listing.',

  partnershipDescription:
    'REZ1 gives your business a digital space to showcase what you offer and connect with potential customers. Our team will guide you through the platform and explain how your business can benefit from being part of REZ1.',

  benefits: [
    {
      title: 'Get your business discovered.',
      description:
        'Present your business information and make your services easier for potential customers to explore.',
    },
    {
      title: 'Showcase your services.',
      description:
        'Display your offerings clearly so customers can understand what your business provides.',
    },
    {
      title: 'Explore promotional opportunities.',
      description:
        'Discover ways to promote your business, highlight special offers and improve your visibility through REZ1.',
    },
  ],
};

function getBusinessType(): BusinessType {
  const params = new URLSearchParams(window.location.search);
  const type = params.get('type');

  if (type === 'pets' || type === 'spa') {
    return type;
  }

  return 'salon';
}

export default function SalonVisitRequest() {
  const businessType = getBusinessType();
  const businessName = businessNames[businessType];

  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState({
    businessName: '',
    ownerName: '',
    businessLocation: '',
    appointmentDate: '',
    appointmentTime: '',
  });

  const [errorMessage, setErrorMessage] = useState('');

  const [submittedChannel, setSubmittedChannel] =
    useState<SubmissionChannel | null>(null);

  const [lastActionUrl, setLastActionUrl] = useState('');

  // Calculate tomorrow using the user's local date.
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
    const day = String(tomorrow.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  const tomorrow = getTomorrowDate();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));

    setErrorMessage('');
    setSubmittedChannel(null);
  };

  // Include the business category in the enquiry for internal identification.
  const buildVisitMessage = () =>
    [
      'REZ1 BUSINESS PARTNERSHIP ENQUIRY',
      '',
      `Business Category: ${businessName}`,
      `Business Name: ${form.businessName.trim()}`,
      `Owner / Contact Person: ${form.ownerName.trim()}`,
      `Business Location: ${form.businessLocation.trim()}`,
      `Preferred Meeting Date: ${form.appointmentDate}`,
      `Preferred Meeting Time: ${form.appointmentTime}`,
      '',
      'Submitted through the REZ1 website.',
    ].join('\n');

  const sendVisitRequest = (channel: SubmissionChannel) => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return;
    }

    if (form.appointmentDate < tomorrow) {
      setErrorMessage(
        'Please select a meeting date starting from tomorrow.'
      );

      setSubmittedChannel(null);
      return;
    }

    setErrorMessage('');

    const body = buildVisitMessage();

    if (channel === 'whatsapp') {
      const whatsappUrl = buildWhatsAppUrl(body);

      setLastActionUrl(whatsappUrl);
      setSubmittedChannel('whatsapp');
      trackContactClick('partnership_whatsapp');

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const subject = `REZ1 Business Partnership Enquiry - ${form.businessName.trim()} (${businessName})`;

    const mailtoUrl = buildMailtoUrl(subject, body);

    setLastActionUrl(mailtoUrl);
    setSubmittedChannel('email');
    trackContactClick('partnership_email');

    window.location.href = mailtoUrl;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendVisitRequest('email');
  };

  return (
    <>
      <PageMeta
        title="List Your Business on Rez1 | Business Partnership"
        description="Connect your salon, spa or pet care business with REZ1. Meet our team and discover opportunities to showcase your services and reach more customers."
        path="/salon-visit-request"
      />

      <section className="bg-[#F7F3EC] py-16 md:py-24">
        <div className="shell">

          {/* =========================================
              PAGE HEADING
          ========================================= */}

          <ScrollReveal className="mx-auto mb-12 max-w-3xl text-center">
            <p className="eyebrow justify-center">
              <span className="eyebrow-line" aria-hidden />
              REZ1 Business Partnership
            </p>

            <h1 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight text-[#292521]">
              {pageContent.heading}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#91877E] md:text-[17px]">
              {pageContent.description}
            </p>
          </ScrollReveal>

          {/* =========================================
              MAIN CONTENT
          ========================================= */}

          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">

            {/* LEFT SIDE - IMAGE AND CONTENT */}

            <ScrollReveal>
              <div className="overflow-hidden rounded-3xl">
                <ImageReveal
                  asset={images.homeOwnerPreview}
                  aspect="4 / 3"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  zoom={false}
                />
              </div>

              <div className="mt-7">
                <h2 className="text-2xl font-bold text-[#292521]">
                  {pageContent.partnershipTitle}
                </h2>

                <p className="mt-3 text-[15px] leading-relaxed text-[#91877E]">
                  {pageContent.partnershipDescription}
                </p>

                <div className="mt-7 space-y-6">
                  {pageContent.benefits.map((benefit) => (
                    <div
                      key={benefit.title}
                      className="border-l-2 border-[#A3AD91] pl-4"
                    >
                      <h3 className="font-semibold text-[#292521]">
                        {benefit.title}
                      </h3>

                      <p className="mt-1 text-sm leading-relaxed text-[#91877E]">
                        {benefit.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            {/* RIGHT SIDE - ENQUIRY FORM */}

            <ScrollReveal delay={120}>
              <div className="rounded-3xl border border-[#E9E2D8] bg-white p-6 shadow-sm sm:p-9">

                {/* Form Heading */}

                <div className="mb-8">
                  <p className="eyebrow">
                    <span className="eyebrow-line" aria-hidden />
                    Schedule a meeting
                  </p>

                  <h2 className="mt-4 text-2xl font-bold text-[#292521]">
                    Business Details
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-[#91877E]">
                    Share your business details and preferred meeting time.
                    Our team will get an opportunity to understand your
                    business and introduce you to REZ1.
                  </p>
                </div>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >

                  {/* Business Name */}

                  <div>
                    <label
                      htmlFor="businessName"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Business Name *
                    </label>

                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      required
                      value={form.businessName}
                      onChange={handleChange}
                      placeholder="Enter your business name"
                      className="w-full rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />
                  </div>

                  {/* Owner / Contact Person */}

                  <div>
                    <label
                      htmlFor="ownerName"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Owner Name *
                    </label>

                    <input
                      id="ownerName"
                      name="ownerName"
                      type="text"
                      required
                      value={form.ownerName}
                      onChange={handleChange}
                      placeholder="Enter the owner's or contact person's name"
                      className="w-full rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />
                  </div>

                  {/* Business Location */}

                  <div>
                    <label
                      htmlFor="businessLocation"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Business Location *
                    </label>

                    <textarea
                      id="businessLocation"
                      name="businessLocation"
                      required
                      rows={3}
                      value={form.businessLocation}
                      onChange={handleChange}
                      placeholder="Enter your complete business address"
                      className="w-full resize-none rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />
                  </div>

                  {/* Preferred Meeting Date */}

                  <div>
                    <label
                      htmlFor="appointmentDate"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Preferred Meeting Date *
                    </label>

                    <input
                      id="appointmentDate"
                      name="appointmentDate"
                      type="date"
                      required
                      min={tomorrow}
                      value={form.appointmentDate}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />

                    <p className="mt-3 rounded-xl bg-[#EEF0E7] px-4 py-3 text-sm leading-relaxed text-[#665E54]">
                      Please select a meeting date starting from tomorrow.
                      Same-day meetings are not available.
                    </p>
                  </div>

                  {/* Preferred Meeting Time */}

                  <div>
                    <label
                      htmlFor="appointmentTime"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Preferred Meeting Time *
                    </label>

                    <input
                      id="appointmentTime"
                      name="appointmentTime"
                      type="time"
                      required
                      value={form.appointmentTime}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />
                  </div>

                  {/* Submit Buttons */}

                  <div className="grid gap-3 pt-1 sm:grid-cols-2">

                    {/* Email */}

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#292521] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#3A342E]"
                    >
                      <Mail size={16} aria-hidden />
                      Send via Email
                    </button>

                    {/* WhatsApp */}

                    <button
                      type="button"
                      onClick={() => sendVisitRequest('whatsapp')}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#241C19] transition hover:bg-[#1EBE5D]"
                    >
                      <WhatsAppIcon size={17} />
                      Send via WhatsApp
                    </button>

                  </div>

                  {/* Error Message */}

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#FDF2EE] p-4 text-sm leading-relaxed text-[#A9684F]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  {/* Submission Status */}

                  {submittedChannel && (
                    <p
                      role="status"
                      className="rounded-xl bg-[#EEF0E7] p-4 text-sm leading-relaxed text-[#292521]"
                    >
                      {submittedChannel === 'whatsapp' ? (
                        <>
                          Opening WhatsApp to send your business enquiry to{' '}
                          <span className="font-semibold">
                            {WHATSAPP_DISPLAY}
                          </span>
                          .{' '}

                          <a
                            href={lastActionUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold underline hover:text-[#665E54]"
                          >
                            Open WhatsApp again
                          </a>
                        </>
                      ) : (
                        <>
                          Opening your email app to send your business
                          enquiry to{' '}
                          <span className="font-semibold">
                            {CONTACT_EMAIL}
                          </span>
                          .{' '}

                          <a
                            href={lastActionUrl}
                            className="font-semibold underline hover:text-[#665E54]"
                          >
                            Click here if it didn't open
                          </a>
                        </>
                      )}
                    </p>
                  )}

                </form>
              </div>
            </ScrollReveal>

          </div>
        </div>
      </section>
    </>
  );
}