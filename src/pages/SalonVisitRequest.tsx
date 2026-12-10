import { useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import PageMeta from '@/components/PageMeta';
import ScrollReveal from '@/components/ScrollReveal';
import ImageReveal from '@/components/ImageReveal';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { images } from '@/images';
import {
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY,
  buildMailtoUrl,
  buildWhatsAppUrl,
  type SubmissionChannel,
} from '@/utils/contact';

export default function SalonVisitRequest() {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    salonName: '',
    ownerName: '',
    salonLocation: '',
    appointmentDate: '',
    appointmentTime: '',
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [submittedChannel, setSubmittedChannel] = useState<SubmissionChannel | null>(null);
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
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
    setErrorMessage('');
    setSubmittedChannel(null);
  };

  const buildVisitMessage = () =>
    [
      'Salon Visit Request',
      '',
      `Salon Name: ${form.salonName.trim()}`,
      `Owner Name: ${form.ownerName.trim()}`,
      `Salon Location: ${form.salonLocation.trim()}`,
      `Preferred Date: ${form.appointmentDate}`,
      `Preferred Time: ${form.appointmentTime}`,
    ].join('\n');

  const sendVisitRequest = (channel: SubmissionChannel) => {
    if (formRef.current && !formRef.current.reportValidity()) {
      return;
    }

    if (form.appointmentDate < tomorrow) {
      setErrorMessage('Please select an appointment date starting from tomorrow.');
      setSubmittedChannel(null);
      return;
    }

    setErrorMessage('');
    const body = buildVisitMessage();

    if (channel === 'whatsapp') {
      const whatsappUrl = buildWhatsAppUrl(body);
      setLastActionUrl(whatsappUrl);
      setSubmittedChannel('whatsapp');
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const subject = `Salon Visit Request - ${form.salonName.trim()}`;
    const mailtoUrl = buildMailtoUrl(subject, body);
    setLastActionUrl(mailtoUrl);
    setSubmittedChannel('email');
    window.location.href = mailtoUrl;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendVisitRequest('email');
  };

  return (
    <>
      <PageMeta
        title="List & Promote Your Salon - REZ1"
        description="Meet the REZ1 team, list your salon, explore advertising opportunities and share special offers with customers through the REZ1 platform."
        path="/salon-visit-request"
      />

      <section className="bg-[#F7F3EC] py-16 md:py-24">
        <div className="shell">

          {/* Page heading */}
          <ScrollReveal className="mx-auto mb-12 max-w-3xl text-center">
            <p className="eyebrow justify-center">
              <span className="eyebrow-line" aria-hidden />
              REZ1 Salon Partnership
            </p>

            <h1 className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-bold leading-tight text-[#292521]">
              Let's grow your salon with REZ1.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#91877E] md:text-[17px]">
              Meet our team in person and discover how your salon can become
              part of the REZ1 platform. From creating your salon's digital
              presence to promoting your business through advertisements
              and special offers, we'll help you understand the opportunities
              available through REZ1.
            </p>
          </ScrollReveal>

          {/* Main content */}
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">

            {/* Image and supporting content - image unchanged */}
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
                  More than a salon listing.
                </h2>

                <p className="mt-3 text-[15px] leading-relaxed text-[#91877E]">
                  Our team will visit your salon to introduce REZ1 and
                  explain how your business can connect with customers
                  through the platform.
                </p>

                <div className="mt-6 space-y-5">

                  {/* Salon listing */}
                  <div>
                    <h3 className="font-semibold text-[#292521]">
                      Get your salon discovered.
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#91877E]">
                      Present your salon, showcase your services and make
                      your business easier for customers to discover.
                    </p>
                  </div>

                  {/* Advertisements */}
                  <div>
                    <h3 className="font-semibold text-[#292521]">
                      Advertise your salon.
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#91877E]">
                      Explore opportunities to run salon advertisements
                      through the REZ1 Owner Panel and reach customers
                      browsing the Customer Panel.
                    </p>
                  </div>

                  {/* Special offers */}
                  <div>
                    <h3 className="font-semibold text-[#292521]">
                      Share special offers.
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#91877E]">
                      Learn how to create promotional offers through your
                      Owner Panel and share them with potential customers
                      on REZ1.
                    </p>
                  </div>

                </div>
              </div>
            </ScrollReveal>

            {/* Appointment form - unchanged */}
            <ScrollReveal delay={120}>
              <div className="rounded-3xl border border-[#E9E2D8] bg-white p-6 shadow-sm sm:p-9">

                <div className="mb-8">
                  <p className="eyebrow">
                    <span className="eyebrow-line" aria-hidden />
                    Schedule a meeting
                  </p>

                  <h2 className="mt-4 text-2xl font-bold text-[#292521]">
                    Salon visit details
                  </h2>

                  <p className="mt-2 text-sm text-[#91877E]">
                    Enter your salon details and preferred appointment slot
                    for our team to visit.
                  </p>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">

                  {/* Salon name */}
                  <div>
                    <label
                      htmlFor="salonName"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Salon Name *
                    </label>

                    <input
                      id="salonName"
                      name="salonName"
                      type="text"
                      required
                      value={form.salonName}
                      onChange={handleChange}
                      placeholder="Enter your salon name"
                      className="w-full rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />
                  </div>

                  {/* Owner name */}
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
                      placeholder="Enter the owner's name"
                      className="w-full rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />
                  </div>

                  {/* Salon location */}
                  <div>
                    <label
                      htmlFor="salonLocation"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Salon Location *
                    </label>

                    <textarea
                      id="salonLocation"
                      name="salonLocation"
                      required
                      rows={3}
                      value={form.salonLocation}
                      onChange={handleChange}
                      placeholder="Enter your complete salon address"
                      className="w-full resize-none rounded-xl border border-[#E5DED5] bg-[#FDFCF9] px-4 py-3 text-sm text-[#292521] outline-none transition focus:border-[#A3AD91] focus:ring-2 focus:ring-[#A3AD91]/20"
                    />
                  </div>

                  {/* Appointment date */}
                  <div>
                    <label
                      htmlFor="appointmentDate"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Preferred Appointment Date *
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
                      Appointments can be booked from tomorrow onwards.
                      Same-day bookings are not available.
                    </p>
                  </div>

                  {/* Appointment time */}
                  <div>
                    <label
                      htmlFor="appointmentTime"
                      className="mb-2 block text-sm font-semibold text-[#292521]"
                    >
                      Preferred Appointment Time *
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

                  {/* Submit */}
                  <div className="grid gap-3 pt-1 sm:grid-cols-2">
                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#292521] px-6 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-[#3A342E]"
                    >
                      <Mail size={16} aria-hidden />
                      Send via Email
                    </button>

                    <button
                      type="button"
                      onClick={() => sendVisitRequest('whatsapp')}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#241C19] transition hover:bg-[#1EBE5D]"
                    >
                      <WhatsAppIcon size={17} />
                      Send via WhatsApp
                    </button>
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#FDF2EE] p-4 text-sm leading-relaxed text-[#A9684F]"
                    >
                      {errorMessage}
                    </p>
                  )}

                  {submittedChannel && (
                    <p
                      role="status"
                      className="rounded-xl bg-[#EEF0E7] p-4 text-sm leading-relaxed text-[#292521]"
                    >
                      {submittedChannel === 'whatsapp' ? (
                        <>
                          Opening WhatsApp to send your salon visit request to{' '}
                          <span className="font-semibold">{WHATSAPP_DISPLAY}</span>.{' '}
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
                          Opening your email app to send your salon visit request to{' '}
                          <span className="font-semibold">{CONTACT_EMAIL}</span>.{' '}
                          <a
                            href={lastActionUrl}
                            className="font-semibold underline hover:text-[#665E54]"
                          >
                            Click here if it didn&apos;t open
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