import { useMemo } from 'react';
import { BRAND, STORY, VALUES, TEAM } from '../data/brand';

export default function About() {
  const values = useMemo(() => VALUES, []);
  const team = useMemo(() => TEAM, []);

  return (
    <div className="min-h-screen bg-[#F5F0E8]">
      {/* Hero header */}
      <section className="relative h-[40vh] min-h-[280px] flex flex-col justify-center">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1920&h=600&fit=crop"
          alt="Cozi Cafe"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#5C4A42]/50" />
        <div className="relative z-10 text-center px-4">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
            About Us
          </h1>
          <p className="font-body text-white/95 text-lg md:text-xl">
            Our story, our values, our people
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        {/* Our Story */}
        <section className="mb-16 md:mb-24">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8A451E] uppercase tracking-wider text-center mb-8">
            Our Story
          </h2>
          <div className="bg-white rounded-xl p-8 md:p-12 shadow-sm border border-[#8A451E]/10 max-w-3xl mx-auto">
            <p className="font-body text-[#5C4A42] text-lg md:text-xl leading-relaxed italic text-center mb-6">
              {STORY.body}
            </p>
            <p className="font-body text-[#5C4A42] leading-relaxed text-center">
              {STORY.extended}
            </p>
          </div>
        </section>

        {/* What we believe */}
        <section className="mb-16 md:mb-24">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8A451E] uppercase tracking-wider text-center mb-10">
            What We Believe
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-xl p-6 md:p-8 shadow-sm border border-[#8A451E]/10 hover:shadow-md transition-shadow text-center"
              >
                <h3 className="font-display text-xl font-semibold text-[#8A451E] mb-3">{value.title}</h3>
                <p className="font-body text-[#5C4A42]/90">{value.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#8A451E] uppercase tracking-wider text-center mb-10">
            The People Behind {BRAND.name}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
            {team.map((member) => (
              <article
                key={member.name}
                className="group bg-white rounded-xl overflow-hidden shadow-sm border border-[#8A451E]/10 hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-display text-xl font-semibold text-[#5C4A42]">{member.name}</h3>
                  <p className="font-body text-[#8A451E] text-sm mt-1">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
