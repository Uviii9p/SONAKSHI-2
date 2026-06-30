import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

interface HeroSectionProps {
  onOpenHeart: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenHeart }) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center p-4 relative z-10">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="mb-8"
      >
        <div className="relative">
          <Heart className="w-24 h-24 text-pink-500 fill-pink-500 animate-float" />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 bg-pink-400 blur-xl opacity-40 rounded-full"
          />
        </div>
      </motion.div>

      <motion.h1
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="text-5xl md:text-7xl font-bold text-slate-800 mb-6 text-glow"
      >
        Sorry My Loving Sister Sonakshi <span className="text-pink-500">❤️</span>
      </motion.h1>

      <motion.p
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="text-lg md:text-2xl text-slate-600 max-w-2xl mb-4 font-medium"
      >
        I may have made a mistake, but my love and respect for you will always stay the same.
      </motion.p>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="text-md text-pink-500 font-bold mb-12 uppercase tracking-widest"
      >
        A sorry gift by SUJAL
      </motion.p>

      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.5, type: 'spring' }}
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(236, 72, 153, 0.4)' }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpenHeart}
        className="px-8 py-4 bg-gradient-to-r from-pink-400 to-rose-400 text-white rounded-full font-bold text-xl shadow-lg hover:shadow-pink-400/50 transition-all flex items-center gap-3"
      >
        Open My Heart 💌
      </motion.button>
    </section>
  );
};
