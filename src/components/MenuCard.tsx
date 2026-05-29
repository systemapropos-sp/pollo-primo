import { useApp } from '@/context/AppContext';
import { Plus } from 'lucide-react';
import type { MenuItem } from '@/context/AppContext';

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export default function MenuCard({ item, index }: MenuCardProps) {
  const { dispatch } = useApp();

  return (
    <div
      className="relative rounded-3xl overflow-hidden bg-brand-dark/40 backdrop-blur-sm border border-white/5 group"
      style={{
        animation: `fade-in 0.5s ease-out ${index * 0.08}s both`,
      }}
      onClick={() => dispatch({ type: 'SELECT_ITEM', item })}
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/20 to-transparent" />
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-brand-bone font-sans font-semibold text-base leading-tight">
          {item.name}
        </h3>
        <p className="text-brand-cardboard text-xs mt-1 line-clamp-1">
          {item.calories} cal
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-brand-gold font-sans font-bold text-lg">
            ${item.price.toFixed(2)}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              dispatch({
                type: 'ADD_TO_CART',
                item: {
                  id: `${item.id}-${Date.now()}`,
                  menuItem: item,
                  quantity: 1,
                  selectedModifiers: {},
                  totalPrice: item.price,
                },
              });
            }}
            className="w-9 h-9 rounded-full bg-brand-red flex items-center justify-center active:scale-75 transition-transform duration-150 shadow-brand-red hover:shadow-brand-lg"
          >
            <Plus size={18} className="text-white" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
