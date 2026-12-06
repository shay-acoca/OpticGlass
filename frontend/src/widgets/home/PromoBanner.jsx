import { motion } from 'framer-motion';
import { Tag, Truck, Gift, Sparkles } from 'lucide-react';

const PromoBanner = () => {
  const promos = [
    { icon: <Tag size={16} />, text: 'Demo code WELCOME20: -20% on a first order' },
    { icon: <Truck size={16} />, text: 'Free shipping from ₪500' },
    { icon: <Gift size={16} />, text: 'Demo shop: no payment is ever taken' },
    { icon: <Sparkles size={16} />, text: 'New: Through the Lens tint studio' },
  ];

  return (
    <div className="bg-gradient-to-r from-red-600 via-red-700 to-red-600 text-white py-2 overflow-hidden relative mt-20">
      {/* Scrolling animation */}
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: [0, -1920] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {/* Duplicate promos for continuous scroll */}
        {[...promos, ...promos, ...promos, ...promos].map((promo, index) => (
          <div key={index} className="flex items-center gap-2 text-sm font-medium">
            {promo.icon}
            <span>{promo.text}</span>
          </div>
        ))}
      </motion.div>

      {/* Fade gradient on edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-red-600 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-red-600 to-transparent pointer-events-none" />
    </div>
  );
};

export default PromoBanner;
