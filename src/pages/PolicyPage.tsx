import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO, HOTEL_POLICIES } from '../data/hotelData';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

interface PolicyPageProps {
  type: 'privacy' | 'terms' | 'refund';
}

const POLICY_META = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Data Protection Summary, GDPR Alignment & Guest Confidentiality',
    sections: HOTEL_POLICIES.privacy,
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: `Official Check-in (${HOTEL_INFO.checkInTime}), Check-out (${HOTEL_INFO.checkOutTime}) & Property Policies`,
    sections: HOTEL_POLICIES.terms,
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    subtitle: 'Reservation Guarantees, Cancellation Windows & Refund Timelines',
    sections: HOTEL_POLICIES.refund,
  },
};

export const PolicyPage: React.FC<PolicyPageProps> = ({ type }) => {
  const data = POLICY_META[type];

  useDocumentMeta({
    title: `${data.title} – The Centrum, Lucknow`,
    description: `${data.title} and official hospitality policies for The Centrum, Lucknow (${HOTEL_INFO.entityName}).`,
  });

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow={`Official Hotel Policies · ${HOTEL_INFO.entityName}`}
        title={data.title}
        description={data.subtitle}
        breadcrumb={[{ label: data.title }]}
        maxWidthClass="max-w-[960px]"
      />

      <section className="py-16 bg-[#FAF6F1]">
        <div className="max-w-[960px] mx-auto px-6 sm:px-8 space-y-10">
          {data.sections.map((section, idx) => (
            <Reveal key={section.heading} delay={idx * 0.04}>
              <div className="pb-8 border-b border-[#E4D8CA]">
                <h2 className="font-serif text-2xl text-[#341F12] mb-3">{section.heading}</h2>
                <p className="text-sm text-[#685243] leading-relaxed">{section.body}</p>
              </div>
            </Reveal>
          ))}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact-us"
              className="inline-block px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] hover:bg-[#1F1108] transition-colors"
            >
              Contact the Hotel
            </Link>
            <a
              href={`mailto:${HOTEL_INFO.contact.reservationEmail}`}
              className="inline-block px-6 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] hover:bg-[#F1EAE1] transition-colors"
            >
              Email Reservations
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
