import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/propertiesData';
import { PropertyImage } from './PropertyImage';

interface HeroSectionProps {
  onPrimaryCta: () => void;
}

export function HeroSection({ onPrimaryCta }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      aria-label="Featured showcase"
      className="relative w-full h-[400px] sm:h-[460px] lg:h-[540px] overflow-hidden bg-slate-900"
    >
      {/* Background slides */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            index === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <PropertyImage
            src={slide.image}
            alt={slide.alt}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65"
            aria-hidden="true"
          />
        </div>
      ))}

      {/* Centered Hero Copy */}
      <div className="relative z-10 h-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center justify-center text-center">
        <p className="text-xs sm:text-sm font-medium text-white/90 tracking-wide mb-2.5 max-w-lg text-balance">
          {current.kicker}
        </p>

        <h1
          className="font-display font-bold text-white tracking-tight text-balance leading-[1.08] mb-3"
          style={{ fontSize: 'clamp(2.25rem, 5vw, 3.75rem)' }}
        >
          {current.headlineStart}
          <span className="text-[#8CE02C]">{current.headlineAccent}</span>
        </h1>

        <p className="text-sm sm:text-base text-white/90 max-w-xl mb-6 text-balance">
          {current.subtext}
        </p>

        <button
          type="button"
          onClick={onPrimaryCta}
          className="inline-flex items-center justify-center px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#79B928] hover:bg-[#679f20] rounded-md shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          {current.ctaLabel}
        </button>
      </div>

      {/* Prev / Next arrows (desktop & tablet) */}
      <button
        type="button"
        onClick={() =>
          setActiveSlide(
            (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
          )
        }
        aria-label="Previous hero slide"
        className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
        aria-label="Next hero slide"
        className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {HERO_SLIDES.map((slide, idx) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`Show slide ${idx + 1}`}
            aria-current={idx === activeSlide}
            className={`h-2.5 rounded-full transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              idx === activeSlide
                ? 'w-7 bg-[#79B928]'
                : 'w-2.5 bg-white/60 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
