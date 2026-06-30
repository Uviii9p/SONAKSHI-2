import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export const GiftBoxSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f472b6', '#fb7185', '#e879f9', '#ffffff']
      });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <div className="text-center">
        <AnimatePresence>
          {!isOpen ? (
            <motion.div
              key="box"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0, rotate: 180 }}
              className="cursor-pointer"
              onClick={handleOpen}
              whileHover={{ scale: 1.1, rotate: [-5, 5, -5, 5, 0] }}
              transition={{ type: "spring" }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-pink-500 blur-3xl opacity-30 rounded-full animate-pulse" />
                <Gift className="w-48 h-48 text-pink-500 drop-shadow-2xl relative z-10" />
                <p className="mt-6 text-xl font-bold text-pink-600 animate-bounce">Click to open your gift!</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="message"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="glass-card p-12 max-w-xl mx-auto flex flex-col items-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Heart className="w-20 h-20 text-rose-500 fill-rose-500 mb-6" />
              </motion.div>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-800 text-glow">
                Your smile means everything to me ❤️
              </h3>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
