import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';

const cards = [
  {
    icon: <Heart className="w-8 h-8 text-rose-500" />,
    title: "Best Sister",
    desc: "Always caring and supporting",
    delay: 0.2
  },
  {
    icon: <Star className="w-8 h-8 text-amber-500" />,
    title: "Beautiful Soul",
    desc: "Your kindness makes everything better",
    delay: 0.4
  },
  {
    icon: <Sparkles className="w-8 h-8 text-purple-500" />,
    title: "Forever Bond",
    desc: "Our relationship is special",
    delay: 0.6
  }
];

export const WhySpecialSection: React.FC = () => {
  return (
    <section className="py-24 px-4 relative z-10">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: card.delay, duration: 0.8, type: "spring" }}
            whileHover={{ y: -10 }}
            className="glass-card p-8 text-center flex flex-col items-center gap-4"
          >
            <div className="p-4 bg-white/50 rounded-full shadow-inner">
              {card.icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-800">{card.title}</h3>
            <p className="text-slate-600 font-medium">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
