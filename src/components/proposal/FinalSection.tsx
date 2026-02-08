import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

const FinalSection = () => {
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  return (
    <section className="py-20 md:py-32 px-6 romantic-gradient relative overflow-hidden">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-2xl md:text-3xl text-primary mb-6">
            And so the story continues…
          </p>

          <h2 className="font-serif text-2xl md:text-4xl lg:text-5xl font-bold text-foreground leading-relaxed mb-8">
            No matter what life brings,{" "}
            <span className="text-romantic-gradient">I choose you.</span>
            <br />
            Every day.{" "}
            <span className="italic">Forever.</span>
          </h2>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-3 mb-12"
          >
            {[...Array(3)].map((_, i) => (
              <motion.span
                key={i}
                animate={{ scale: [1, 1.3, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
                className="text-primary text-2xl"
              >
                ♥
              </motion.span>
            ))}
          </motion.div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="pt-8 border-t border-border/50"
        >
          <p className="font-sans text-muted-foreground text-sm mb-4">
            Made with all my love ❤️To My Dearest Husband
          </p>

          {/* Easter egg heart */}
          <button
            onClick={() => setShowEasterEgg(!showEasterEgg)}
            className="mx-auto flex items-center justify-center w-8 h-8 rounded-full hover:bg-primary/10 transition-colors group"
            aria-label="Secret message"
          >
            <Heart
              size={16}
              className="text-primary/40 group-hover:text-primary transition-colors"
              fill="currentColor"
            />
          </button>

          {/* Easter egg message */}
          <AnimatePresence>
            {showEasterEgg && (
              <motion.div
                initial={{ opacity: 0, y: 10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: 10, height: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-4 overflow-hidden"
              >
                <div className="glass-card p-6 max-w-sm mx-auto">
                  <p className="font-script text-xl text-primary mb-2">
                    Secret message 💖
                  </p>
                  <p className="font-sans text-foreground/80 text-sm leading-relaxed">
                    If you found this, know that even in the smallest, hidden corners of this world,
                     my love for you exists. You are my everything — today, tomorrow, and for all
                      the tomorrows after that. 🌹
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalSection;