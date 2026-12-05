import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HOTEL_INFO, IMAGES } from '../data/hotelData';
import { EditorialImage } from '../components/EditorialImage';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { TiltCard } from '../components/TiltCard';

const WELLNESS_PILLARS = [
  {
    index: '01',
    title: 'Elysium Spa Therapies',
    subtitle: 'Traditional Techniques & Modern Therapies',
    description:
      'Step into Elysium for rejuvenating facials, therapeutic massages, and signature bodywork blending traditional techniques with natural products for holistic balance of mind, body, and spirit.',
    image: IMAGES.spaDetail,
  },
  {
    index: '02',
    title: 'Full-Service Beauty Salon',
    subtitle: 'Hair Styling, Manicures & Personal Care',
    description:
      'Discover complete personal care inside our exclusive salon—featuring hair styling, manicures, and grooming treatments crafted to leave you refreshed and radiant.',
    image: IMAGES.elysiumSpa,
  },
  {
    index: '03',
    title: 'State-of-the-Art Fitness Centre',
    subtitle: 'Strength, Conditioning & Cardio Studio',
    description:
      'Outfitted with modern cardiovascular machines and a comprehensive selection of weights in a spacious studio tailored for luxury workout routines.',
    image: IMAGES.gymInterior,
  },
  {
    index: '04',
    title: 'Yoga & Meditation Sanctuary',
    subtitle: 'Breathwork & Seasoned Guidance',
    description:
      'A serene dedicated yoga pavilion led by seasoned instructors where mindful breathing and ancient postures harmonize physical health with quiet stillness.',
    image: IMAGES.yogaSanctuary,
  },
];

export const WellnessPage: React.FC = () => {
  useDocumentMeta({
    title: 'Elysium Wellness Centre & Spa – The Centrum, Lucknow',
    description:
      'Rejuvenate at Elysium Wellness Centre at The Centrum, Lucknow. Experience spa therapies, holistic wellness, modern fitness, and yoga.',
  });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('Spa Treatments & Therapies');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please enter your name, email address, and phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="pt-16 sm:pt-20">
      <PageHero
        eyebrow="Elysium Wellness Centre"
        title="A Quiet Sanctuary for Spa, Fitness & Yoga"
        description="Named Elysium, the property’s dedicated wellness centre brings together restorative spa therapies, fitness conditioning, and yoga within a calm architectural retreat."
        breadcrumb={[{ label: 'Elysium Wellness' }]}
      />

      <section className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <EditorialImage
              src={IMAGES.elysiumSpa}
              alt="Elysium Wellness Centre interior with reflection pool and limestone walls"
              className="aspect-[4/3] border border-[#E4D8CA]"
              priority
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 space-y-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C]">
              Rejuvenation & Stillness
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#341F12]">
              Designed for Restorative Balance
            </h2>
            <p className="text-base text-[#685243] leading-relaxed">
              Stepping into Elysium feels markedly removed from the pace of the city outside. Natural
              stone textures, softly diffused lighting, and tranquil water elements frame an
              atmosphere built around calm recovery.
            </p>
            <div className="bg-[#F1EAE1] border border-[#E4D8CA] p-5 space-y-2 text-xs text-[#241811]">
              <div className="flex items-center gap-2 font-medium text-[#341F12]">
                <Clock className="w-4 h-4 text-[#70421C]" />
                <span>Operating Hours: Monday – Sunday · 07:00 AM – 07:00 PM</span>
              </div>
              <p className="text-[#685243]">
                Treatments & pricing available on request. Pool, gym, and spa facilities are open to
                guests aged 16+ (guests 15 and under must be accompanied by an adult guardian).
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-4">
              <a
                href="#wellness-enquiry"
                className="px-6 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
              >
                Enquire with Elysium
              </a>
              <Link
                to="/amenities"
                className="px-6 py-3 border border-[#341F12] text-[#341F12] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#F1EAE1] transition-colors"
              >
                Pool & Recreation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Individual Sections: Spa, Salon, Fitness, Yoga */}
      <section className="py-16 sm:py-24 bg-[#F1EAE1] border-y border-[#E4D8CA]">
        <div className="max-w-[1380px] mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {WELLNESS_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.05}>
                <TiltCard className="bg-[#FAF6F1] border border-[#E4D8CA] overflow-hidden h-full flex flex-col group">
                  <div className="overflow-hidden aspect-[16/9] border-b border-[#E4D8CA]">
                    <EditorialImage
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-8 sm:p-10 flex-1">
                    <div className="text-xs tracking-[0.2em] text-[#70421C] mb-3 tabular-nums">
                      {pillar.index}.
                    </div>
                    <h2 className="font-serif text-3xl text-[#341F12]">{pillar.title}</h2>
                    <p className="text-xs uppercase tracking-wider text-[#685243] mt-1 mb-4">
                      {pillar.subtitle}
                    </p>
                    <p className="text-sm text-[#685243] leading-relaxed">{pillar.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Wellness Enquiry Form */}
      <section id="wellness-enquiry" className="py-16 sm:py-24 bg-[#FAF6F1]">
        <div className="max-w-[780px] mx-auto px-6 sm:px-8">
          <div className="bg-white border border-[#E4D8CA] p-8 sm:p-12">
            <p className="text-xs tracking-[0.22em] uppercase text-[#70421C] mb-2">
              Spa & Fitness Desk
            </p>
            <h2 className="font-serif text-3xl text-[#341F12]">Elysium Wellness Enquiry</h2>
            <p className="text-sm text-[#685243] mt-2 mb-6">
              Request current therapy schedules, yoga sessions, or wellness consultations directly
              from our team.
            </p>

            {submitted ? (
              <div className="p-6 bg-[#F1EAE1] border border-[#E4D8CA] text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#341F12] mx-auto" />
                <h3 className="font-serif text-2xl text-[#341F12]">Enquiry Recorded</h3>
                <p className="text-sm text-[#685243]">
                  Thank you, {name}. Your wellness enquiry ({interest}) has been prepared. You may
                  also contact the hotel directly on {HOTEL_INFO.contact.generalPhone}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs uppercase tracking-widest text-[#341F12] underline"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 text-red-900 text-xs"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="well-name" className="block text-xs font-medium mb-1">
                      Full Name *
                    </label>
                    <input
                      id="well-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="well-email" className="block text-xs font-medium mb-1">
                      Email Address *
                    </label>
                    <input
                      id="well-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="well-phone" className="block text-xs font-medium mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="well-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="well-interest" className="block text-xs font-medium mb-1">
                      Area of Interest
                    </label>
                    <select
                      id="well-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm bg-white focus:outline-none focus:border-[#341F12]"
                    >
                      <option>Spa Treatments & Therapies</option>
                      <option>Fitness Centre</option>
                      <option>Yoga & Mindfulness</option>
                      <option>General Wellness Enquiry</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="well-message" className="block text-xs font-medium mb-1">
                    Notes or Preferred Dates
                  </label>
                  <textarea
                    id="well-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-[#E4D8CA] text-sm focus:outline-none focus:border-[#341F12]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <a
                    href={`tel:${HOTEL_INFO.contact.generalTel}`}
                    className="inline-flex items-center gap-2 text-xs text-[#341F12] font-medium"
                  >
                    <Phone className="w-3.5 h-3.5" /> {HOTEL_INFO.contact.generalPhone}
                  </a>
                  <button
                    type="submit"
                    className="px-7 py-3 bg-[#341F12] text-[#FAF6F1] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#1F1108] transition-colors"
                  >
                    Send Wellness Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
