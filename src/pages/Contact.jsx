import { useCallback, useState } from 'react';
import { BRAND, HOURS, getMapsEmbedUrl, getMapsDirectionsUrl } from '../data/brand';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
  }, []);

  const inputClass = "w-full px-4 py-3 rounded-lg border-2 border-[#8A451E]/20 bg-white font-body text-[#5C4A42] focus:ring-2 focus:ring-[#8A451E]/30 focus:border-[#8A451E] outline-none transition-colors";

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      {/* Hero header */}
      <section className="relative h-[40vh] min-h-[280px] flex flex-col justify-center">
        <img
          src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1920&h=600&fit=crop"
          alt="Cozi Cafe"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#5C4A42]/50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
            Contact Us
          </h1>
          <p className="font-body text-white/95 text-lg md:text-xl">
            We'd love to hear from you
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left: Info & Map */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-[#8A451E]/10">
              <h2 className="font-display text-xl font-bold text-[#8A451E] uppercase tracking-wider mb-4">
                Our Location
              </h2>
              <p className="font-body text-[#5C4A42] mb-2">{BRAND.address}</p>
              <a
                href={getMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center font-body text-sm font-semibold text-[#8A451E] hover:underline"
              >
                Get directions →
              </a>
            </div>

            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-[#8A451E]/10">
              <h2 className="font-display text-xl font-bold text-[#8A451E] uppercase tracking-wider mb-4">
                Opening Hours
              </h2>
              <ul className="font-body text-[#5C4A42] space-y-2">
                {HOURS.map(({ days, time }) => (
                  <li key={days} className="flex justify-between">
                    <span>{days}</span>
                    <span className="font-semibold text-[#8A451E]">{time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-[#8A451E]/10">
              <h2 className="font-display text-xl font-bold text-[#8A451E] uppercase tracking-wider mb-4">
                Get In Touch
              </h2>
              <p className="font-body text-[#5C4A42] mb-2">
                <a href={`tel:${BRAND.phone.replace(/\D/g, '')}`} className="hover:text-[#8A451E] transition-colors">
                  {BRAND.phone}
                </a>
              </p>
              <p className="font-body text-[#5C4A42]">
                <a href={`mailto:${BRAND.email}`} className="hover:text-[#8A451E] transition-colors">
                  {BRAND.email}
                </a>
              </p>
            </div>

            <div className="rounded-xl overflow-hidden shadow-sm border border-[#8A451E]/10">
              <iframe
                title="Cozi Cafe location"
                src={getMapsEmbedUrl()}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="w-full aspect-video"
              />
            </div>
          </div>

          {/* Right: Contact form */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-[#8A451E]/10">
              <h2 className="font-display text-xl font-bold text-[#8A451E] uppercase tracking-wider mb-2">
                Send Us a Message
              </h2>
              <p className="font-body text-[#5C4A42]/80 text-sm mb-6">
                For events, catering, or large orders.
              </p>
              {submitted ? (
                <div className="bg-[#8A451E]/10 text-[#8A451E] rounded-lg p-6 font-body border-2 border-[#8A451E]/20">
                  Thanks for getting in touch. We'll get back to you soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block font-body text-sm font-medium text-[#5C4A42] mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block font-body text-sm font-medium text-[#5C4A42] mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block font-body text-sm font-medium text-[#5C4A42] mb-1">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formState.message}
                      onChange={handleChange}
                      rows={4}
                      required
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center px-10 py-4 bg-transparent text-[#8A451E] font-body text-sm font-semibold uppercase tracking-wide border-2 border-[#8A451E] rounded-lg hover:bg-[#8A451E]/5 transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
