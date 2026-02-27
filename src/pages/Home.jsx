import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BRAND,
  STORY,
  WHAT_WE_HAVE,
  HERO_IMAGE,
  PASTRY_IMAGE,
  FINDUS_IMAGE,
  HOURS,
  getMapsEmbedUrl,
} from '../data/brand';

function CoziLogo({ size = 'md' }) {
  const isLarge = size === 'lg';
  return (
    <div className="flex items-center gap-2">
      <svg className={`${isLarge ? 'w-6 h-6' : 'w-5 h-5'} text-[#8A451E] shrink-0`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C10 2 8 4 8 6c0 2 2 4 4 4s4-2 4-4c0-2-2-4-4-4zm-2 6c-2 0-4 2-4 4v2h2v-2c0-1 .8-2 2-2h4c1.2 0 2 1 2 2v2h2v-2c0-2-2-4-4-4h-4z" />
      </svg>
      <span className={`font-display font-semibold text-[#8A451E] ${isLarge ? 'text-2xl' : 'text-xl'}`}>COZI</span>
      <svg className={`${isLarge ? 'w-5 h-5' : 'w-4 h-4'} text-[#8A451E] shrink-0`} viewBox="0 0 24 24" fill="currentColor">
        <path d="M20 9V7c0-1.1-.9-2-2-2h-3c0-1.66-1.34-3-3-3S9 3.34 9 5H6c-1.1 0-2 .9-2 2v2c-1.66 0-3 1.34-3 3s1.34 3 3 3v4c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-4c1.66 0 3-1.34 3-3s-1.34-3-3-3zm-2 10H6V7h12v12z" />
      </svg>
      <span className={`font-display font-semibold text-[#8A451E] ${isLarge ? 'text-2xl' : 'text-xl'}`}>CAFE</span>
    </div>
  );
}

function FindUsLogo() {
  return (
    <div className="flex items-baseline font-script">
      <span className="font-bold text-3xl text-[#8A451E]">Coz</span>
      <span className="relative inline-block w-4 h-8">
        <span className="absolute bottom-0 left-0 font-bold text-3xl text-[#8A451E]">i</span>
        <svg className="absolute -top-1 left-0 w-5 h-5 text-[#8A451E]" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M6 6h10c.55 0 1 .45 1 1v8c0 .55-.45 1-1 1H6c-.55 0-1-.45-1-1V7c0-.55.45-1 1-1z" fill="#F5F0E8" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="11" cy="11" r="1" fill="currentColor" />
          <path d="M9 11h4" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
        </svg>
      </span>
      <span className="font-body font-bold text-2xl text-[#8A451E] uppercase tracking-tight ml-2">CAFE</span>
    </div>
  );
}

// Our Story illustrations
function CroissantIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 80" fill="none" aria-hidden>
      <path
        d="M60 10 C35 25, 15 45, 20 65 C28 72, 50 75, 65 60 C80 45, 95 30, 90 15 C85 8, 72 5, 60 10 Z"
        fill="#D4A574"
        stroke="#B8860B"
        strokeWidth="1.5"
      />
      <path d="M45 35 Q60 30 75 38" stroke="#C4956A" strokeWidth="1" fill="none" opacity="0.8" />
      <path d="M50 45 Q62 40 78 48" stroke="#C4956A" strokeWidth="0.8" fill="none" opacity="0.6" />
      <path d="M42 55 Q58 50 72 58" stroke="#C4956A" strokeWidth="0.8" fill="none" opacity="0.6" />
    </svg>
  );
}

function CoffeeMugIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 120" fill="none" aria-hidden>
      <path
        d="M25 25 L25 75 Q25 90, 45 90 L65 90 Q85 90, 85 75 L85 25 Z"
        fill="#F5F0E8"
        stroke="#8A451E"
        strokeWidth="2"
      />
      <path d="M85 50 L105 50 L105 60 L85 60 Z" fill="#8A451E" stroke="#8A451E" strokeWidth="1" />
      <circle cx="50" cy="45" r="4" fill="#8A451E" />
      <circle cx="60" cy="45" r="4" fill="#8A451E" />
      <path d="M45 55 Q55 62 65 55" stroke="#8A451E" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M28 92 L32 108 L48 108 L52 92" stroke="#8A451E" strokeWidth="1" fill="none" />
      <path d="M58 92 L62 108 L78 108 L82 92" stroke="#8A451E" strokeWidth="1" fill="none" />
      <path d="M38 18 L42 8" stroke="#8A451E" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M55 12 L55 2" stroke="#8A451E" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M72 18 L68 8" stroke="#8A451E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BaguetteIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 50 140" fill="none" aria-hidden>
      <ellipse cx="25" cy="70" rx="14" ry="60" fill="#D4A574" stroke="#8A451E" strokeWidth="1.5" />
      <path d="M12 25 Q25 22, 38 25" stroke="#8A451E" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M14 45 Q25 42, 36 45" stroke="#8A451E" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <path d="M14 70 Q25 67, 36 70" stroke="#8A451E" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <path d="M14 95 Q25 92, 36 95" stroke="#8A451E" strokeWidth="0.8" fill="none" strokeLinecap="round" />
      <path d="M12 115 Q25 118, 38 115" stroke="#8A451E" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const whatWeHave = useMemo(() => WHAT_WE_HAVE, []);

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex flex-col justify-center">
        <img
          src={HERO_IMAGE}
          alt="Cozi Cafe interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-brown/40" />
        <div className="relative z-10 text-center px-6 py-20 md:py-28">
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
            {BRAND.name}
          </h1>
          <p className="font-body text-lg sm:text-xl md:text-2xl text-white/95 max-w-2xl mx-auto mb-10">
            {BRAND.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#8A451E] text-white font-body font-semibold uppercase tracking-wide rounded-lg border-2 border-white/30 hover:bg-[#8A451E]/90 transition-colors"
            >
              See our menu
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white/10 text-white font-body font-semibold uppercase tracking-wide rounded-lg border-2 border-white hover:bg-white/20 transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section id="our-story" className="py-20 md:py-28 px-4 md:px-8 bg-[#FAFAF8] relative overflow-hidden">
        {/* Croissant - lower left */}
        <div className="absolute left-4 md:left-8 lg:left-16 bottom-12 md:bottom-16 hidden sm:block">
          <CroissantIcon className="w-20 h-14 md:w-28 md:h-20 lg:w-32 lg:h-24" />
        </div>
        {/* Coffee mug - lower right */}
        <div className="absolute right-4 md:right-8 lg:right-16 bottom-8 md:bottom-12 hidden sm:block">
          <CoffeeMugIcon className="w-16 h-20 md:w-20 md:h-24 lg:w-24 lg:h-28" />
        </div>
        <div className="max-w-xl mx-auto text-center relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#8A451E] uppercase tracking-wider mb-6">
            {STORY.title}
          </h2>
          <p className="font-body text-[#5C4A42] text-base md:text-lg leading-relaxed mb-10">
            {STORY.body}
          </p>
          <Link
            to="/about"
            className="inline-flex items-center justify-center px-10 py-3.5 bg-[#E8E2D8] text-[#8A451E] font-body text-sm font-semibold uppercase tracking-wide border-2 border-[#8A451E] rounded-lg hover:bg-[#E0D9CF] transition-colors"
          >
            About us
          </Link>
        </div>
      </section>

      {/* Pastry divider image */}
      <section className="relative h-[40vh] min-h-[300px]">
        <img
          src={PASTRY_IMAGE}
          alt="Fresh pastries"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </section>

      {/* What We Have */}
      <section className="py-20 md:py-28 px-4 md:px-8 bg-[#F5F0E8] relative overflow-hidden">
        {/* Baguette decoration - upper left */}
        <div className="absolute left-0 top-8 lg:top-12 hidden lg:block -translate-x-1/2">
          <BaguetteIcon className="w-14 h-40 opacity-70" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#8A451E] uppercase tracking-wider text-center mb-4">
            {whatWeHave.title}
          </h2>
          <p className="font-body text-[#5C4A42] text-base md:text-lg text-center max-w-2xl mx-auto mb-14">
            {whatWeHave.subtitle}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {whatWeHave.items.map((item) => (
              <Link key={item.title} to={item.link} className="group flex flex-col">
                <div className="aspect-square overflow-hidden mb-5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="inline-flex items-center justify-center w-full py-4 px-4 bg-[#E8E2D8] text-[#8A451E] font-body text-sm font-semibold uppercase tracking-wide border-2 border-[#8A451E] rounded-lg group-hover:bg-[#E0D9CF] transition-colors">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram CTA */}
      <section className="py-10 md:py-12 px-4 bg-[#884721]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="font-body text-[#F5F0E8] text-base md:text-lg">
            <span className="font-semibold">Instagram {BRAND.instagram}</span>
            <span className="mx-3 text-[#F5F0E8]/70">✦</span>
            <span>Use {BRAND.hashtag} to share your experience with us</span>
          </p>
        </div>
      </section>

      {/* Find Us */}
      <section id="find-us" className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative h-80 lg:h-auto lg:min-h-[550px] order-2 lg:order-1">
          <img
            src={FINDUS_IMAGE}
            alt="Latte with latte art and croissant"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16 bg-[#F5F0E8] order-1 lg:order-2 text-left">
          <FindUsLogo />
          <h3 className="font-body text-[#8A451E] font-semibold mt-8 mb-2">Our Location:</h3>
          <p className="font-body text-[#8A451E] mb-8">{BRAND.address}</p>
          <h3 className="font-body text-[#8A451E] font-semibold mb-2">Opening Hours:</h3>
          <ul className="font-body text-[#8A451E] space-y-2 mb-8">
            {HOURS.map(({ days, time }) => (
              <li key={days}>
                {days}: {time}
              </li>
            ))}
          </ul>
          <h3 className="font-body text-[#8A451E] font-semibold mb-3">Map</h3>
          <div className="rounded-lg overflow-hidden aspect-video mb-8 max-w-md">
            <iframe
              title="Cozi Cafe location"
              src={getMapsEmbedUrl()}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="w-full h-full min-h-[200px]"
            />
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-10 py-4 bg-transparent text-[#8A451E] font-body text-sm font-semibold uppercase tracking-wide border-2 border-[#8A451E] rounded-lg hover:bg-[#8A451E]/5 transition-colors w-fit"
          >
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}
