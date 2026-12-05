import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ items }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E4D8CA] border-y border-[#E4D8CA]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left group focus-visible:outline-2 focus-visible:outline-[#341F12]"
            >
              <span className="font-serif text-lg sm:text-xl text-[#241811] group-hover:text-[#341F12] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-[#70421C] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm text-[#685243] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
