import { useMemo } from "react";

const FloatingElements = () => {
  const hearts = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: `heart-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 10 + Math.random() * 15,
        size: 12 + Math.random() * 18,
        opacity: 0.08 + Math.random() * 0.15,
      })),
    []
  );

  const petals = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: `petal-${i}`,
        left: Math.random() * 100,
        delay: Math.random() * 20,
        duration: 12 + Math.random() * 18,
        size: 10 + Math.random() * 14,
        opacity: 0.1 + Math.random() * 0.2,
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {/* Floating hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float-heart text-heart"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity,
          }}
        >
          ♥
        </div>
      ))}

      {/* Falling petals */}
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute animate-fall-petal"
          style={{
            left: `${petal.left}%`,
            animationDelay: `${petal.delay}s`,
            animationDuration: `${petal.duration}s`,
            fontSize: `${petal.size}px`,
            opacity: petal.opacity,
          }}
        >
          🌸
        </div>
      ))}
    </div>
  );
};

export default FloatingElements;