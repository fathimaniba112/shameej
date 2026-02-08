import { useState, useRef } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

const MusicToggle = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Reference to audio element
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggle = async () => {
    if (!audioRef.current) return;

    try {
      if (audioRef.current.paused) {
        const playPromise = audioRef.current.play();
        if (playPromise instanceof Promise) await playPromise.catch(() => {});
      } else {
        audioRef.current.pause();
      }
    } catch (e) {
      // Ignore play errors (autoplay policy)
    }
  };

  return (
    <>
      {/* 🎵 Background Music File (public/music) */}
      <audio
        ref={audioRef}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/music/jhol.mp3" type="audio/mpeg" />
        {/* Fallback text */}
        Your browser does not support the audio element.
      </audio>

      {/* Toggle button + track title */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          onClick={toggle}
          className="w-11 h-11 rounded-full glass-card flex items-center justify-center text-primary hover:bg-primary/10 transition-all duration-300 shadow-md"
          aria-label="Toggle music"
          title={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </motion.button>

        <div className="hidden md:flex flex-col items-start">
          <span className="text-sm font-sans font-medium text-foreground/90">Jhol — Maanu &amp; Annural Khalid</span>
          <span className="text-xs text-muted-foreground">{isPlaying ? "Playing" : "Paused"}</span>
        </div>
      </div>
    </>
  );
};

export default MusicToggle;
