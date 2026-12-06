import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import Link from 'next/link';

const coinVariants = {
  rest: {
    rotateY: 0,
    scale: 1,
    color: '#d1d5db',
    borderColor: '#374151',
    boxShadow: '0 0 0 rgba(250, 204, 21, 0)',
  },
  hover: {
    rotateY: 360,
    scale: 1.08,
    color: '#facc15',
    borderColor: '#facc15',
    boxShadow: '0 0 20px rgba(250, 204, 21, 0.8)',
  },
};

const coinTransition = {
  rotateY: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
  scale: { duration: 0.7, ease: 'easeInOut' },
  color: { duration: 0.16, delay: 0.38 },
  borderColor: { duration: 0.16, delay: 0.38 },
  boxShadow: { duration: 0.22, delay: 0.34 },
};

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

  const number = '639926704874';
  const message = 'Hello Christian, I would like to enquire about your services.';
  const encodedMessage = encodeURIComponent(message);
  const appUrl = `whatsapp://send?phone=${number}&text=${encodedMessage}`;
  const webUrl = `https://web.whatsapp.com/send?phone=${number}&text=${encodedMessage}`;

  let appOpened = false;
  let fallbackTimer;

  const cleanup = () => {
    window.clearTimeout(fallbackTimer);
    document.removeEventListener('visibilitychange', handleVisibility);
    window.removeEventListener('blur', handleBlur);
  };

  const markAppOpened = () => {
    appOpened = true;
    cleanup();
  };

  const handleVisibility = () => {
    if (document.visibilityState === 'hidden') {
      markAppOpened();
    }
  };

  const handleBlur = () => {
    markAppOpened();
  };

  document.addEventListener('visibilitychange', handleVisibility);
  window.addEventListener('blur', handleBlur, { once: true });

  fallbackTimer = window.setTimeout(() => {
    cleanup();

    if (!appOpened && document.visibilityState !== 'hidden') {
      window.location.href = webUrl;
    }
  }, 1800);

  window.location.href = appUrl;
};

const Footer = () => {
  return (
    <footer className="bg-[#0f0f0f] text-gray-300 py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12 text-sm sm:text-base">
        <div>
          <Link href="#top">
            <img
              src="/img/chan-logo.webp"
              alt="Chan Logo"
              className="w-28 mb-4 cursor-pointer transition-transform duration-300 hover:scale-105"
            />
          </Link>

          <p className="text-gray-400 leading-relaxed">
            Creative developer & designer from the Philippines.
            Let’s build something amazing together.
          </p>
        </div>

        <div>
          <h4 className="text-yellow-400 font-semibold text-lg mb-4">
            Quick Links
          </h4>
          <ul className="space-y-3">
            <li>
              <a
                href="#about"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                About Me
              </a>
            </li>
            <li>
              <a
                href="#resume"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                Resume
              </a>
            </li>
            <li>
              <a
                href="#portfolio"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                Portfolio
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-yellow-400 transition-colors duration-200"
              >
                Contact Me
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-yellow-400 font-semibold text-lg mb-4">
            Connect
          </h4>
          <div className="flex gap-5 text-xl">
            <motion.a
              href={`https://web.whatsapp.com/send?phone=639926704874&text=${encodeURIComponent('Hello Christian, I would like to enquire about your services.')}`}
              onClick={handleWhatsAppClick}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center"
              style={{ perspective: 800 }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap="hover"
            >
              <motion.span
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 bg-black/20"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                variants={coinVariants}
                transition={coinTransition}
              >
                <FaWhatsapp />
              </motion.span>
            </motion.a>
            <motion.a
              href="mailto:penaleschristian45@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gmail"
              className="flex h-10 w-10 items-center justify-center"
              style={{ perspective: 800 }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap="hover"
            >
              <motion.span
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 bg-black/20"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                variants={coinVariants}
                transition={coinTransition}
              >
                <FaEnvelope />
              </motion.span>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/christian-penales-35aa98346"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center"
              style={{ perspective: 800 }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap="hover"
            >
              <motion.span
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 bg-black/20"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                variants={coinVariants}
                transition={coinTransition}
              >
                <FaLinkedin />
              </motion.span>
            </motion.a>
            <motion.a
              href="https://github.com/iChan26"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center"
              style={{ perspective: 800 }}
              initial="rest"
              animate="rest"
              whileHover="hover"
              whileTap="hover"
            >
              <motion.span
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-700 text-gray-300 bg-black/20"
                style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
                variants={coinVariants}
                transition={coinTransition}
              >
                <FaGithub />
              </motion.span>
            </motion.a>
          </div>
        </div>
      </div>

      <div className="mt-14 border-t border-gray-700 pt-5 text-center text-xs sm:text-sm text-gray-500">
        &copy; {new Date().getFullYear()} <span className="text-yellow-400">Chan</span>. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;