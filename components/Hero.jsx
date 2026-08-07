import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { Typewriter } from "react-simple-typewriter";


export default function Hero() {
  return (
   <section
  id="hero"
  className="relative min-h-screen flex flex-col justify-center items-center text-white bg-[#0f0f1a] px-4 sm:px-6 lg:px-12 overflow-hidden"
>
  {/* Background Video */}
  <video
    className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 z-0"
    src="/vid/hero-bg.webm"
    autoPlay
    muted
    loop
    playsInline
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black bg-opacity-30 z-10" />

  {/* Content */}
  <div className="relative z-20 w-full max-w-7xl flex flex-col-reverse md:flex-row items-center justify-between gap-8 sm:gap-12 px-2 sm:px-4">
    
    {/* Text Section */}
    <div className="text-center md:text-left flex-1">
      <motion.p
        className="text-base sm:text-lg md:text-xl text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Hello, It's Me
      </motion.p>

      <motion.h1
        className="text-3xl sm:text-4xl lg:text-6xl font-extrabold mt-2 leading-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        Christian
      </motion.h1>

      <motion.h2
        className="text-lg sm:text-xl lg:text-2xl mt-3 font-bold text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        And I do
        <span className="text-yellow-400 font-extrabold neon-text block sm:inline">
          <Typewriter
            words={[
              " Web Development",
              " Web Design",
              " Graphic Design",
              " Basic SEO",
              " Full Stack Web Development",
            ]}
            loop
            cursor
            cursorStyle="|"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </span>
      </motion.h2>

      <motion.p
        className="mt-4 text-gray-400 max-w-md mx-auto md:mx-0 text-sm sm:text-base"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        I help businesses grow with expert digital services, including web development, graphic design, front-end and back-end optimization, SEO, and digital marketing. I've got you covered every step of the way.
      </motion.p>

      {/* Social Icons */}
      <motion.div
        className="flex gap-6 mt-6 justify-center md:justify-start"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[
          { Icon: FaFacebookF, link: "https://www.facebook.com/chan092600" },
          { Icon: FaInstagram, link: "https://www.instagram.com/_e.chan/" },
          { Icon: FaLinkedin, link: "https://www.linkedin.com/in/christian-penales-35aa98346" },
          { Icon: FaGithub, link: "https://github.com/iChan26" },
        ].map(({ Icon, link }, idx) => (
          <a
            key={idx}
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="relative group w-10 h-5 sm:h-6 overflow-hidden border-b-2 border-white hover:border-yellow-400"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 ease-out">
              <Icon className="text-white group-hover:text-yellow-400 text-xl" />
            </div>
          </a>
        ))}
      </motion.div>

    {/* CV Button */}
<motion.a
  href="https://drive.google.com/file/d/16sByoSIWRqaqMw4GAs__oP-arxPyYwwj/view?usp=sharing"
  target="_blank"
  rel="noopener noreferrer"
  className="cursor-hover shine-hover relative group mt-8 w-[160px] h-[48px] inline-block rounded-full overflow-hidden bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 shadow-lg text-[#211c1c] font-semibold transition-shadow duration-300"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1 }}
>
  {/* Front layer text */}
  <div className="absolute inset-0 flex items-center justify-center text-base transition-transform duration-500 group-hover:-translate-y-full z-10">
    View CV
  </div>

  {/* Icon layer on hover */}
  <div className="absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-500 group-hover:translate-y-0 z-10">
    <img src="/svg/resume.svg" alt="View" className="w-13 h-9" />
  </div>
</motion.a>

    </div>

   {/* Profile Image */}
<motion.div
  className="flex-1 flex justify-center items-center"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 0.5 }}
>
  <motion.div
    animate={{
      y: [0, -10, 0],
    }}
    transition={{
      y: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
    }}
    className="relative isolate w-[70%] max-w-xs sm:max-w-sm mt-[50px] md:max-w-md lg:max-w-lg aspect-[4/5]"
    style={{ willChange: "transform" }}
  >
    {/* Animated hex/shield background */}
    <motion.div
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
          "drop-shadow(0 0 10px rgba(250, 204, 21, 0.28)) drop-shadow(0 0 20px rgba(251, 191, 36, 0.16))",
      }}
    >
      {/* Inner face keeps the bright outer hex visible like a frame */}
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

      {/* Subtle inner geometry from the reference badge */}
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
    </motion.div>

    {/* Single glowing line continuously travels around the shield border */}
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
      <motion.polygon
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
            "drop-shadow(0 0 3px rgba(255, 247, 178, 1)) drop-shadow(0 0 8px rgba(255, 215, 0, 1)) drop-shadow(0 0 16px rgba(255, 193, 7, 0.9)) drop-shadow(0 0 26px rgba(245, 158, 11, 0.62))",
        }}
        animate={{ strokeDashoffset: [0, -100] }}
        transition={{
          duration: 3.4,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </svg>

    <img
      src="/img/profile-logo2.webp"
      alt="Christian"
      className="relative z-10 w-full h-full object-contain pointer-events-none select-none"
      draggable="false"
      style={{
        clipPath:
          "polygon(50% 18.5%, 91% 38%, 91% 76%, 50% 96%, 9% 76%, 9% 38%)",
      }}
    />

    {/* Head layer stays outside/above the shield while the body remains clipped inside */}
    <img
      src="/img/profile-logo2.webp"
      alt=""
      aria-hidden="true"
      className="absolute inset-0 z-20 w-full h-full object-contain pointer-events-none select-none"
      draggable="false"
      style={{ clipPath: "inset(0 23% 55% 23%)" }}
    />
  </motion.div>
</motion.div>

  </div>
</section>

    
  );
}
