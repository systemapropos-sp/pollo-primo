import { useState, useCallback } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, Minus, Plus, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ItemDetail() {
  const { state, goBack, dispatch } = useApp();
  const item = state.selectedItem;
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<Record<string, string>>({});
  const [expandedModifier, setExpandedModifier] = useState<string | null>(null);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleModifierSelect = useCallback((modifierId: string, optionId: string) => {
    setSelectedModifiers((prev) => ({ ...prev, [modifierId]: optionId }));
  }, []);

  const calculateTotal = useCallback(() => {
    if (!item) return 0;
    let total = item.price * quantity;
    item.modifiers?.forEach((mod) => {
      const selectedOptionId = selectedModifiers[mod.id];
      if (selectedOptionId) {
        const option = mod.options.find((o) => o.id === selectedOptionId);
        if (option) total += option.price * quantity;
      }
    });
    return total;
  }, [item, quantity, selectedModifiers]);

  const handleAddToCart = useCallback(() => {
    if (!item) return;
    setAddedToCart(true);
    dispatch({
      type: 'ADD_TO_CART',
      item: {
        id: `${item.id}-${Date.now()}`,
        menuItem: item,
        quantity,
        selectedModifiers,
        totalPrice: calculateTotal(),
      },
    });
    setTimeout(() => {
      setAddedToCart(false);
      goBack();
    }, 600);
  }, [item, quantity, selectedModifiers, calculateTotal, dispatch, goBack]);

  if (!item) return null;

  const total = calculateTotal();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-brand-dark relative"
    >
      {/* Hero Image */}
      <div className="relative h-[45vh] min-h-[320px]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent" />

        {/* Back Button */}
        <button
          onClick={goBack}
          className="absolute top-12 left-5 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center active:scale-90 transition-transform z-10"
        >
          <ArrowLeft size={20} className="text-brand-bone" />
        </button>
      </div>

      {/* Content */}
      <div className="relative -mt-6 bg-brand-dark rounded-t-3xl px-5 pt-6 pb-36">
        {/* Title & Price */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-display text-3xl font-bold text-brand-bone leading-tight">
              {item.name}
            </h1>
            <span className="text-brand-gold font-sans font-bold text-2xl shrink-0">
              ${item.price.toFixed(2)}
            </span>
          </div>
          <p className="text-brand-cardboard text-sm mt-1">{item.calories} cal</p>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="text-brand-cardboard/80 text-sm mt-4 leading-relaxed"
        >
          {item.description}
        </motion.p>

        {/* Modifiers */}
        {item.modifiers && item.modifiers.length > 0 && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 space-y-3"
          >
            <h3 className="font-sans font-semibold text-brand-bone text-sm uppercase tracking-wider">
              Customize
            </h3>
            {item.modifiers.map((modifier) => (
              <div
                key={modifier.id}
                className="bg-white/5 rounded-2xl overflow-hidden border border-white/5"
              >
                <button
                  onClick={() =>
                    setExpandedModifier(expandedModifier === modifier.id ? null : modifier.id)
                  }
                  className="w-full flex items-center justify-between px-4 py-3.5 text-left"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-brand-bone font-medium text-sm">{modifier.name}</span>
                    {modifier.required && (
                      <span className="text-brand-red text-[10px] font-bold">REQUIRED</span>
                    )}
                  </div>
                  <ChevronDown
                    size={18}
                    className={`text-brand-cardboard transition-transform duration-200 ${
                      expandedModifier === modifier.id ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {expandedModifier === modifier.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-3 space-y-1">
                        {modifier.options.map((option) => {
                          const isSelected = selectedModifiers[modifier.id] === option.id;
                          return (
                            <button
                              key={option.id}
                              onClick={() => handleModifierSelect(modifier.id, option.id)}
                              className={`w-full flex items-center justify-between py-2.5 px-3 rounded-xl text-left transition-all duration-150 ${
                                isSelected
                                  ? 'bg-brand-red/20 border border-brand-red/40'
                                  : 'hover:bg-white/5'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div
                                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                                    isSelected
                                      ? 'bg-brand-red border-brand-red'
                                      : 'border-brand-cardboard/40'
                                  }`}
                                >
                                  {isSelected && <Check size={12} className="text-white" />}
                                </div>
                                <span
                                  className={`text-sm ${
                                    isSelected ? 'text-brand-bone font-medium' : 'text-brand-cardboard'
                                  }`}
                                >
                                  {option.name}
                                </span>
                              </div>
                              {option.price > 0 && (
                                <span className="text-brand-gold text-sm font-medium">
                                  +${option.price.toFixed(2)}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        )}

        {/* Quantity Selector */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.25 }}
          className="mt-6"
        >
          <h3 className="font-sans font-semibold text-brand-bone text-sm uppercase tracking-wider mb-3">
            Quantity
          </h3>
          <div className="flex items-center gap-4 bg-white/5 rounded-2xl w-fit px-4 py-3 border border-white/5">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center active:scale-75 transition-transform"
            >
              <Minus size={16} className="text-brand-bone" />
            </button>
            <span className="text-brand-bone font-sans font-bold text-lg w-6 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(Math.min(10, quantity + 1))}
              className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center active:scale-75 transition-transform"
            >
              <Plus size={16} className="text-white" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Sticky Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-brand-dark/95 backdrop-blur-xl border-t border-white/5 p-4 z-50">
        <button
          onClick={handleAddToCart}
          disabled={addedToCart}
          className={`w-full h-14 rounded-full font-sans font-semibold text-base transition-all duration-300 active:scale-[0.97] ${
            addedToCart
              ? 'bg-green-600 text-white'
              : 'bg-brand-red text-white shadow-brand-red hover:shadow-brand-lg'
          }`}
        >
          {addedToCart ? (
            <span className="flex items-center justify-center gap-2">
              <Check size={20} /> Added to Order
            </span>
          ) : (
            `Add to Order - $${total.toFixed(2)}`
          )}
        </button>
      </div>
    </motion.div>
  );
}
