import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Package,
  CreditCard,
  Shield,
  Truck,
  HelpCircle,
  Mail,
} from 'lucide-react';

const FAQPage = () => {
  
  const [openIndex, setOpenIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All', icon: HelpCircle },
    { id: 'demo', label: 'The demo', icon: Shield },
    { id: 'orders', label: 'Orders', icon: Package },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'products', label: 'Frames', icon: Truck },
  ];

  // Honest answers: OpticGlass is a portfolio demo, not a shop.
  const faqs = [
    {
      category: 'demo',
      question: 'Is OpticGlass a real shop?',
      answer: 'No. OpticGlass is a portfolio project by Shay Acoca. The frames are real, but the shop, its showrooms and its prices are not: nothing is sold and nothing ships.',
    },
    {
      category: 'demo',
      question: 'Are these the brands\' official products and prices?',
      answer: 'The frames are real models photographed by independent photographers (credited on each product and on the Photo credits page). The brand name only identifies the frame in the photo. OpticGlass is not affiliated with these brands or authorised by them, and the prices are demo prices chosen for this portfolio, not the brands\' prices.',
    },
    {
      category: 'demo',
      question: 'What is built behind the pages?',
      answer: 'A React front end and a Node.js / Express API with MongoDB: accounts with JWT, a cart, favourites, demo orders priced by the server, a contact form and an admin dashboard.',
    },
    {
      category: 'orders',
      question: 'What happens when I place an order?',
      answer: 'The API checks stock and prices on the server, applies the promo code if it exists, and records a demo order in your account. No payment is taken.',
    },
    {
      category: 'orders',
      question: 'Can I cancel an order?',
      answer: 'Yes, from your orders page, as long as an admin has not marked it as shipped. The stock is given back.',
    },
    {
      category: 'orders',
      question: 'Which promo codes work?',
      answer: 'OPTIC10 (10% off), WELCOME20 (20% off a first order), VIP30 (30% off) and FREESHIP (free shipping). Shipping is free from 500 ₪, otherwise 25 ₪.',
    },
    {
      category: 'payment',
      question: 'Do you ask for my card?',
      answer: 'Never. The checkout has no card form: enter a delivery address, review the order and place it as a demo order.',
    },
    {
      category: 'products',
      question: 'Where do the photos come from?',
      answer: 'From Wikimedia Commons and Unsplash, under free licences (Creative Commons or the Unsplash License). Each product page names the photographer and the licence, and the Photo credits page lists them all.',
    },
    {
      category: 'products',
      question: 'Do the sunglasses protect against UV?',
      answer: 'The demo does not describe lens specifications. Through the Lens is an aesthetic simulation of tints: it does not show UV protection, polarisation or prescription lenses.',
    },
    {
      category: 'products',
      question: 'How do I find a frame?',
      answer: 'Use the collection filters: optical or sun, gender, shape, material and price. The results update the address bar, so a filtered list can be shared.',
    },
  ];

  const filteredFaqs = selectedCategory === 'all' 
    ? faqs 
    : faqs.filter(faq => faq.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-primary/20 rounded-full mb-6">
            <HelpCircle size={40} className="text-primary" />
          </div>
          <h1 className="text-5xl font-display font-bold text-white mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Quickly find answers to your questions
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setOpenIndex(null);
                }}
                className={`px-6 py-3 rounded-full font-medium transition-all flex items-center gap-2 ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/50'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 backdrop-blur-sm'
                }`}
              >
                <Icon size={18} />
                {cat.label}
              </motion.button>
            );
          })}
        </div>

        <div className="space-y-4">
          {filteredFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown size={24} className="text-primary flex-shrink-0" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-300 leading-relaxed border-t border-white/10 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-br from-primary/20 to-red-900/20 backdrop-blur-md rounded-2xl p-8 border border-primary/30 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-3">
            Can't find your answer?
          </h3>
          <p className="text-gray-300 mb-6">
            Our team is available 7/7 to answer all your questions
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center bg-primary hover:bg-[#d4af37] text-black px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Contact form
            </Link>
            <Link
              to="/through-the-lens"
              className="inline-flex min-h-[44px] items-center bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-lg font-medium transition-colors border border-white/20"
            >
              Lens studio
            </Link>
          </div>
          <p className="text-gray-400 text-sm mt-6 flex items-center justify-center gap-4 flex-wrap">
            <span className="flex items-center gap-1"><Mail size={14} /> Questions about the code: use the contact form</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQPage;
