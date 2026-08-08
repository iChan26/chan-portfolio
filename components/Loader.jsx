import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const subtitleText = "WEB & WEBSITE SPECIALIST";
  const hashCharacters = "#@$%&*+=?/\\<>[]{}01";
  const [glitchSubtitle, setGlitchSubtitle] = useState(
    subtitleText.replace(/[^\s]/g, "#")
  );
  const [isSubtitleGlitching, setIsSubtitleGlitching] = useState(true);
  const statusText = "Initializing Portfolio...";

  useEffect(() => {
    // Progress bar logic
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Add small delay before fading out for smoother transition
          setTimeout(() => {
            setIsVisible(false); // triggers AnimatePresence exit
          }, 300);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Once loader is fully hidden, trigger onFinish
    if (!isVisible && progress === 100) {
      const timeout = setTimeout(() => {
        onFinish(); // Only finish AFTER fade-out
      }, 800); // Match motion exit duration

      return () => clearTimeout(timeout);
    }
  }, [isVisible, progress, onFinish]);

  useEffect(() => {
    // Glitchy hash scramble animation with a simultaneous final reveal
    let scrambleInterval;
    let revealTimeout;

    const startTimeout = setTimeout(() => {
      scrambleInterval = setInterval(() => {
        const scrambledText = subtitleText
          .split("")
          .map((character) => {
            if (character === " ") return " ";

            return hashCharacters[
              Math.floor(Math.random() * hashCharacters.length)
            ];
          })
          .join("");

        setGlitchSubtitle(scrambledText);
      }, 42);

      revealTimeout = setTimeout(() => {
        clearInterval(scrambleInterval);
        setGlitchSubtitle(subtitleText);
        setIsSubtitleGlitching(false);
      }, 1050);
    }, 400);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(revealTimeout);
      clearInterval(scrambleInterval);
    };
  }, []);

  return (
    <AnimatePresence>
  {isVisible && (
    <motion.div
      className="fixed inset-0 z-[9999] overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* BW background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover filter grayscale"
        src="/vid/loader-bg.webm"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Strong dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-80" />

      {/* Centered content */}
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-4">
        {/* Logo */}
        <motion.img
          src="/img/chan-logo.gif"
          alt="CHAN Logo"
          className="h-16 sm:h-24 object-contain"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />

        {/* Subtitle */}
        <motion.p
          className="mt-4 tracking-widest font-medium"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={
            isSubtitleGlitching
              ? {
                  opacity: [0.35, 1, 0.65, 1],
                  x: [0, -2, 2, -1, 0],
                  skewX: [0, -4, 3, -2, 0],
                  textShadow: [
                    "0 0 4px rgba(255, 215, 0, 0.55)",
                    "-2px 0 8px rgba(255, 196, 0, 0.95), 2px 0 10px rgba(255, 225, 72, 0.85)",
                    "2px 0 7px rgba(255, 179, 0, 0.9), -2px 0 9px rgba(255, 235, 110, 0.9)",
                    "0 0 8px rgba(255, 205, 0, 0.8)",
                  ],
                }
              : {
                  opacity: 1,
                  x: 0,
                  skewX: 0,
                  scale: [0.98, 1.025, 1],
                  textShadow: [
                    "0 0 4px rgba(255, 225, 100, 0.9), 0 0 10px rgba(255, 193, 7, 0.75)",
                    "0 0 7px rgba(255, 235, 140, 1), 0 0 16px rgba(255, 193, 7, 0.95), 0 0 26px rgba(255, 160, 0, 0.55)",
                    "0 0 5px rgba(255, 225, 100, 0.95), 0 0 12px rgba(255, 193, 7, 0.8), 0 0 20px rgba(255, 160, 0, 0.4)",
                  ],
                }
          }
          transition={
            isSubtitleGlitching
              ? { duration: 0.14, repeat: Infinity, ease: "linear" }
              : { duration: 0.22, ease: "easeOut" }
          }
          aria-label={subtitleText}
        >
          <span
            aria-hidden="true"
            className="inline-block"
            style={{
              color: "#fff8d6",
              WebkitTextStroke: "0.65px #ffd21f",
              paintOrder: "stroke fill",
            }}
          >
            {glitchSubtitle}
          </span>
        </motion.p>

        {/* Progress Bar */}
        <div className="mt-10 w-full max-w-md">
          <div className="relative w-full h-2 rounded-full overflow-hidden bg-gray-700">
            <div
              className="h-full transition-all duration-100 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-sm">{progress}%</div>
        </div>

        {/* Typewriter synced to progress */}
        <p className="mt-4 text-sm">
          {statusText.slice(0, Math.floor((progress / 100) * statusText.length))}
          <span className="border-r-2 ml-1 animate-pulse" />
        </p>
      </div>
    </motion.div>
  )}
</AnimatePresence>


  );
}
