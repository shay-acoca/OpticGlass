import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';

// OpticGlass is a portfolio demo with no customers, so it shows no reviews.
// Invented testimonials would mislead visitors; this page says so instead.
const ReviewsPage = () => (
  <div className="min-h-screen bg-[#0a0a0a] px-4 pb-16 pt-28 text-white">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-2xl text-center"
      data-testid="reviews-empty"
    >
      <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-[#c9a227]/20 text-[#c9a227]">
        <Quote size={40} aria-hidden="true" />
      </div>
      <h1 className="mb-6 font-display text-4xl font-bold md:text-6xl">
        Customer <span className="text-[#c9a227]">Reviews</span>
      </h1>
      <p className="mb-10 text-lg font-light leading-relaxed text-white/60">
        No reviews yet. OpticGlass is a portfolio demo: it has no customers, so it does not show ratings or testimonials.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/glasses"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[#c9a227] px-6 text-sm font-medium text-black transition hover:bg-[#d4af37]"
        >
          Browse the collection
        </Link>
        <Link
          to="/about"
          className="inline-flex min-h-[44px] items-center rounded-full border border-white/20 px-6 text-sm font-medium transition hover:border-[#c9a227] hover:text-[#c9a227]"
        >
          About this demo
        </Link>
      </div>
    </motion.div>
  </div>
);

export default ReviewsPage;
