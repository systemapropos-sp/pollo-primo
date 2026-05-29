import { useEffect, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { CheckCircle, Clock, ChefHat, Package, Home, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  { id: 'preparing', label: 'Preparing', description: 'Your order is being crafted with care', icon: ChefHat },
  { id: 'ready', label: 'Ready for Pickup', description: 'Your order is ready at the counter', icon: Package },
  { id: 'completed', label: 'Completed', description: 'Enjoy your meal!', icon: CheckCircle },
];

export default function OrderTracking() {
  const { state, dispatch, navigate } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate order progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 45) {
      setCurrentStep(1);
      dispatch({ type: 'UPDATE_ORDER_STATUS', status: 'ready' });
    }
    if (progress >= 90) {
      setCurrentStep(2);
      dispatch({ type: 'UPDATE_ORDER_STATUS', status: 'completed' });
    }
  }, [progress, dispatch]);

  const isCompleted = currentStep >= 2;

  return (
    <div className="min-h-screen bg-brand-dark relative">
      {/* Header */}
      <div className="px-5 pt-12 pb-6">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl font-bold text-brand-bone"
        >
          {isCompleted ? 'Order Complete!' : 'Order Tracking'}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-brand-cardboard text-sm mt-1"
        >
          {isCompleted ? 'Thanks for choosing Pollo Primo' : 'Order #2938 • Est. 12-15 min'}
        </motion.p>
      </div>

      {/* Progress Visual */}
      <div className="px-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/5 rounded-3xl p-6 border border-white/5"
        >
          {/* Progress Bar */}
          <div className="relative h-2 bg-white/10 rounded-full overflow-hidden mb-8">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-brand-red to-brand-gold rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>

          {/* Steps */}
          <div className="space-y-6">
            {steps.map((step, index) => {
              const isActive = index <= currentStep;
              const isCurrent = index === currentStep;
              const StepIcon = step.icon;

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: isActive ? 1 : 0.4, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ${
                      isCurrent
                        ? 'bg-brand-red shadow-brand-red'
                        : isActive
                        ? 'bg-brand-red/30'
                        : 'bg-white/5'
                    }`}
                  >
                    <StepIcon
                      size={22}
                      className={isCurrent || isActive ? 'text-white' : 'text-brand-cardboard'}
                    />
                  </div>
                  <div className="pt-1">
                    <h3
                      className={`font-sans font-semibold text-base ${
                        isActive ? 'text-brand-bone' : 'text-brand-cardboard'
                      }`}
                    >
                      {step.label}
                    </h3>
                    <p className="text-brand-cardboard text-xs mt-0.5">{step.description}</p>
                    {isCurrent && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <Clock size={12} className="text-brand-gold animate-pulse" />
                        <span className="text-brand-gold text-xs font-medium">
                          {index === 0 ? 'Crafting your meal...' : index === 1 ? 'Ready now!' : 'All done!'}
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Order Items */}
      <div className="px-5 mt-6">
        <h2 className="font-sans font-semibold text-brand-bone text-sm mb-3">Your Order</h2>
        <div className="space-y-2">
          {state.cart.length === 0 ? (
            // Show from order history after clear
            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
              <p className="text-brand-cardboard text-sm">Classic Sandwich x1</p>
              <p className="text-brand-cardboard text-sm">Waffle Fries x1</p>
              <p className="text-brand-cardboard text-sm">Fresh-Squeezed Lemonade x1</p>
            </div>
          ) : (
            state.cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    className="w-10 h-10 rounded-lg object-cover"
                  />
                  <span className="text-brand-bone text-sm">
                    {item.quantity}x {item.menuItem.name}
                  </span>
                </div>
                <span className="text-brand-gold text-sm font-medium">
                  ${item.totalPrice.toFixed(2)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 bg-brand-dark/95 backdrop-blur-xl border-t border-white/5 p-5 z-50">
        <div className="flex gap-3">
          <button
            onClick={() => navigate('home')}
            className="flex-1 h-12 rounded-full bg-white/10 text-brand-bone font-sans font-semibold text-sm active:scale-[0.97] transition-transform flex items-center justify-center gap-2"
          >
            <Home size={16} />
            Back to Menu
          </button>
          {isCompleted && (
            <button className="flex-1 h-12 rounded-full bg-brand-red text-white font-sans font-semibold text-sm active:scale-[0.97] transition-transform flex items-center justify-center gap-2 shadow-brand-red">
              <Star size={16} />
              Rate Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
