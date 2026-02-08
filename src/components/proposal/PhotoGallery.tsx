import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Heart } from "lucide-react";
import img1 from "../../img/1.jpeg";
import img2_1 from "../../img/2.1.jpeg";
import img2 from "../../img/2.jpeg";
import img3 from "../../img/3.jpeg";
import img5 from "../../img/5.jpeg";
import img6 from "../../img/6.jpeg";

interface Photo {
  id: number;
  src: string;
  gradient: string;
  caption: string;
}

const photos: Photo[] = [
  { id: 1, src: img1, gradient: "from-primary/30 to-blush", caption: "Our first memory together 💫" },
  { id: 2, src: img2_1, gradient: "from-blush to-champagne", caption: "Adventures with you 🌍" },
  { id: 3, src: img2, gradient: "from-champagne to-warm-glow/30", caption: "Your beautiful smile 😊" },
  { id: 4, src: img3, gradient: "from-warm-glow/30 to-primary/20", caption: "Where it all began ✨" },
  { id: 5, src: img5, gradient: "from-primary/20 to-blush", caption: "Us, always 💕" },
  { id: 6, src: img6, gradient: "from-blush to-primary/30", caption: "Forever grateful for you 🙏" },
];

const PhotoGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <section className="py-20 md:py-32 px-6 bg-background relative">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-script text-2xl md:text-3xl text-primary mb-3">
            Captured moments
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground">
            Our Memories 📸
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelectedPhoto(photo)}
              className="cursor-pointer group"
            >
              <div
                className={`relative aspect-square rounded-2xl overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500`}
              >
                {/* Image display */}
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover"
                />

                {/* Caption overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-foreground/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-primary-foreground text-xs md:text-sm font-sans font-medium">
                    {photo.caption}
                  </p>
                </div>

                {/* Corner heart */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart size={16} className="text-primary-foreground/70" fill="currentColor" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-muted-foreground text-sm font-sans italic"
        >
          ✨ Click on any photo to view it in full screen
        </motion.p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 backdrop-blur-sm p-6"
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={`aspect-square rounded-3xl shadow-2xl flex items-center justify-center overflow-hidden`}
              >
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="text-primary-foreground font-serif text-lg">
                  {selectedPhoto.caption}
                </p>
              </div>
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center text-foreground hover:bg-background transition-colors shadow-lg"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;