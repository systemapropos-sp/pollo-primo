import { useEffect, useRef } from 'react';
import { useApp } from '@/context/AppContext';
import { menuItems } from '@/data/menu';
import { ArrowLeft } from 'lucide-react';

const tvCategories = ['Combos', 'Sandwiches', 'Spicy', 'Sides', 'Drinks', 'Desserts'];

export default function TVMenu() {
  const { navigate } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll for TV menu
    const el = scrollRef.current;
    if (!el) return;

    let scrollPos = 0;
    let direction = 1;

    const scroll = () => {
      if (!el) return;
      scrollPos += 0.5 * direction;

      if (scrollPos >= el.scrollHeight - el.clientHeight - 10) {
        direction = -1;
      } else if (scrollPos <= 0) {
        direction = 1;
      }

      el.scrollTop = scrollPos;
    };

    const interval = setInterval(scroll, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-screen bg-brand-dark overflow-hidden flex">
      {/* Left Sidebar - 25% */}
      <div className="w-[25%] bg-brand-dark border-r border-white/5 flex flex-col relative">
        {/* Logo */}
        <div className="p-8 pt-12">
          <h1
            className="font-display text-5xl font-black text-brand-red leading-none tracking-tight"
            style={{ letterSpacing: '-0.03em' }}
          >
            POLLO
            <br />
            PRIMO
          </h1>
          <p className="text-brand-bone/60 text-lg mt-3 font-sans tracking-wide">
            Taste the sunshine.
          </p>
        </div>

        {/* Hero Image */}
        <div className="flex-1 relative mx-6 mb-6 rounded-3xl overflow-hidden">
          <img
            src="/images/breading-filet.jpg"
            alt="Fresh chicken being prepared"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-brand-gold text-sm font-sans font-semibold uppercase tracking-wider">
              Made Fresh Daily
            </p>
            <p className="text-brand-bone text-xl font-display font-bold mt-1">
              Hand-breaded with passion
            </p>
          </div>
        </div>

        {/* Back button */}
        <button
          onClick={() => navigate('home')}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors z-10"
        >
          <ArrowLeft size={18} className="text-brand-bone" />
        </button>
      </div>

      {/* Right Grid - 75% */}
      <div ref={scrollRef} className="flex-1 overflow-hidden no-scrollbar">
        <div className="p-10 pb-20">
          {tvCategories.map((category) => {
            const items = menuItems.filter((item) => item.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category} className="mb-12">
                {/* Category Header */}
                <h2 className="font-display text-4xl font-bold text-brand-red mb-6 tracking-tight">
                  {category.toUpperCase()}
                </h2>

                <div className="grid grid-cols-2 gap-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-5 bg-white/[0.03] rounded-2xl p-4 border border-white/5 hover:bg-white/[0.06] transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-28 h-28 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-brand-bone font-sans font-bold text-xl leading-tight">
                            {item.name}
                          </h3>
                          <span className="text-brand-gold font-sans font-bold text-2xl shrink-0">
                            ${item.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-brand-cardboard text-sm mt-2 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                        <p className="text-brand-cardboard/50 text-xs mt-2">
                          {item.calories} cal
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {/* Footer */}
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <p className="text-brand-cardboard/40 text-sm font-sans">
              Prices and availability may vary by location
            </p>
            <p className="text-brand-red/60 text-xs font-sans mt-2">
              Pollo Primo - Crafted to crave
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
