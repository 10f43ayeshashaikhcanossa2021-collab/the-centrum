import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { SplitHeadline } from './SplitHeadline';
import { FingerprintMark } from './FingerprintBackdrop';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumb?: { label: string; to?: string }[];
  actions?: React.ReactNode;
  maxWidthClass?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
  actions,
  maxWidthClass = 'max-w-[1380px]',
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative py-20 sm:py-28 bg-[#0B0907] text-[#FAF6F1] overflow-hidden border-b border-[#C49B66]/20">
      {/* Subtle architectural champagne radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,155,102,0.16),transparent_58%)]"
      />
      <FingerprintMark
        variant={9}
        surface="dark"
        rotation={-16}
        parallaxY={0}
        className="absolute -left-16 -bottom-14 w-48 h-60 sm:w-60 sm:h-72"
      />
      <FingerprintMark
        variant={12}
        surface="dark"
        rotation={-8}
        parallaxY={0}
        opacityClassName="opacity-[0.14]"
        className="hidden md:block absolute right-[24%] -top-16 w-44 h-56"
      />
      <FingerprintMark
        variant={3}
        surface="dark"
        rotation={12}
        parallaxY={0}
        className="absolute -right-12 top-1/2 -translate-y-1/2 w-52 h-64 sm:w-64 sm:h-80"
      />
      <div className={`relative z-10 ${maxWidthClass} mx-auto px-6 sm:px-8`}>
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#FAF6F1]/60 mb-6">
            <Link to="/" className="hover:text-[#E5CFAF] transition-colors">
              Home
            </Link>
            {breadcrumb.map((item) => (
              <React.Fragment key={item.label}>
                <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
                {item.to ? (
                  <Link to={item.to} className="hover:text-[#E5CFAF] transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#E5CFAF]">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-[11px] tracking-[0.28em] uppercase text-[#C49B66] mb-3">{eyebrow}</p>
          <SplitHeadline
            as="h1"
            immediate
            segments={[{ text: title }]}
            className="text-4xl sm:text-6xl max-w-4xl leading-[1.06] text-[#FAF6F1]"
          />
          {description && (
            <p className="mt-5 text-base text-[#FAF6F1]/78 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
          {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
};
