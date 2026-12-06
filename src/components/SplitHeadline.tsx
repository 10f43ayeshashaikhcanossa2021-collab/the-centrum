import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface HeadlineSegment {
  text: string;
  italic?: boolean;
  className?: string;
}

interface SplitHeadlineProps {
  segments: HeadlineSegment[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  delay?: number;
  immediate?: boolean;
  start?: string;
}

export const SplitHeadline: React.FC<SplitHeadlineProps> = ({
  segments,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
  start = 'top 86%',
}) => {
  const rootRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = el.querySelectorAll<HTMLElement>('[data-split-word]');
    if (!words.length) return;

    if (prefersReduced) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const animVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.045,
        delay,
        ease: 'power3.out',
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start,
          once: true,
        };
      }

      gsap.fromTo(
        words,
        { yPercent: 112, opacity: 0 },
        animVars
      );

      if (!immediate) {
        gsap.fromTo(
          el,
          { letterSpacing: '0.022em' },
          {
            letterSpacing: '0em',
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
            },
          }
        );
      } else {
        gsap.fromTo(
          el,
          { letterSpacing: '0.025em' },
          { letterSpacing: '0em', duration: 1.15, delay, ease: 'power3.out' }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, [delay, immediate, start]);

  return (
    <Tag ref={rootRef} className={`font-serif font-normal ${className}`}>
      {segments.map((segment, segIdx) => {
        const words = segment.text.split(' ');
        return words.map((word, wordIdx) => (
          <React.Fragment key={`${segIdx}-${wordIdx}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
              <span
                data-split-word
                className={`inline-block will-change-transform ${
                  segment.italic ? 'italic' : ''
                } ${segment.className ?? ''}`}
              >
                {word}
              </span>
            </span>
            {(wordIdx < words.length - 1 || segIdx < segments.length - 1) && ' '}
          </React.Fragment>
        ));
      })}
    </Tag>
  );
};
