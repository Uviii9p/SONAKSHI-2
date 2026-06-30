import React from 'react';
import { motion } from 'framer-motion';

export const LetterSection: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center p-4 relative z-10">
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="glass-card max-w-2xl w-full p-8 md:p-12"
      >
        <div className="font-serif space-y-6 text-xl md:text-2xl text-slate-700 leading-relaxed">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            My Dear Sister Sonakshi,
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            I know sometimes I make mistakes, but you are one of the most important people in my life. Thank you for always supporting me, caring for me, and being there.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 2.5, duration: 1 }}
            className="font-bold text-pink-500 pt-4"
          >
            I am truly sorry ❤️
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};
