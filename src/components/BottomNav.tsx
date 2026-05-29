import { useApp } from '@/context/AppContext';
import { Home, Gift, ShoppingBag, User } from 'lucide-react';
import type { Screen } from '@/context/AppContext';

const navItems: { icon: typeof Home; label: string; screen: Screen; badge?: 'cartCount' }[] = [
  { icon: Home, label: 'Home', screen: 'home' },
  { icon: Gift, label: 'Rewards', screen: 'home' },
  { icon: ShoppingBag, label: 'Order', screen: 'cart', badge: 'cartCount' },
  { icon: User, label: 'Account', screen: 'home' },
];

export default function BottomNav() {
  const { state, navigate, cartCount } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0A0908]/95 backdrop-blur-xl border-t border-white/5">
      <div className="flex items-center justify-around h-16 pb-safe max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = state.screen === item.screen;
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              onClick={() => {
                if (item.screen === 'home' && item.label === 'Order') {
                  navigate('cart');
                } else {
                  navigate(item.screen);
                }
              }}
              className="flex flex-col items-center justify-center gap-1 w-16 h-14 relative active:scale-95 transition-transform duration-100"
            >
              <div className="relative">
                <Icon
                  size={22}
                  className={`transition-colors duration-200 ${
                    isActive ? 'text-brand-red' : 'text-brand-cardboard'
                  }`}
                  strokeWidth={isActive ? 2.5 : 1.5}
                />
                {item.badge === 'cartCount' && cartCount > 0 && (
                  <span className="absolute -top-2 -right-3 bg-brand-red text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                    {cartCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-brand-red' : 'text-brand-cardboard'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
