import React, { useEffect, useState } from 'react';

interface Heart {
  id: number;
  left: number;
  animationDuration: number;
  scale: number;
}

export const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<Heart[]>([]);

  useEffect(() => {
    const createHeart = () => {
      const newHeart: Heart = {
        id: Date.now(),
        left: Math.random() * 100,
        animationDuration: 4 + Math.random() * 6,
        scale: 0.5 + Math.random() * 1,
      };

      setHearts((prev) => [...prev, newHeart]);

      // Remove heart after animation
      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
      }, newHeart.animationDuration * 1000);
    };

    const interval = setInterval(createHeart, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute bottom-0 text-pink-300 opacity-60 animate-float-up"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.animationDuration}s`,
            transform: `scale(${heart.scale})`,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
};
