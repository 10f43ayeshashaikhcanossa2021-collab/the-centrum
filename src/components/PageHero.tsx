import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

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
    <section className="relative py-16 sm:py-24 bg-[#341F12] text-[#FAF6F1] overflow-hidden border-b border-white/10">
      {/* Subtle architectural warmth vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(213,181,150,0.14),transparent_55%)]"
      />
      <div className={`relative z-10 ${maxWidthClass} mx-auto px-6 sm:px-8`}>
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#FAF6F1]/65 mb-6">
            <Link to="/" className="hover:text-[#D5B596] transition-colors">
              Home
            </Link>
            {breadcrumb.map((item) => (
              <React.Fragment key={item.label}>
                <ChevronRight className="w-3 h-3 opacity-60 shrink-0" />
                {item.to ? (
                  <Link to={item.to} className="hover:text-[#D5B596] transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#D5B596]">{item.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="text-xs tracking-[0.26em] uppercase text-[#D5B596] mb-3">{eyebrow}</p>
          <h1 className="font-serif text-4xl sm:text-6xl max-w-4xl leading-[1.08] font-normal">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base text-[#FAF6F1]/80 max-w-2xl leading-relaxed">
              {description}
            </p>
          )}
          {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
        </motion.div>
      </div>
    </section>
  );
};
