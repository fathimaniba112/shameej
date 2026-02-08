import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const reasons = [
  {
    text: "You make ordinary days magical",
    emoji: "✨",
  },
  {
    text: "You believe in me even when I don't",
    emoji: "🌟",
  },
  {
    text: "You make me laugh when I need it most",
    emoji: "😂",
  },
  {
    text: "You are my peace in a chaotic world",
    emoji: "🕊️",
  },
  {
    text: "You are my best friend, always",
    emoji: "👫",
  },
  {
    text: "You love me unconditionally",
    emoji: "💝",
  },
  {
    text: "Your smile lights up my darkest days",
    emoji: "🌅",
  },
  {
    text: "You make me want to be better",
    emoji: "💪",
  },
  {
    text: "Home is wherever you are",
    emoji: "🏡",
  },
];

const WhyILoveYou = () => {
  return (
    <section className="py-20 md:py-32 px-6 romantic-gradient relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 text-primary/10 text-8xl font-serif pointer-events-none select-none">
        ❝
      </div>
      <div className="absolute bottom-10 right-10 text-primary/10 text-8xl font-serif pointer-events-none select-none rotate-180">
        ❝
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-script text-2xl md:text-3xl text-primary mb-3">
            From the heart
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Why I Love You ❤️
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <div className="glass-card p-6 h-full relative overflow-hidden transition-all duration-500 hover:shadow-xl group-hover:border-primary/30">
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />

                {/* Floating heart */}
                <motion.div
                  className="absolute top-3 right-3 text-primary/20 group-hover:text-primary/40 transition-colors"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                >
                  <Heart size={16} fill="currentColor" />
                </motion.div>

                <div className="relative z-10">
                  <span className="text-3xl mb-4 block">{reason.emoji}</span>
                  <p className="font-serif text-lg text-foreground font-medium leading-relaxed">
                    {reason.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyILoveYou;