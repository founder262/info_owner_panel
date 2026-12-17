import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '@/components/SectionHeading';
import ScrollReveal from '@/components/ScrollReveal';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: 'What is Rez1 and what is Rez1 Info?',
    answer:
      'REZ1 is an online discovery and booking platform connecting customers with participating salons, spas and pet care businesses. Rez1 Info (info.rez1.in) is the official informational website explaining how the platform works and how customers and business owners benefit.',
  },
  {
    question: 'How does Rez1 work for customers?',
    answer:
      'Customers can discover participating businesses, explore dedicated profiles and listed services, view available appointment options, and arrange bookings that fit their schedule.',
  },
  {
    question: 'What salon and care categories are available on Rez1?',
    answer:
      "REZ1 covers men's salon services, women's salon services, unisex salon services, spa and wellness treatments, and pet grooming and care services.",
  },
  {
    question: 'Does Rez1 support spa and wellness services?',
    answer:
      'Yes. Customers can explore participating spas and wellness treatments, while spa owners can showcase their facilities, treatments and special offers on REZ1.',
  },
  {
    question: 'Does Rez1 support pet grooming and pet care businesses?',
    answer:
      'Yes. Pet owners can discover participating pet grooming and care providers, and pet care business owners can build their digital presence and present their services on REZ1.',
  },
  {
    question: 'How can salon and business owners benefit from Rez1?',
    answer:
      'Business owners can establish a dedicated digital profile, present their services and space clearly, advertise their business, and share exclusive offers with customers browsing the REZ1 platform.',
  },
  {
    question: 'How can a salon, spa or pet care business get started with Rez1?',
    answer:
      'Business owners can request an introductory meeting through the Business Partnership page or reach out directly via the Contact page to explore listing and promotional options.',
  },
];

export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section bg-ivory">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="Common questions about Rez1."
              description="Clear answers about how the REZ1 platform works for customers and salon, spa and pet care business owners."
            />
          </div>

          <ScrollReveal className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div
                  key={item.question}
                  className="rounded-2xl bg-white ring-1 ring-espresso/10 transition-shadow duration-300 hover:shadow-[0_12px_36px_rgba(36,28,25,0.06)]"
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-[15.5px] font-bold text-ink md:text-[16.5px]"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        size={18}
                        aria-hidden
                        className={`shrink-0 text-terracotta transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-6 pb-5 pt-0 text-[14.5px] leading-relaxed text-taupe"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
