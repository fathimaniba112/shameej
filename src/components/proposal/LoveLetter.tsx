import { motion } from "framer-motion";

const LoveLetter = () => {
  return (
    <section className="py-20 md:py-32 px-6 romantic-gradient relative overflow-hidden">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <p className="font-script text-2xl md:text-3xl text-primary mb-3">
            A letter for you
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            My Love Letter 💌
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          {/* Paper card */}
          <div className="paper-texture rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
            {/* Decorative corner */}
            <div className="absolute top-4 left-4 text-primary/15 text-4xl pointer-events-none">
              ♥
            </div>
            <div className="absolute bottom-4 right-4 text-primary/15 text-4xl pointer-events-none">
              ♥
            </div>

            {/* Letter content */}
            <div className="relative z-10">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="font-script text-2xl md:text-3xl text-primary mb-6"
              >
                My Dearest Husband Mr Shammeeej,
              </motion.p>

              <div className="space-y-4 font-sans text-foreground/80 leading-relaxed text-base md:text-lg">
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                >
                  From the moment you came into my life, everything changed. The world became brighter, my days became warmer, and my heart found its home.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 }}
                >
                  You are not just the love of my life — you are my life. Every breath I take, every dream I have, they all lead back to you. You have shown me what it means to be truly loved, to be cherished, and to be seen for exactly who I am.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 }}
                >
                  Through our nikah, we made a promise before Allah — to love, to protect, and to be there for each other. Today, I want you to know that my love for you has only grown stronger, deeper, and more infinite with every passing day.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.1 }}
                >
                  You are my answered prayer, my greatest blessing, my everything. I would choose you in every lifetime, in every world, in every version of reality.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.3 }}
                  className="font-serif italic text-foreground text-lg md:text-xl"
                >
                  I love you more than words could ever say. And I will spend forever proving it. 💖
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5 }}
                className="mt-8 text-right"
              >
                <p className="font-script text-2xl md:text-3xl text-primary">
                  By Your Loving Wife Mrs Shameeej
                </p>
                <p className="font-script text-xl text-primary/70 mt-1">
                  ❤️
                </p>
              </motion.div>
            </div>
          </div>

          {/* Shadow/depth effect */}
          <div className="absolute -bottom-2 left-4 right-4 h-4 bg-foreground/5 rounded-b-3xl blur-sm" />
        </motion.div>
      </div>
    </section>
  );
};

export default LoveLetter;