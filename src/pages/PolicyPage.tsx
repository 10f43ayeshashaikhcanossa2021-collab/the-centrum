import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO } from '../data/hotelData';

interface PolicyPageProps {
  type: 'privacy' | 'terms' | 'refund';
}

const POLICY_COPY = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Guest Data Stewardship & Enquiry Privacy',
    sections: [
      {
        heading: 'Information Collected Through Enquiries',
        body: 'When you submit a reservation, dining, wellness, or banquet enquiry on this website, contact details such as your name, email address, phone number, and preferred dates are collected solely to facilitate communication with The Centrum, Lucknow (Anahita Hospitality LLP).',
      },
      {
        heading: 'Third-Party Booking Portals',
        body: 'Direct room reservations and payment transactions are governed by the privacy notice of the official The Centrum booking engine at thecentrum.in when accessed externally.',
      },
      {
        heading: 'Contact for Privacy Requests',
        body: `For inquiries regarding guest records or data requests, please reach out to ${HOTEL_INFO.contact.reservationEmail} or call ${HOTEL_INFO.contact.generalPhone}.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Website & Hospitality Enquiry Terms',
    sections: [
      {
        heading: 'Enquiry & Concept Disclaimer',
        body: 'Forms within this concept presentation operate as enquiry demonstrations and do not constitute a confirmed reservation until explicitly verified by The Centrum reservations desk or official booking provider.',
      },
      {
        heading: 'Rates & Facility Availability',
        body: 'Room rates, dining hours, recreational facilities, and event packages are subject to seasonal availability and official hotel confirmation.',
      },
      {
        heading: 'Property Entity',
        body: `${HOTEL_INFO.fullName} is operated by ${HOTEL_INFO.entityName} at ${HOTEL_INFO.address.line2}, ${HOTEL_INFO.address.cityStatePin}.`,
      },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    subtitle: 'Reservation & Banquet Modifications',
    sections: [
      {
        heading: 'Room Reservations',
        body: 'Cancellation deadlines, modification windows, and refund eligibility depend upon the specific rate plan or seasonal package selected at the time of booking via the official reservation portal.',
      },
      {
        heading: 'Weddings & Banquet Bookings',
        body: `Banquet advances, date rescheduling, and cancellation terms are governed by the signed event contract executed with the banquet sales team (${HOTEL_INFO.contact.banquetEmail}).`,
      },
      {
        heading: 'Assistance',
        body: `To modify or cancel an existing booking, please contact Reservations on ${HOTEL_INFO.contact.reservationMobile} or ${HOTEL_INFO.contact.generalPhone}.`,
      },
    ],
  },
};

export const PolicyPage: React.FC<PolicyPageProps> = ({ type }) => {
  const data = POLICY_COPY[type];

  useDocumentMeta({
    title: `${data.title} – The Centrum, Lucknow`,
    description: `${data.title} and hospitality terms for The Centrum, Lucknow.`,
  });

  return (
    <div className="pt-20">
      <section className="py-16 bg-[#341F12] text-[#FAF6F1]">
        <div className="max-w-[960px] mx-auto px-6 sm:px-8">
          <p className="text-xs tracking-[0.24em] uppercase text-[#D5B596] mb-2">
            Hospitality Policies
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl">{data.title}</h1>
          <p className="mt-3 text-sm text-[#FAF6F1]/80">{data.subtitle}</p>
        </div>
      </section>

      <section className="py-16 bg-[#FAF6F1]">
        <div className="max-w-[960px] mx-auto px-6 sm:px-8 space-y-10">
          {data.sections.map((section) => (
            <div key={section.heading} className="pb-8 border-b border-[#E4D8CA]">
              <h2 className="font-serif text-2xl text-[#341F12] mb-3">{section.heading}</h2>
              <p className="text-sm text-[#685243] leading-relaxed">{section.body}</p>
            </div>
          ))}
          <div>
            <Link
              to="/contact-us"
              className="inline-block px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em]"
            >
              Contact the Hotel
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
