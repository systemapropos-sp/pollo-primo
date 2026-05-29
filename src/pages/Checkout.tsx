import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { ArrowLeft, CreditCard, MapPin, Clock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Checkout() {
  const { goBack, state, cartTotal, dispatch } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'google'>('card');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const tax = cartTotal * 0.0875;
  const total = cartTotal + tax;

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      dispatch({ type: 'CLEAR_CART' });
      dispatch({ type: 'PLACE_ORDER' });
    }, 1500);
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-brand-dark flex flex-col items-center justify-center px-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <div className="w-24 h-24 rounded-full bg-brand-red/20 flex items-center justify-center mb-6 mx-auto">
            <CheckCircle size={48} className="text-brand-red" />
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-display text-3xl font-bold text-brand-bone mb-2"
        >
          Order Placed!
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-brand-cardboard text-sm"
        >
          Redirecting to order tracking...
        </motion.p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-dark relative pb-36">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-brand-dark/95 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3 px-5 h-14">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center active:scale-90 transition-transform"
          >
            <ArrowLeft size={20} className="text-brand-bone" />
          </button>
          <h1 className="font-display text-xl font-bold text-brand-bone">Checkout</h1>
        </div>
      </div>

      <div className="px-5 pt-4 space-y-4">
        {/* Pickup Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/5 rounded-2xl p-4 border border-white/5"
        >
          <h3 className="text-brand-bone font-sans font-semibold text-sm mb-3">Pickup Details</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-red/20 flex items-center justify-center">
                <MapPin size={16} className="text-brand-red" />
              </div>
              <div>
                <p className="text-brand-bone text-sm font-medium">Pollo Primo - Downtown</p>
                <p className="text-brand-cardboard text-xs">123 Main Street, Suite 100</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-brand-gold/20 flex items-center justify-center">
                <Clock size={16} className="text-brand-gold" />
              </div>
              <div>
                <p className="text-brand-bone text-sm font-medium">Estimated: 12-15 min</p>
                <p className="text-brand-cardboard text-xs">Preparation time</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 rounded-2xl p-4 border border-white/5"
        >
          <h3 className="text-brand-bone font-sans font-semibold text-sm mb-3">Order Summary</h3>
          <div className="space-y-2">
            {state.cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between text-sm">
                <span className="text-brand-cardboard">
                  {item.quantity}x {item.menuItem.name}
                </span>
                <span className="text-brand-bone">${item.totalPrice.toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-white/10 pt-2 space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="text-brand-cardboard">Subtotal</span>
                <span className="text-brand-bone">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-brand-cardboard">Tax</span>
                <span className="text-brand-bone">${tax.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-brand-bone font-semibold">Total</span>
                <span className="text-brand-gold font-bold">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 rounded-2xl p-4 border border-white/5"
        >
          <h3 className="text-brand-bone font-sans font-semibold text-sm mb-3">Payment Method</h3>
          <div className="space-y-2">
            {[
              { id: 'card' as const, label: 'Credit/Debit Card', icon: CreditCard },
              { id: 'apple' as const, label: 'Apple Pay', icon: CreditCard },
              { id: 'google' as const, label: 'Google Pay', icon: CreditCard },
            ].map((method) => (
              <button
                key={method.id}
                onClick={() => setPaymentMethod(method.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-150 border ${
                  paymentMethod === method.id
                    ? 'bg-brand-red/20 border-brand-red/40'
                    : 'bg-white/5 border-transparent hover:bg-white/10'
                }`}
              >
                <method.icon size={18} className="text-brand-bone" />
                <span className="text-brand-bone text-sm font-medium">{method.label}</span>
                <div
                  className={`ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    paymentMethod === method.id ? 'bg-brand-red border-brand-red' : 'border-brand-cardboard/40'
                  }`}
                >
                  {paymentMethod === method.id && <CheckCircle size={12} className="text-white" />}
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Place Order Footer */}
      <div className="fixed bottom-0 left-0 right-0 bg-brand-dark/95 backdrop-blur-xl border-t border-white/5 p-5 z-50">
        <button
          onClick={handlePlaceOrder}
          className="w-full h-14 rounded-full bg-brand-red text-white font-sans font-semibold text-base active:scale-[0.97] transition-transform shadow-brand-red hover:shadow-brand-lg animate-pulse-glow"
        >
          Place Order - ${total.toFixed(2)}
        </button>
      </div>
    </div>
  );
}
