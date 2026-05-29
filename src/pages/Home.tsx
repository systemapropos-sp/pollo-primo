import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { menuItems, categories } from '@/data/menu';
import { Search, ShoppingBag, SlidersHorizontal, Tv } from 'lucide-react';
import BlobField from '@/components/BlobField';
import MenuCard from '@/components/MenuCard';
import BottomNav from '@/components/BottomNav';

export default function Home() {
  const { state, dispatch, navigate, cartCount } = useApp();
  const [searchOpen, setSearchOpen] = useState(false);
  const [localQuery, setLocalQuery] = useState('');

  const filteredItems = useMemo(() => {
    let items = menuItems;
    if (state.activeCategory !== 'All') {
      items = items.filter((item) => item.category === state.activeCategory);
    }
    if (localQuery.trim()) {
      const q = localQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      );
    }
    return items;
  }, [state.activeCategory, localQuery]);

  return (
    <div className="min-h-screen bg-brand-dark relative overflow-x-hidden">
      {/* Blob Background - Hero only */}
      <div className="absolute top-0 left-0 right-0 h-[420px] overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-brand-red/30 via-transparent to-transparent" />
        <BlobField />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="pt-12 px-5 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('tv-menu')}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:scale-90 transition-transform"
              >
                <Tv size={18} className="text-brand-bone" />
              </button>
              <div>
                <p className="text-brand-cardboard text-xs font-medium">Welcome to</p>
                <h1 className="font-display text-2xl font-bold text-brand-bone tracking-tight">
                  POLLO PRIMO
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center active:scale-90 transition-transform"
              >
                <Search size={18} className="text-brand-bone" />
              </button>
              <button
                onClick={() => navigate('cart')}
                className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center active:scale-90 transition-transform relative shadow-brand-red"
              >
                <ShoppingBag size={18} className="text-white" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-dark text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Hero Tagline */}
          <div className="mt-6">
            <h2 className="font-display text-4xl font-bold text-brand-bone leading-tight">
              Crafted to
              <br />
              <span className="text-brand-red">crave.</span>
            </h2>
            <p className="text-brand-cardboard text-sm mt-2 max-w-[280px]">
              Hand-breaded chicken, made fresh daily with passion.
            </p>
          </div>

          {/* Search Bar */}
          <div
            className={`mt-5 overflow-hidden transition-all duration-300 ${
              searchOpen ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="flex items-center bg-white/10 backdrop-blur-md rounded-full px-4 py-3 border border-white/10">
              <Search size={18} className="text-brand-cardboard shrink-0" />
              <input
                type="text"
                placeholder="Search menu..."
                value={localQuery}
                onChange={(e) => setLocalQuery(e.target.value)}
                className="bg-transparent border-none outline-none text-brand-bone placeholder-brand-cardboard/50 ml-3 text-sm w-full"
                autoFocus={searchOpen}
              />
            </div>
          </div>
        </header>

        {/* Category Filter */}
        <div className="sticky top-0 z-40 bg-brand-dark/90 backdrop-blur-xl border-b border-white/5">
          <div className="flex items-center gap-2 px-5 py-3 overflow-x-auto no-scrollbar">
            <SlidersHorizontal size={16} className="text-brand-cardboard shrink-0 mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => dispatch({ type: 'SET_CATEGORY', category: cat })}
                className={`shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 ${
                  state.activeCategory === cat
                    ? 'bg-brand-red text-white shadow-brand-red'
                    : 'bg-white/5 text-brand-bone/80 hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        <div className="px-4 pt-4 pb-28">
          {filteredItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <Search size={24} className="text-brand-cardboard" />
              </div>
              <p className="text-brand-cardboard text-sm">No items found</p>
              <p className="text-brand-cardboard/60 text-xs mt-1">Try a different search or category</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {filteredItems.map((item, index) => (
                <MenuCard key={item.id} item={item} index={index} />
              ))}
            </div>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
