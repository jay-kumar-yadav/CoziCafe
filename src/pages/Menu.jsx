import { useMemo } from 'react';
import { MENU_CATEGORIES } from '../data/brand';

const DIETARY_LABELS = {
  V: { label: 'V', title: 'Vegetarian', color: 'bg-[#8A451E]/20 text-[#8A451E]' },
  VE: { label: 'VE', title: 'Vegan', color: 'bg-[#8A451E]/25 text-[#8A451E]' },
  GF: { label: 'GF', title: 'Gluten Free', color: 'bg-[#8A451E]/20 text-[#5C4A42]' },
};

function MenuItemCard({ item }) {
  const tags = useMemo(() => item.tags || [], [item.tags]);

  return (
    <article className="group bg-white rounded-xl overflow-hidden border border-[#8A451E]/10 shadow-sm hover:shadow-lg hover:border-[#8A451E]/20 transition-all duration-300">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>
      <div className="p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-2 mb-1">
          <h3 className="font-display text-lg font-semibold text-[#5C4A42]">{item.name}</h3>
          {tags.length > 0 && (
            <span className="flex gap-1">
              {tags.map((tag) => {
                const config = DIETARY_LABELS[tag] || { label: tag, title: tag, color: 'bg-[#8A451E]/10 text-[#5C4A42]' };
                return (
                  <span
                    key={tag}
                    className={`text-xs font-medium px-2 py-0.5 rounded ${config.color}`}
                    title={config.title}
                  >
                    {config.label}
                  </span>
                );
              })}
            </span>
          )}
        </div>
        <p className="font-body text-[#5C4A42]/80 text-sm mb-2">{item.description}</p>
        <p className="font-body font-semibold text-[#8A451E]">₹{item.price}</p>
      </div>
    </article>
  );
}

export default function Menu() {
  const categories = useMemo(() => MENU_CATEGORIES, []);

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
            Our Menu
          </h1>
          <p className="font-body text-white/95 text-lg md:text-xl">
            Fresh daily. Crafted with care.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        {categories.map((category) => (
          <section key={category.id} id={category.id} className="mb-16 md:mb-24">
            {/* Category header with image */}
            <div className="relative rounded-xl overflow-hidden mb-10 h-48 md:h-56">
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#5C4A42]/40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white uppercase tracking-wider">
                  {category.title}
                </h2>
              </div>
            </div>

            {/* Menu items grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
              {category.items.map((item) => (
                <MenuItemCard key={item.name} item={item} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="font-body text-[#5C4A42]/70 text-sm text-center pb-12 px-4">
        V = Vegetarian · VE = Vegan · GF = Gluten Free
      </p>
    </div>
  );
}
