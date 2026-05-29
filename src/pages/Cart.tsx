import { useApp } from '@/context/AppContext';
import { ArrowLeft, Minus, Plus, Trash2, Receipt } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Cart() {
  const { state, goBack, navigate, dispatch, cartTotal } = useApp();
  const cart = state.cart;

  const tax = cartTotal * 0.0875;
  const total = cartTotal + tax;

  return (
    <div className="min-h-screen bg-brand-dark relative">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-brand-dark/95 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3 px-5 h-14">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center active:scale-90 transition-transform"
          >
            <ArrowLeft size={20} className="text-brand-bone" />
          </button>
          <h1 className="font-display text-xl font-bold text-brand-bone">Your Order</h1>
          {cart.length > 0 && (
            <span className="ml-auto text-brand-cardboard text-sm">{cart.length} items</span>
          )}
        </div>
      </div>

      {/* Cart Items */}
      <div className="px-5 pt-4 pb-44">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-5">
              <Receipt size={32} className="text-brand-cardboard" />
            </div>
            <h2 className="font-display text-2xl font-bold text-brand-bone mb-2">
              Your cart is empty
            </h2>
            <p className="text-brand-cardboard text-sm max-w-[260px]">
              Add some delicious items to get started with your order.
            </p>
            <button
              onClick={() => navigate('home')}
              className="mt-6 px-8 py-3 bg-brand-red text-white rounded-full font-sans font-semibold text-sm active:scale-95 transition-transform shadow-brand-red"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {cart.map((cartItem, index) => (
              <motion.div
                key={cartItem.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white/5 rounded-2xl p-4 border border-white/5"
              >
                <div className="flex gap-3">
                  <img
                    src={cartItem.menuItem.image}
                    alt={cartItem.menuItem.name}
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-brand-bone font-sans font-semibold text-sm leading-tight">
                        {cartItem.menuItem.name}
                      </h3>
                      <span className="text-brand-gold font-bold text-sm shrink-0">
                        ${cartItem.totalPrice.toFixed(2)}
                      </span>
                    </div>

                    {/* Selected Modifiers */}
                    {Object.entries(cartItem.selectedModifiers).length > 0 && (
                      <p className="text-brand-cardboard/60 text-xs mt-1">
                        {Object.entries(cartItem.selectedModifiers)
                          .map(([_, optionId]) => {
                            for (const mod of cartItem.menuItem.modifiers || []) {
                              const opt = mod.options.find((o) => o.id === optionId);
                              if (opt) return opt.name;
                            }
                            return '';
                          })
                          .filter(Boolean)
                          .join(', ')}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QUANTITY',
                              cartItemId: cartItem.id,
                              quantity: cartItem.quantity - 1,
                            })
                          }
                          className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center active:scale-75 transition-transform"
                        >
                          <Minus size={14} className="text-brand-bone" />
                        </button>
                        <span className="text-brand-bone font-sans font-semibold text-sm w-4 text-center">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() =>
                            dispatch({
                              type: 'UPDATE_QUANTITY',
                              cartItemId: cartItem.id,
                              quantity: cartItem.quantity + 1,
                            })
                          }
                          className="w-7 h-7 rounded-full bg-brand-red flex items-center justify-center active:scale-75 transition-transform"
                        >
                          <Plus size={14} className="text-white" />
                        </button>
                      </div>
                      <button
                        onClick={() =>
                          dispatch({ type: 'REMOVE_FROM_CART', cartItemId: cartItem.id })
                        }
                        className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center active:scale-75 transition-transform"
                      >
                        <Trash2 size={14} className="text-red-400" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Order Summary Footer */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-brand-dark/95 backdrop-blur-xl border-t border-white/5 p-5 z-50">
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-brand-cardboard">Subtotal</span>
              <span className="text-brand-bone font-medium">${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-brand-cardboard">Tax</span>
              <span className="text-brand-bone font-medium">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-white/10 pt-2 flex items-center justify-between">
              <span className="text-brand-bone font-sans font-bold">Total</span>
              <span className="text-brand-gold font-sans font-bold text-lg">${total.toFixed(2)}</span>
            </div>
          </div>
          <button
            onClick={() => navigate('checkout')}
            className="w-full h-14 rounded-full bg-brand-red text-white font-sans font-semibold text-base active:scale-[0.97] transition-transform shadow-brand-red hover:shadow-brand-lg"
          >
            Checkout - ${total.toFixed(2)}
          </button>
        </div>
      )}
    </div>
  );
}
