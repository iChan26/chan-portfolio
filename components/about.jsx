import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  const stats = [
    { value: 3, label: "Years\nexperience" },
    { value: 12, label: "Completed\nproject" },
    { value: 7, label: "Companies\nworked" },
  ];

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center text-white bg-[#0d0c0c] px-4 sm:px-6 lg:px-12 overflow-hidden"
    >
      <motion.div
        className="relative z-10 w-full max-w-7xl flex flex-col md:flex-row-reverse items-center justify-between gap-8 sm:gap-12 px-2 sm:px-4"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Right Side - Content */}
        <div className="flex-1 space-y-5 text-center md:text-left">
          {/* Mobile-Only Image (enlarged) */}
          <div className="md:hidden flex justify-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="relative isolate w-[70%] max-w-xs sm:max-w-sm mt-[50px] md:max-w-md lg:max-w-lg aspect-[4/5]"
              style={{ willChange: "transform" }}
            >
              {/* Inverted triangle card - matched to Hero profile/card footprint */}
              <motion.div
                aria-hidden="true"
                className="absolute z-0"
                style={{
                  left: "2%",
                  right: "2%",
                  top: "17%",
                  bottom: "2%",
                  clipPath: "polygon(5% 0%, 95% 0%, 50% 100%)",
                  background:
                    "linear-gradient(145deg, #fde047 0%, #facc15 50%, #f59e0b 100%)",
                  filter:
                    "drop-shadow(0 0 10px rgba(250, 204, 21, 0.34)) drop-shadow(0 0 22px rgba(251, 191, 36, 0.22))",
                }}
              >
                <div
                  className="absolute"
                  style={{
                    inset: "2.6%",
                    clipPath: "polygon(5% 0%, 95% 0%, 50% 100%)",
                    background:
                      "linear-gradient(145deg, #191814 0%, #12110f 52%, #0d0c0c 100%)",
                  }}
                />
              </motion.div>

              {/* Neon card line and single glowing segment circulating around the triangle */}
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
                  points="5,0 95,0 50,100"
                  pathLength={100}
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  style={{
                    filter:
                      "drop-shadow(0 0 3px rgba(255, 247, 178, 0.9)) drop-shadow(0 0 9px rgba(255, 215, 0, 0.72))",
                    opacity: 0.8,
                  }}
                />
                <motion.polygon
                  points="5,0 95,0 50,100"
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
                src="/img/about-profile.webp"
                alt="About Profile"
                className="relative z-10 w-full h-full object-cover pointer-events-none"
                style={{
                  clipPath: "polygon(9% 18.5%, 91% 18.5%, 50% 96%)",
                }}
              />

              {/* Head layer stays outside/above the triangle while the body remains clipped inside */}
              <img
                src="/img/about-profile.webp"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 z-20 w-full h-full object-cover pointer-events-none select-none"
                draggable="false"
                style={{
                  clipPath:
                    "polygon(28% 0%, 76% 0%, 76% 30%, 73% 38%, 68% 46%, 62% 51%, 42% 51%, 36% 46%, 31% 38%, 28% 30%)",
                }}
              />
            </motion.div>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold mt-2 leading-tight">
            About Me
          </h2>
          <p className="text-yellow-400 text-base sm:text-lg md:text-xl font-semibold">
            Introduction
          </p>
          <h3 className="text-sm text-gray-300 uppercase tracking-widest">
            about
          </h3>
          <p className="mt-4 text-gray-400 max-w-md mx-auto md:mx-0 text-sm sm:text-base">
            I am a 4-year Bachelor's degree holder in Information Technology (BSIT),
            specializing as a Full Stack Web Developer, Graphic Designer, and Web Designer.
            I focus on front-end and back-end development, UI/UX design, SEO, and digital marketing.
            I create high-quality, user-friendly websites that drive engagement and support business growth.
          </p>

          {/* Stats Section */}
          <div
            ref={ref}
            className="grid grid-cols-3 gap-4 mt-6 text-center md:text-left"
          >
            {stats.map(({ value, label }, i) => (
              <div key={i}>
                <h4 className="text-yellow-400 text-3xl sm:text-4xl lg:text-6xl font-extrabold mt-2 leading-tight">
                  {inView && (
                    <CountUp
                      start={0}
                      end={value}
                      duration={2}
                      delay={i * 0.3}
                      suffix="+"
                    />
                  )}
                </h4>
                <p className="mt-4 text-gray-400 max-w-md mx-auto md:mx-0 text-sm sm:text-base whitespace-pre-line">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Image (Hidden on Mobile) */}
        <div className="hidden md:flex flex-1 justify-center items-center">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="relative isolate w-[70%] max-w-xs sm:max-w-sm mt-[50px] md:max-w-md lg:max-w-lg aspect-[4/5]"
            style={{ willChange: "transform" }}
          >
            {/* Inverted triangle card - matched to Hero profile/card footprint */}
            <motion.div
              aria-hidden="true"
              className="absolute z-0"
              style={{
                left: "2%",
                right: "2%",
                top: "17%",
                bottom: "2%",
                clipPath: "polygon(5% 0%, 95% 0%, 50% 100%)",
                background:
                  "linear-gradient(145deg, #fde047 0%, #facc15 50%, #f59e0b 100%)",
                filter:
                  "drop-shadow(0 0 10px rgba(250, 204, 21, 0.34)) drop-shadow(0 0 22px rgba(251, 191, 36, 0.22))",
              }}
            >
              <div
                className="absolute"
                style={{
                  inset: "2.6%",
                  clipPath: "polygon(5% 0%, 95% 0%, 50% 100%)",
                  background:
                    "linear-gradient(145deg, #191814 0%, #12110f 52%, #0d0c0c 100%)",
                }}
              />
            </motion.div>

            {/* Neon card line and single glowing segment circulating around the triangle */}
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
                points="5,0 95,0 50,100"
                pathLength={100}
                fill="none"
                stroke="#FFD700"
                strokeWidth="1.25"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                style={{
                  filter:
                    "drop-shadow(0 0 3px rgba(255, 247, 178, 0.9)) drop-shadow(0 0 9px rgba(255, 215, 0, 0.72))",
                  opacity: 0.8,
                }}
              />
              <motion.polygon
                points="5,0 95,0 50,100"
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
              src="/img/about-profile.webp"
              alt="About Profile"
              className="relative z-10 w-full h-full object-cover pointer-events-none"
              style={{
                clipPath: "polygon(9% 18.5%, 91% 18.5%, 50% 96%)",
              }}
            />

            {/* Head layer stays outside/above the triangle while the body remains clipped inside */}
            <img
              src="/img/about-profile.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 z-20 w-full h-full object-cover pointer-events-none select-none"
              draggable="false"
              style={{
                clipPath:
                  "polygon(28% 0%, 76% 0%, 76% 30%, 73% 38%, 68% 46%, 62% 51%, 42% 51%, 36% 46%, 31% 38%, 28% 30%)",
              }}
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
