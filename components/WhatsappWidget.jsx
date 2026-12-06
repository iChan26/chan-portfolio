import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WhatsappWidget() {
  const [showChatButton, setShowChatButton] = useState(false);

  useEffect(() => {
    const showBtnTimer = setTimeout(() => setShowChatButton(true), 7000);
    return () => clearTimeout(showBtnTimer);
  }, []);

  const openWhatsApp = (event) => {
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
    <>
      <AnimatePresence>
        {showChatButton && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="ichan-chat-launcher fixed left-4 z-[9999] md:left-6"
          >
            <motion.button
              type="button"
              aria-label="Open WhatsApp chat with Christian"
              onClick={openWhatsApp}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.93 }}
              animate={{ rotate: [0, -3, 3, -2, 2, 0], x: [0, -1, 1, -1, 1, 0], scale: [1, 1.015, 1] }}
              transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 0.8, repeatType: "loop", ease: "easeInOut" }}
              className="ichan-whatsapp-launcher group relative flex h-[76px] w-[76px] items-center justify-center border-0 bg-transparent p-0 outline-none sm:h-[88px] sm:w-[88px]"
            >
              <img
                src="/img/whatsapp-btn.webp"
                alt="Open WhatsApp"
                className="relative z-10 h-full w-full select-none object-contain"
                draggable="false"
                loading="eager"
                decoding="async"
              />

              <span className="ichan-whatsapp-shimmer" aria-hidden="true" />

              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="absolute -right-0.5 -top-0.5 z-30 flex h-[20px] w-[20px] items-center justify-center rounded-full border-2 border-white bg-red-600 text-[10px] font-bold leading-none text-white"
              >
                1
              </motion.span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .ichan-chat-launcher {
          bottom: calc(1.5rem + env(safe-area-inset-bottom, 0px));
        }

        .ichan-whatsapp-launcher {
          isolation: isolate;
          overflow: visible;
          -webkit-tap-highlight-color: transparent;
          cursor: pointer;
        }

        .ichan-whatsapp-launcher img {
          pointer-events: none;
        }

        .ichan-whatsapp-shimmer {
          position: absolute;
          z-index: 20;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            112deg,
            transparent 38%,
            rgba(255, 255, 255, 0.12) 44%,
            rgba(255, 255, 255, 0.95) 50%,
            rgba(255, 255, 255, 0.22) 56%,
            transparent 62%
          );
          background-size: 240% 100%;
          background-repeat: no-repeat;
          background-position: 150% 0;
          mix-blend-mode: screen;
          -webkit-mask-image: url("/img/whatsapp-btn.webp");
          mask-image: url("/img/whatsapp-btn.webp");
          -webkit-mask-repeat: no-repeat;
          mask-repeat: no-repeat;
          -webkit-mask-position: center;
          mask-position: center;
          -webkit-mask-size: contain;
          mask-size: contain;
          mask-mode: alpha;
          opacity: 0;
          animation: ichanWhatsappShimmer 6s linear infinite;
        }

        @keyframes ichanWhatsappShimmer {
          0%, 8% {
            background-position: 150% 0;
            opacity: 0;
          }

          10% {
            background-position: 150% 0;
            opacity: 1;
          }

          38% {
            background-position: -150% 0;
            opacity: 1;
          }

          40%, 100% {
            background-position: -150% 0;
            opacity: 0;
          }
        }

        @media (min-width: 768px) {
          .ichan-chat-launcher {
            bottom: 1.5rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ichan-whatsapp-shimmer {
            animation: none;
            opacity: 0;
          }
        }
      `}</style>
    </>
  );
}