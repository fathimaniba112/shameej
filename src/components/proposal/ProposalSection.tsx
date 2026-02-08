import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Heart } from "lucide-react";

const tooltips = [
  "Nice try 😜",
  "You can't escape love!",
  "The answer is YES 😌",
  "Nope, not happening 💕",
  "I knew you'd say yes 😘",
  "You're stuck with me forever! 💖",
];

const ProposalSection = () => {
  const [saidYes, setSaidYes] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [tooltip, setTooltip] = useState("");
  const [showTooltip, setShowTooltip] = useState(false);

  const fireConfetti = useCallback(() => {
    // Center burst
    confetti({
      particleCount: 150,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#C98A7A", "#F2D7D5", "#E8DBC8", "#E04870", "#FFD93D", "#FF69B4"],
      zIndex: 100,
    });

    // Left burst
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#C98A7A", "#F2D7D5", "#FF69B4"],
        zIndex: 100,
      });
    }, 250);

    // Right burst
    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#C98A7A", "#F2D7D5", "#FF69B4"],
        zIndex: 100,
      });
    }, 400);

    // Encore
    setTimeout(() => {
      confetti({
        particleCount: 200,
        spread: 160,
        origin: { y: 0.4 },
        colors: ["#C98A7A", "#F2D7D5", "#E8DBC8", "#E04870", "#FF69B4", "#FFD700"],
        zIndex: 100,
      });
    }, 800);
  }, []);

  const handleYes = () => {
    setSaidYes(true);
    fireConfetti();
  };

  const moveNoButton = useCallback(() => {
    const x = (Math.random() - 0.5) * 350;
    const y = (Math.random() - 0.5) * 250;
    setNoPosition({ x, y });

    const idx = Math.floor(Math.random() * tooltips.length);
    setTooltip(tooltips[idx]);
    setShowTooltip(true);

    setTimeout(() => setShowTooltip(false), 1500);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Starry background */}
      <div className="absolute inset-0 starry-gradient" />

      {/* Stars */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-primary-foreground animate-twinkle"
            style={{
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* Floating hearts */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-heart/20"
          style={{
            left: `${10 + i * 12}%`,
            fontSize: `${20 + i * 5}px`,
          }}
          animate={{
            y: [100, -100],
            opacity: [0, 0.4, 0],
            rotate: [0, 360],
          }}
          transition={{
            duration: 6 + i * 1.5,
            repeat: Infinity,
            delay: i * 0.8,
          }}
        >
          ♥
        </motion.div>
      ))}

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        <AnimatePresence mode="wait">
          {!saidYes ? (
            <motion.div
              key="proposal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
            >
              {/* Ring emoji */}
              <motion.div
                className="text-6xl md:text-7xl mb-8"
                animate={{ scale: [1, 1.15, 1, 1.15, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                💍
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="font-serif text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6"
              >
                Will you marry me…{" "}
                <span className="text-romantic-gradient italic block mt-2">
                  all over again?
                </span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="text-primary-foreground/70 font-sans text-lg md:text-xl mb-12"
              >
                Will you continue this beautiful journey with me forever?
              </motion.p>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative min-h-[120px]">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYes}
                  className="px-10 py-5 bg-heart text-primary-foreground rounded-full font-sans font-bold text-xl shadow-2xl shadow-heart/30 animate-glow-pulse z-10"
                >
                  Yes, Forever ❤️
                </motion.button>

                <div className="relative">
                  <motion.button
                    animate={{
                      x: noPosition.x,
                      y: noPosition.y,
                      rotate: noPosition.x / 8,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                    onMouseEnter={moveNoButton}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      moveNoButton();
                    }}
                    className="px-8 py-4 border-2 border-primary-foreground/30 text-primary-foreground/50 rounded-full font-sans font-semibold text-lg hover:border-primary-foreground/50 transition-colors cursor-pointer"
                  >
                    No 😢
                  </motion.button>

                  {/* Tooltip */}
                  <AnimatePresence>
                    {showTooltip && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.8 }}
                        animate={{ opacity: 1, y: -10, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.8 }}
                        className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap"
                        style={{
                          transform: `translate(calc(-50% + ${noPosition.x}px), calc(-3rem + ${noPosition.y}px))`,
                        }}
                      >
                        <div className="bg-primary-foreground/90 text-foreground px-4 py-2 rounded-full text-sm font-sans font-medium shadow-lg">
                          {tooltip}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="yes-response"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", duration: 0.8, bounce: 0.4 }}
              className="text-center"
            >
              <motion.div
                className="text-7xl md:text-8xl mb-8"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, repeat: 2 }}
              >
                💖
              </motion.div>

              <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary-foreground mb-6">
                You just made me the{" "}
                <span className="text-romantic-gradient">happiest person</span>{" "}
                alive.
              </h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="font-script text-2xl md:text-3xl text-primary-foreground/80"
              >
                I love you more than you'll ever know 💕
              </motion.p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8 flex justify-center gap-2"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.span
                    key={i}
                    animate={{ y: [0, -10, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                    className="text-2xl"
                  >
                    <Heart
                      size={24}
                      className="text-heart"
                      fill="currentColor"
                    />
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProposalSection;