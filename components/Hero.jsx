import { useEffect, useRef, useState } from "react";
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

const TYPEWRITER_WORDS = [
  " Web Development",
  " Web Design",
  " Basic SEO",
  " Graphic Design",
  " Full Stack Web Development",
];

const HASH_CHARACTERS = "#@$%&*+=?/\\<>[]{}01";

function TypewriterEffect({ isActive }) {
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const [typewriterText, setTypewriterText] = useState("");
  const [isTypewriterGlitching, setIsTypewriterGlitching] = useState(true);

  useEffect(() => {
    if (!isActive) return undefined;

    const currentRole = TYPEWRITER_WORDS[typewriterIndex].trim();
    const currentWords = currentRole.split(" ");
    let revealedWordCount = 0;
    let elapsed = 0;
    let revealElapsed = 0;
    let isRevealing = false;
    let nextRoleTimeout;
    let scrambleInterval;

    const scrambleUnrevealedWords = () => {
      const scrambledRole = currentWords
        .map((word, index) => {
          if (index < revealedWordCount) return word;

          return word
            .split("")
            .map(
              () =>
                HASH_CHARACTERS[
                  Math.floor(Math.random() * HASH_CHARACTERS.length)
                ]
            )
            .join("");
        })
        .join(" ");

      setTypewriterText(` ${scrambledRole}`);
    };

    setIsTypewriterGlitching(true);
    scrambleUnrevealedWords();

    scrambleInterval = setInterval(() => {
      if (!isRevealing) {
        elapsed += 120;

        if (elapsed >= 480) {
          isRevealing = true;
          revealedWordCount = 1;
        }
      } else {
        revealElapsed += 120;

        if (revealElapsed >= 360) {
          revealElapsed = 0;
          revealedWordCount += 1;
        }
      }

      if (isRevealing && revealedWordCount >= currentWords.length) {
        clearInterval(scrambleInterval);
        setTypewriterText(` ${currentRole}`);
        setIsTypewriterGlitching(false);

        nextRoleTimeout = setTimeout(() => {
          setTypewriterIndex(
            (previousIndex) => (previousIndex + 1) % TYPEWRITER_WORDS.length
          );
        }, 1500);

        return;
      }

      scrambleUnrevealedWords();
    }, 120);

    return () => {
      clearInterval(scrambleInterval);
      clearTimeout(nextRoleTimeout);
    };
  }, [typewriterIndex, isActive]);

  return (
    <span className="text-yellow-400 font-extrabold neon-text block sm:inline sm:ml-2">
      <span
        className={`inline-block ${isActive && isTypewriterGlitching ? "hero-typewriter-glitch" : ""}`}
        aria-label={TYPEWRITER_WORDS[typewriterIndex].trim()}
      >
        <span aria-hidden="true">{typewriterText}</span>
      </span>
      <span aria-hidden="true" className={isActive ? "hero-typewriter-cursor" : ""}>
        |
      </span>
    </span>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        setIsVisible(visible);

        if (videoRef.current) {
          if (visible) {
            const playPromise = videoRef.current.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }
          } else {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppClick = (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();

    const number = "639926704874";
    const message = "Hello Christian, I would like to enquire about your services.";
    const encodedMessage = encodeURIComponent(message);
    const appUrl = `whatsapp://send?phone=${number}&text=${encodedMessage}`;
    const webUrl = `https://web.whatsapp.com/send?phone=${number}&text=${encodedMessage}`;

    let appOpened = false;
    let fallbackTimer;

    const cleanup = () => {
      window.clearTimeout(fallbackTimer);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("blur", handleBlur);
    };

    const markAppOpened = () => {
      appOpened = true;
      cleanup();
    };

    const handleVisibility = () => {
      if (document.visibilityState === "hidden") {
        markAppOpened();
      }
    };

    const handleBlur = () => {
      markAppOpened();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("blur", handleBlur, { once: true });

    fallbackTimer = window.setTimeout(() => {
      cleanup();

      if (!appOpened && document.visibilityState !== "hidden") {
        window.location.href = webUrl;
      }
    }, 1800);

    window.location.href = appUrl;
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center text-white bg-[#0f0f1a] px-4 sm:px-6 lg:px-12 overflow-hidden"
    >
      <style>{`
        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translate3d(0, 18px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes heroProfileFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -10px, 0);
          }
        }
        @keyframes heroShieldTravel {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -100;
          }
        }
        @keyframes heroCursorBlink {
          0%, 49% {
            opacity: 1;
          }
          50%, 100% {
            opacity: 0;
          }
        }
        @keyframes heroTypewriterGlitch {
          0%, 100% {
            transform: translate3d(0, 0, 0) skewX(0);
            opacity: 1;
          }
          25% {
            transform: translate3d(-1px, 0, 0) skewX(-1deg);
            opacity: 0.78;
          }
          50% {
            transform: translate3d(1px, 0, 0) skewX(1deg);
            opacity: 0.92;
          }
          75% {
            transform: translate3d(-0.5px, 0, 0) skewX(0);
            opacity: 0.82;
          }
        }
        .hero-enter {
          opacity: 0;
          animation: heroEnter 0.7s ease-out forwards;
        }
        .hero-enter-1 {
          animation-delay: 0.05s;
        }
        .hero-enter-2 {
          animation-delay: 0.2s;
        }
        .hero-enter-3 {
          animation-delay: 0.35s;
        }
        .hero-enter-4 {
          animation-delay: 0.5s;
        }
        .hero-enter-5 {
          animation-delay: 0.65s;
        }
        .hero-profile-float {
          animation: heroProfileFloat 3.2s ease-in-out infinite;
          will-change: transform;
        }
        .hero-shield-glow-active {
          animation: heroShieldTravel 3.4s linear infinite;
        }
        .hero-typewriter-glitch {
          animation: heroTypewriterGlitch 0.14s linear infinite;
          text-shadow: 0 0 7px rgba(250, 204, 21, 0.8), 0 0 14px rgba(245, 158, 11, 0.4);
        }
        .hero-typewriter-cursor {
          display: inline-block;
          animation: heroCursorBlink 0.8s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-enter,
          .hero-profile-float,
          .hero-shield-glow-active,
          .hero-typewriter-glitch,
          .hero-typewriter-cursor {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 z-0"
        src="/vid/hero-bg.webm"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />

      <div className="absolute inset-0 bg-black bg-opacity-30 z-10" />

      <div className="relative z-20 w-full max-w-7xl flex flex-col-reverse md:flex-row items-center justify-between gap-8 sm:gap-12 px-2 sm:px-4">
        <div className="text-center md:text-left flex-1">
          <p className="text-base sm:text-lg md:text-xl text-white hero-enter hero-enter-1">
            Hello, It's Me
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold mt-2 leading-tight hero-enter hero-enter-2">
            Christian
          </h1>

          <h2 className="text-lg sm:text-xl lg:text-2xl mt-3 font-bold text-white hero-enter hero-enter-3">
            And I do
            <TypewriterEffect isActive={isVisible} />
          </h2>

          <p className="mt-4 text-gray-400 max-w-md mx-auto md:mx-0 text-sm sm:text-base hero-enter hero-enter-4">
            I help businesses grow with expert digital services, including web development, graphic design, front-end and back-end optimization, SEO, and digital marketing. I've got you covered every step of the way.
          </p>

          <div className="flex gap-6 mt-6 justify-center md:justify-start hero-enter hero-enter-4">
            {[
              { Icon: FaWhatsapp, link: "https://web.whatsapp.com/send?phone=639926704874&text=Hello%20Christian%2C%20I%20would%20like%20to%20enquire%20about%20your%20services." },
              { Icon: FaEnvelope, link: "mailto:penaleschristian45@gmail.com" },
              { Icon: FaLinkedin, link: "https://www.linkedin.com/in/christian-penales-35aa98346" },
              { Icon: FaGithub, link: "https://github.com/iChan26" },
            ].map(({ Icon, link }, idx) => (
              <a
                key={idx}
                href={link}
                onClick={Icon === FaWhatsapp ? handleWhatsAppClick : undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group flex h-10 w-10 items-center justify-center overflow-visible border-0 sm:h-6 sm:overflow-hidden sm:border-b-2 sm:border-white sm:hover:border-yellow-400"
              >
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 sm:top-0 sm:translate-y-2 sm:transition-transform sm:duration-300 sm:ease-out sm:group-hover:translate-y-0">
                  <Icon className="text-white text-xl sm:group-hover:text-yellow-400 sm:transition-colors" />
                </div>
              </a>
            ))}
          </div>

          <a
            href="https://drive.google.com/file/d/19Mey9blX3B9R_iKrcCc9J8fZzjDvAmUQ/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-hover shine-hover relative group mt-8 w-[160px] h-[48px] inline-block rounded-full overflow-hidden bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 shadow-lg text-[#211c1c] font-semibold transition-shadow duration-300 hero-enter hero-enter-5"
          >
            <div className="absolute inset-0 flex items-center justify-center text-base transition-transform duration-500 group-hover:-translate-y-full z-10">
              View CV
            </div>

            <div className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-500 group-hover:translate-y-0 z-10">
              <img
                src="/svg/resume.svg"
                alt="View"
                className="w-13 h-9"
                loading="lazy"
                decoding="async"
              />
            </div>
          </a>
        </div>

        <div className="flex-1 flex justify-center items-center hero-enter hero-enter-3">
          <div
            className={`relative isolate w-[70%] max-w-xs sm:max-w-sm mt-[50px] md:max-w-md lg:max-w-lg aspect-[4/5] ${isVisible ? "hero-profile-float" : ""}`}
          >
            <div
              aria-hidden="true"
              className="absolute z-0"
              style={{
                left: "2%",
                right: "2%",
                top: "17%",
                bottom: "2%",
                clipPath:
                  "polygon(50% 0%, 95% 24%, 95% 75%, 50% 100%, 5% 75%, 5% 24%)",
                background:
                  "linear-gradient(145deg, #fde047 0%, #facc15 50%, #f59e0b 100%)",
                filter:
                  "drop-shadow(0 0 8px rgba(250, 204, 21, 0.24))",
              }}
            >
              <div
                className="absolute"
                style={{
                  inset: "2.6%",
                  clipPath:
                    "polygon(50% 0%, 95% 24%, 95% 75%, 50% 100%, 5% 75%, 5% 24%)",
                  background:
                    "linear-gradient(145deg, rgba(254, 240, 138, 0.94) 0%, rgba(250, 204, 21, 0.82) 48%, rgba(245, 158, 11, 0.88) 100%)",
                }}
              />

              <div
                className="absolute opacity-30"
                style={{
                  inset: "11%",
                  clipPath:
                    "polygon(50% 0%, 95% 24%, 95% 75%, 50% 100%, 5% 75%, 5% 24%)",
                  background:
                    "linear-gradient(145deg, rgba(255,255,255,0.24), rgba(250,204,21,0.06))",
                }}
              />
            </div>

            <svg
              aria-hidden="true"
              className="absolute z-[15] pointer-events-none overflow-visible"
              style={{
                left: "2%",
                right: "2%",
                top: "17%",
                bottom: "2%",
                width: "96%",
                height: "81%",
              }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <polygon
                className={isVisible ? "hero-shield-glow-active" : ""}
                points="50,0 95,24 95,75 50,100 5,75 5,24"
                pathLength={100}
                fill="none"
                stroke="#FFD700"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="12 88"
                vectorEffect="non-scaling-stroke"
                style={{
                  filter:
                    "drop-shadow(0 0 3px rgba(255, 247, 178, 0.9)) drop-shadow(0 0 7px rgba(255, 193, 7, 0.7))",
                }}
              />
            </svg>

            <img
              src="/img/Top-Down-Portrait-in-Black-semi-half.webp"
              alt="Christian"
              className="relative z-10 w-full h-full object-contain pointer-events-none select-none"
              draggable="false"
              decoding="async"
              fetchPriority="high"
              style={{
                clipPath:
                  "polygon(50% 18.5%, 91% 38%, 91% 76%, 50% 96%, 9% 76%, 9% 38%)",
              }}
            />

            <img
              src="/img/Top-Down-Portrait-in-Black-semi-half.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 z-20 w-full h-full object-contain pointer-events-none select-none"
              draggable="false"
              decoding="async"
              style={{ clipPath: "inset(0 23% 55% 23%)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}