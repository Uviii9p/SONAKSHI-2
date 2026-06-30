import React from 'react';
import { motion } from 'framer-motion';

const memories = [
  { id: 1, src: "/il_340x270.6518513202_p3rp.webp", alt: "Cute memory 1" },
  { id: 2, src: "/Bubu-Loves-Dudu-300x300.pngw3.webp", alt: "Bubu Loves Dudu" },
  { id: 3, src: "/wp11330763.webp", alt: "Cute memory 3" },
  { id: 4, src: "/kf-S47b1b0c767ae4000aa78d387107541bem.webp", alt: "Cute memory 4" },
];

export const MemoriesSection: React.FC = () => {
  return (
    <section className="py-24 px-4 min-h-screen relative z-10 flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 text-glow">
          Our Beautiful Memories <span className="text-pink-400">✨</span>
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, type: "spring", stiffness: 100 }}
            whileHover={{ y: -10, scale: 1.05 }}
            className="glass-card p-3 aspect-square overflow-hidden group cursor-pointer"
          >
            <div className="w-full h-full rounded-xl overflow-hidden">
              <img
                src={memory.src}
                alt={memory.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
