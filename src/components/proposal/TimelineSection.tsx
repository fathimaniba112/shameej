import { motion } from "framer-motion";
import { Heart, Moon, Laugh, Shield, Trophy, Sparkles } from "lucide-react";
const milestones = [
  {
    icon: Sparkles,
    title: "First Girl Kanal 💫",
    date: "The beginning",
    description:
      "This was where our story truly started — the first step into something beautiful, even before we realized how special it would become.",
    side: "left" as const,
  },
{
  icon: Sparkles,
  title: "24th Oct — Nikah Date Fixed 🤍✨",
  date: "Friday, 24th October",
  description:
    "The day my family came to your house… and the most beautiful decision was made. Our nikah date was fixed, and our journey toward forever truly began.",
  side: "right" as const,
},


 {
  icon: Moon,
  title: "26th Oct — Dress Shopping for Nikah 🌙👗",
  date: "26th October",
  description:
    "That unforgettable Sunday… the day I went with you and your family to choose dresses for our nikah. A beautiful moment full of excitement, love, and the beginning of our forever preparations.",
  side: "left" as const,
},

  {
    icon: Heart,
    title: "Nikah Day ❤️",
    date: "2nd November",
    description:
      "The day our love became official. A sacred moment, a lifetime promise — the most beautiful beginning of forever.",
    side: "right" as const,
  },
  {
    icon: Trophy,
    title: "Couple Photo Session 📸🥹",
    date: "2nd November",
    description:
      "Our nikah day felt even more magical with those couple photos — capturing love, smiles, and the start of our journey together.",
    side: "left" as const,
  },
  {
    icon: Shield,
    title: "First Day at Your House 🏡",
    date: "7th November",
    description:
      "The day I came to stay at your home for the first time… a new chapter of closeness, love, and togetherness began.",
    side: "right" as const,
  },
{
  icon: Laugh,
  title: "Our Nikah Couple Photo Session 😂📸",
  date: "2nd November",
  description:
    "That day during our nikah couple photo session… the smiles, the shyness, the little funny moments — it was pure happiness captured forever.",
  side: "left" as const,
},

  {
    icon: Shield,
    title: "Our Biggest Challenge 💪",
    date: "18th November",
    description:
      "That day you scolded me when I rested my head in the car while you asked me to check behind… even in anger, it showed how much you care and protect me.",
    side: "right" as const,
  },
  {
    icon: Heart,
    title: "Today ❤️",
    date: "Right now",
    description:
      "Here we are… still choosing each other, still learning, still loving, and still writing our story together.",
    side: "left" as const,
  },
];


const TimelineSection = () => {
  return (
    <section id="timeline" className="py-20 md:py-32 px-6 bg-background relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-script text-2xl md:text-3xl text-primary mb-3">
            Our Journey
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Our Story Together
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20 md:-translate-x-0.5" />

          <div className="space-y-12 md:space-y-16">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: milestone.side === "left" ? -40 : 40, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  milestone.side === "right" ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 md:left-1/2 w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/30 md:-translate-x-1.5 -translate-x-1.5 mt-6 z-10" />

                {/* Content card */}
                <div
                  className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${
                    milestone.side === "left" ? "md:pr-8" : "md:pl-8"
                  }`}
                >
                  <div className="glass-card p-6 group hover:shadow-lg transition-all duration-500">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <milestone.icon size={18} className="text-primary" />
                      </div>
                      <span className="text-sm font-sans font-medium text-muted-foreground">
                        {milestone.date}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground font-sans leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;