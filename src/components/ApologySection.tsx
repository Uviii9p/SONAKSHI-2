import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const ApologySection: React.FC = () => {
  const [forgiven, setForgiven] = useState(false);

  const handleForgive = () => {
    setForgiven(true);
    
    // Confetti explosion
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#f472b6', '#fb7185', '#e879f9', '#ffffff']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#f472b6', '#fb7185', '#e879f9', '#ffffff']
      });
    }, 250);
  };

  return (
    <section className="min-h-screen flex items-center justify-center p-4 relative z-10 pb-32">
      <AnimatePresence mode="wait">
        {!forgiven ? (
          <motion.div
            key="ask"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-center glass-card p-12 max-w-2xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-12">
              Can you forgive me? <span className="text-pink-500">🥺❤️</span>
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(236, 72, 153, 0.6)' }}
                whileTap={{ scale: 0.9 }}
                onClick={handleForgive}
                className="px-10 py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-bold text-2xl shadow-xl transition-all w-full sm:w-auto"
              >
                YES ❤️
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleForgive}
                className="px-8 py-4 bg-white/50 text-pink-600 border-2 border-pink-300 rounded-full font-bold text-xl hover:bg-pink-50 transition-all w-full sm:w-auto"
              >
                Always My Sister 💕
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="forgiven"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="text-center text-glow"
          >
            <h2 className="text-5xl md:text-7xl font-bold text-slate-800 mb-6">
              Thank You! 🥰
            </h2>
            <p className="text-2xl md:text-3xl text-pink-500 font-medium">
              You're the best sister in the world! ❤️
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
