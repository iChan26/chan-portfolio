
"use client";

import { useEffect, useState } from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";

export default function About() {
  const { ref: sectionRef, inView: sectionInView } = useInView({
    threshold: 0.08,
    triggerOnce: false,
  });
  const { ref: statsRef, inView: statsInView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (sectionInView) setHasEntered(true);
  }, [sectionInView]);

  const stats = [
    { value: 5, label: "Years\nexperience" },
    { value: 30, label: "Completed\nproject" },
    { value: 12, label: "Companies\nworked" },
  ];

  const profileAnimationClass = sectionInView ? "about-profile-float" : "";
  const borderAnimationClass = sectionInView ? "about-border-glow-active" : "";

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative min-h-screen flex items-center justify-center text-white bg-[#0d0c0c] px-4 sm:px-6 lg:px-12 overflow-hidden"
    >
      <style>{`
        @keyframes aboutContentEnter {
          from {
            opacity: 0;
            transform: translate3d(0, 24px, 0);
          }
          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }
        @keyframes aboutProfileFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(0, -10px, 0);
          }
        }
        @keyframes aboutBorderTravel {
          from {
            stroke-dashoffset: 0;
          }
          to {
            stroke-dashoffset: -100;
          }
        }
        .about-content-entered {
          animation: aboutContentEnter 0.65s ease-out both;
        }
        .about-profile-float {
          animation: aboutProfileFloat 2.4s ease-in-out infinite;
          will-change: transform;
        }
        .about-border-glow-active {
          animation: aboutBorderTravel 4.2s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .about-content-entered,
          .about-profile-float,
          .about-border-glow-active {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div
        className={`relative z-10 w-full max-w-7xl flex flex-col md:flex-row-reverse items-center justify-between gap-8 sm:gap-12 px-2 sm:px-4 ${hasEntered ? "about-content-entered" : "opacity-0"}`}
      >
        <div className="flex-1 space-y-5 text-center md:text-left">
          <div className="md:hidden flex justify-center">
            <div
              className={`relative isolate w-[70%] max-w-xs sm:max-w-sm mt-[50px] aspect-[3/4] overflow-visible ${profileAnimationClass}`}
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
                    "polygon(27% 14%, 66% 5%, 99% 48%, 85% 68%, 22% 100%, 0% 40%)",
                  background:
                    "linear-gradient(145deg, #fde047 0%, #facc15 50%, #f59e0b 100%)",
                }}
              >
                <div
                  className="absolute"
                  style={{
                    inset: "2.6%",
                    clipPath:
                      "polygon(27% 14%, 66% 5%, 99% 48%, 85% 68%, 22% 100%, 0% 40%)",
                    background:
                      "linear-gradient(145deg, #191814 0%, #12110f 52%, #0d0c0c 100%)",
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
                  points="27,14 66,5 99,48 85,68 22,100 0,40"
                  pathLength={100}
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.82"
                />
                <polygon
                  className={borderAnimationClass}
                  points="27,14 66,5 99,48 85,68 22,100 0,40"
                  pathLength={100}
                  fill="none"
                  stroke="#FFD700"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="12 88"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.95"
                />
              </svg>

              <img
                src="/img/Palm-FramedTropicalPortrait.webp"
                alt="About Profile"
                className="relative z-10 w-full h-full object-contain object-top pointer-events-none select-none"
                draggable="false"
                loading="lazy"
                decoding="async"
                style={{
                  clipPath:
                    "polygon(28% 28%, 65% 21%, 97% 56%, 84% 72%, 23% 98%, 2% 49%)",
                }}
              />

              <img
                src="/img/Palm-FramedTropicalPortrait.webp"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 z-20 w-full h-full object-contain object-top pointer-events-none select-none"
                draggable="false"
                loading="lazy"
                decoding="async"
                style={{
                  clipPath:
                    "polygon(28% 0%, 76% 0%, 76% 30%, 73% 38%, 68% 46%, 62% 51%, 42% 51%, 36% 46%, 31% 38%, 28% 30%)",
                }}
              />
            </div>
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

          <div
            ref={statsRef}
            className="grid grid-cols-3 gap-4 mt-6 text-center md:text-left"
          >
            {stats.map(({ value, label }, i) => (
              <div key={i}>
                <h4 className="text-yellow-400 text-3xl sm:text-4xl lg:text-6xl font-extrabold mt-2 leading-tight">
                  {statsInView && (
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

        <div className="hidden md:flex flex-1 justify-center items-center">
          <div
            className={`relative isolate w-[70%] max-w-md lg:max-w-lg aspect-[3/4] overflow-visible ${profileAnimationClass}`}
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
                  "polygon(27% 14%, 66% 5%, 99% 48%, 85% 68%, 22% 100%, 0% 40%)",
                background:
                  "linear-gradient(145deg, #fde047 0%, #facc15 50%, #f59e0b 100%)",
              }}
            >
              <div
                className="absolute"
                style={{
                  inset: "2.6%",
                  clipPath:
                    "polygon(27% 14%, 66% 5%, 99% 48%, 85% 68%, 22% 100%, 0% 40%)",
                  background:
                    "linear-gradient(145deg, #191814 0%, #12110f 52%, #0d0c0c 100%)",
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
                points="27,14 66,5 99,48 85,68 22,100 0,40"
                pathLength={100}
                fill="none"
                stroke="#FFD700"
                strokeWidth="1.5"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                opacity="0.82"
              />

              <polygon
                className={borderAnimationClass}
                points="27,14 66,5 99,48 85,68 22,100 0,40"
                pathLength={100}
                fill="none"
                stroke="#FFD700"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="12 88"
                vectorEffect="non-scaling-stroke"
                opacity="0.95"
              />
            </svg>

            <img
              src="/img/Palm-FramedTropicalPortrait.webp"
              alt="About Profile"
              className="relative z-10 w-full h-full object-contain object-top pointer-events-none select-none"
              draggable="false"
              loading="lazy"
              decoding="async"
              style={{
                clipPath:
                  "polygon(28% 28%, 65% 21%, 97% 56%, 84% 72%, 23% 98%, 2% 49%)",
              }}
            />

            <img
              src="/img/Palm-FramedTropicalPortrait.webp"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 z-20 w-full h-full object-contain object-top pointer-events-none select-none"
              draggable="false"
              loading="lazy"
              decoding="async"
              style={{
                clipPath:
                  "polygon(28% 0%, 76% 0%, 76% 30%, 73% 38%, 68% 46%, 62% 51%, 42% 51%, 36% 46%, 31% 38%, 28% 30%)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
