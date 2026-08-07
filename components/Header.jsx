import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import Link from 'next/link';
import { motion } from "framer-motion";

export default function Header() {
  const [scrolledUp, setScrolledUp] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 50) {
        setScrolledUp(false);
      } else {
        setScrolledUp(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
  <motion.div
      initial={{ opacity: 0, y: -120 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 5, duration: 1, ease: "easeOut" }}
>
    {/* Desktop Header */}
<header
  className={`hidden md:block fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-5xl transition-all duration-300 px-4 
    ${scrolledUp ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"}
  `}
>
  <div className="glow-border">
    <div className="text-white px-6 py-3 rounded-full flex items-center justify-between shadow-lg transition-all duration-300">
      <Link href="#top">
        <img
          src="/img/chan-logo.webp"
          alt="CHAN Logo"
          className="h-8 sm:h-10 object-contain"
        />
      </Link>

      <nav className="flex items-center space-x-6 text-sm font-bold">
        <a href="#about" className="hover:text-yellow-400 transition">About Me</a>
        <a href="#resume" className="hover:text-yellow-400 transition">Resume</a>
        <a href="#portfolio" className="hover:text-yellow-400 transition">Portfolio</a>
        <a href="#contact" className="hover:text-yellow-400 transition">Contact Me</a>
      </nav>

 <button
  onClick={() =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }
  className="relative overflow-hidden ml-4 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 
             text-[#211c1c] px-5 py-2 rounded-full text-sm shadow-md
             transition-transform duration-200 ease-in-out flex items-center gap-2 font-semibold"
>
  Hire Me
  <FaArrowRight className="text-xs transition-transform duration-300" />

  {/* Smooth animated shine overlay */}
  <span className="absolute inset-0 w-full h-full overflow-hidden">
    <span className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-80 animate-shine" />
  </span>
</button>

    </div>
  </div>
</header>

{/* Mobile Header (Bottom Nav) */}
<header
  className={`md:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-[95%] px-4 transition-all duration-300
    ${scrolledUp ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"}
  `}
>
  <div className="glow-border">
    <div className="text-white px-4 py-3 rounded-full shadow-md flex items-center justify-between">
      <nav className="flex items-center justify-between w-full text-xs">
        <a href="#about" className="flex flex-col items-center gap-1 hover:text-yellow-400 transition">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <circle cx="12" cy="8" r="3.25" />
            <path d="M5.75 19c.55-3.35 2.78-5.25 6.25-5.25s5.7 1.9 6.25 5.25" />
          </svg>
          About
        </a>
        <a href="#resume" className="flex flex-col items-center gap-1 hover:text-yellow-400 transition">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M7 3.75h6.5L18 8.25v12H7z" />
            <path d="M13.5 3.75v4.5H18" />
            <path d="M9.5 12h6M9.5 15h6M9.5 18h4" />
          </svg>
          Resume
        </a>
        <a href="#portfolio" className="flex flex-col items-center gap-1 hover:text-yellow-400 transition">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <path d="M4.25 8.5h15.5a1.75 1.75 0 0 1 1.75 1.75v7.5a1.75 1.75 0 0 1-1.75 1.75H4.25a1.75 1.75 0 0 1-1.75-1.75v-7.5A1.75 1.75 0 0 1 4.25 8.5Z" />
            <path d="M8.5 8.5V6.75A2.25 2.25 0 0 1 10.75 4.5h2.5a2.25 2.25 0 0 1 2.25 2.25V8.5" />
            <path d="M2.5 12.25c2.75 1.55 5.95 2.35 9.5 2.35s6.75-.8 9.5-2.35" />
            <path d="M10.5 13.5h3v2.25h-3z" />
          </svg>
          Portfolio
        </a>
        <a
          href="#contact"
          className="shine-button flex flex-col items-center gap-1 bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500
           text-[#211c1c] px-3 py-1 rounded-full text-xs font-semibold shadow transition-transform duration-200"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4"
          >
            <rect x="3.25" y="5.5" width="17.5" height="13" rx="2" />
            <path d="m4.5 7 7.5 5.5L19.5 7" />
          </svg>
          Hire
        </a>
      </nav>
    </div>
  </div>
</header>

  </motion.div>
);

}
