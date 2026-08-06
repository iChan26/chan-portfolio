"use client";

import React from "react";
import styled, { keyframes } from "styled-components";

/**
 * FeaturedSection.jsx
 *
 * Make sure the following assets exist in /public:
 * - /img/Web Development/Redeemer Hospice.webp
 * - /img/Web Development/WeBuilt.webp
 * - /img/Web Development/The Shift Method™.webp
 * - /svg/wordpress.svg
 * - /svg/elementor.svg
 * - /svg/gohighlevel.svg
 * - /svg/html.svg
 * - /svg/shopify.svg
 * - /svg/liquid.svg
 *
 * Usage: <FeaturedSection />
 */

const floatY = keyframes`
  0%   { transform: translateY(-6%); }
  50%  { transform: translateY(6%);  }
  100% { transform: translateY(-6%); }
`;

const popZ = keyframes`
  0% { transform: translateX(-50%) translateZ(18px) translateY(0); }
  100% { transform: translateX(-50%) translateZ(24px) translateY(-3px); }
`;

const liveHalo = keyframes`
  0%, 100% { opacity: 0.28; filter: brightness(0.9); }
  50% { opacity: 0.78; filter: brightness(1.25); }
`;

const liveDot = keyframes`
  0%, 100% { transform: scale(0.82); box-shadow: 0 0 0 0 rgba(117,255,151,0.48); }
  50% { transform: scale(1); box-shadow: 0 0 0 7px rgba(117,255,151,0); }
`;

const liveIcon = keyframes`
  0%, 100% { transform: scale(0.94); }
  50% { transform: scale(1.08); }
`;

/* shimmer for title */
const shine = keyframes`
  0% { transform: translateX(-140%) skewX(-20deg); }
  100% { transform: translateX(140%) skewX(-20deg); }
`;

export default function FeaturedSection() {
  const cards = [
    {
      image: "/img/Web Development/Border Store.webp",
      title: "Border Sleep",
      description: "Medical Equipment Store",
      tools: ["/svg/Shopify.svg", "/svg/liquid.svg", "/svg/html.svg", "/svg/css-3.svg", "/svg/js.svg"], 
      viewLink: "https://www.bordersleep.com/",
    },
    {
      image: "/img/Web Development/Sals3.webp",
      title: "SALS3",
      description: "Lifestyle Store",
      tools: ["/svg/wordpress.svg", "/svg/Elementor.svg",  "/svg/html.svg", "/svg/css-3.svg", "/svg/js.svg"],
      viewLink:
        "https://sals3.com/",
    },
    {
      image: "/img/Web Development/zen-diamond.webp",
      title: "Zen Diamond - US",
      description: "Luxury and Jewelry Store",
      tools: ["/svg/Shopify.svg", "/svg/liquid.svg", "/svg/html.svg", "/svg/css-3.svg", "/svg/js.svg"],
      viewLink: "https://us.zendiamond.com/",
    },
  ];

  return (
    <Section id="featured-works">
      <div className="wrap">
        <header className="header">
          <h2 className="heading">
            <span className="muted">Featured</span>{" "}
            <span className="accent">Works</span>
          </h2>
          <p className="lede">Selected projects — quality design, performant builds.</p>
        </header>

        <div className="grid">
          {cards.map((c, i) => (
            <article className="parent" key={i} aria-label={c.title}>
              <div className="card" role="group" tabIndex={0}>
                <div className="logo" aria-hidden>
                  <span className="live-site">
                    <span className="live-dot" />
                    <span className="live-label">LIVE</span>
                  </span>
                  <span className="circle circle2" />
                  <span className="circle circle3" />
                  <span className="circle circle4" />
                  <span className="circle circle5">
                    <svg viewBox="0 0 24 24" className="logo-svg" aria-hidden>
                      <circle cx="12" cy="12" r="8.5" />
                      <path d="M3.5 12h17M12 3.5c2.2 2.35 3.4 5.2 3.4 8.5S14.2 18.15 12 20.5M12 3.5C9.8 5.85 8.6 8.7 8.6 12s1.2 6.15 3.4 8.5" />
                    </svg>
                  </span>
                </div>

                <div className="glass" />

                <div className="media" aria-hidden>
                  <img src={c.image} alt={c.title} className="media-img" />
                </div>

                <div className="panel">
                  <h3 className="title-3d" aria-hidden>
                    <span className="title-layer title-front">{c.title}</span>
                    <span className="title-layer title-mid">{c.title}</span>
                    <span className="title-layer title-back">{c.title}</span>
                  </h3>

                  <div className="panel-body">
                    <p className="desc">{c.description}</p>

                    <div className="actions">
                      <div className="tools" aria-hidden>
                        {c.tools.map((t, k) => (
                          <button
                            className="tool"
                            key={k}
                            type="button"
                            tabIndex={-1}
                            title={`Tool: ${t.split("/").pop().replace(".svg", "")}`}
                          >
                            <img src={t} alt="" draggable="false" />
                          </button>
                        ))}
                      </div>

                      <a
                        className="view"
                        href={c.viewLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={`Open ${c.title}`}
                      >
                        <span className="view-circle" aria-hidden>
                          <svg viewBox="0 0 24 24" className="eye">
                            <path
                              d="M12 5c-7 0-11 7-11 7s4 7 11 7 11-7 11-7-4-7-11-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"
                              fill="currentColor"
                            />
                            <circle cx="12" cy="12" r="2" fill="currentColor" />
                          </svg>
                        </span>
                        <span className="view-text">View</span>
                        <svg className="chev" viewBox="0 0 24 24" aria-hidden>
                          <path
                            d="M8 16 16 8M10 8h6v6"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ========= Styled (gold & black, 3D visuals) ========= */
const Section = styled.section`
  --gold: #d4af37;
  --gold-dark: #b8872a;
  --bg-1: #070707;
  --muted: #9b937f;

  padding: clamp(48px, 5vw, 64px) clamp(14px, 2vw, 20px);
  background: linear-gradient(180deg, var(--bg-1) 0%, #0f0f0f 100%);
  color: #fff;
  overflow: hidden;

  &,
  & * {
    box-sizing: border-box;
  }

  .wrap {
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
  }

  .header {
    text-align: center;
    margin-bottom: 28px;
  }
  .heading {
    margin: 0;
    font-weight: 900;
    font-size: clamp(34px, 5vw, 48px);
    line-height: 1.08;
    letter-spacing: -0.02em;
  }
  .heading .muted {
    color: #fff;
    margin-right: 8px;
  }
  .heading .accent {
    color: var(--gold);
  }
  .lede {
    margin-top: 8px;
    margin-bottom: 0;
    color: rgba(255, 255, 255, 0.75);
    font-size: clamp(16px, 2vw, 21px);
    line-height: 1.5;
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    justify-items: center;
    align-items: stretch;
  }

  @media (min-width: 780px) {
    .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (min-width: 1120px) {
    .grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 28px;
    }
  }

  /* ==== CARD SIZE ADJUSTMENT ==== */
  .parent {
    width: 100%;
    max-width: 390px;
    height: 410px;
    min-width: 0;
    perspective: 1100px;
  }

  .card {
    position: relative;
    width: 100%;
    height: 100%;
    min-width: 0;
    border-radius: 36px;
    background: linear-gradient(135deg, #0b0b0b 0%, #141212 100%);
    transform-style: preserve-3d;
    transition: transform 0.5s cubic-bezier(.2,.9,.2,1), box-shadow 0.45s ease;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.02);
    overflow: hidden;
    cursor: default;
  }

  /* animated live-site indicator */
  .logo {
    position: absolute;
    right: 6px;
    top: 6px;
    width: 136px;
    height: 136px;
    transform-style: preserve-3d;
    pointer-events: none;
    z-index: 30;
  }
  .live-site {
    position: absolute;
    top: 2px;
    right: 2px;
    z-index: 100;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 5px 8px;
    border-radius: 999px;
    color: #fff;
    background: rgba(8, 8, 8, 0.76);
    border: 1px solid rgba(255,255,255,0.18);
    box-shadow: 0 8px 22px rgba(0,0,0,0.34);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    transform: translateZ(104px);
  }
  .live-dot {
    width: 7px;
    height: 7px;
    flex: 0 0 7px;
    border-radius: 50%;
    background: #75ff97;
    animation: ${liveDot} 1.6s ease-in-out infinite;
  }
  .live-label {
    font-size: 9px;
    line-height: 1;
    font-weight: 900;
    letter-spacing: 0.12em;
  }
  .logo .circle {
    position: absolute;
    border-radius: 50%;
    background: radial-gradient(circle at 50% 50%, rgba(212,175,55,0.08), rgba(212,175,55,0.025) 64%, transparent 72%);
    border: 1px solid rgba(212,175,55,0.34);
    box-shadow: 0 0 28px rgba(212,175,55,0.08);
    animation: ${liveHalo} 2.8s ease-in-out infinite;
  }
  .logo .circle2 { width: 116px; height: 116px; top: 10px; right: 10px; transform: translate3d(0,0,28px); animation-delay: -1.1s; }
  .logo .circle3 { width: 88px; height: 88px; top: 24px; right: 24px; transform: translate3d(0,0,44px); animation-delay: -0.7s; }
  .logo .circle4 { width: 62px; height: 62px; top: 37px; right: 37px; transform: translate3d(0,0,62px); animation-delay: -0.3s; }
  .logo .circle5 {
    width: 42px; height: 42px; top: 47px; right: 47px;
    transform: translate3d(0,0,82px);
    display:grid; place-items:center;
    background: linear-gradient(180deg, var(--gold) 0%, var(--gold-dark) 100%);
    border-radius:50%;
    box-shadow: 0 10px 30px rgba(212,175,55,0.28);
    border: 1px solid rgba(0,0,0,0.25);
    animation: none;
  }
  .logo .logo-svg {
    width: 20px;
    height: 20px;
    fill: none;
    stroke: #111;
    stroke-width: 1.7;
    stroke-linecap: round;
    stroke-linejoin: round;
    animation: ${liveIcon} 1.8s ease-in-out infinite;
  }

  .glass {
    position: absolute;
    inset: 10px;
    border-radius: 32px;
    border-top-right-radius: 100%;
    background: linear-gradient(0deg, rgba(255,255,255,0.04), rgba(255,255,255,0.06));
    transform: translate3d(0,0,20px);
    border-left: 1px solid rgba(255,255,255,0.02);
    border-bottom: 1px solid rgba(255,255,255,0.02);
    pointer-events: none;
    z-index: 8;
    transition: transform 0.45s ease;
  }

  .media {
    position: absolute;
    inset: 0;
    overflow: hidden;
    border-radius: 36px;
    z-index: 2;
  }

  .media-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: translateY(-6%);
    will-change: transform;
    animation: ${floatY} 7.5s ease-in-out infinite;
    filter: saturate(1.02) contrast(1.03);
    display: block;
    pointer-events: none;
  }

  .panel {
    position: absolute;
    left: 12px;
    right: 12px;
    bottom: 12px;
    min-width: 0;
    z-index: 22;
    transform: translate3d(0,0,36px);
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  /* 3D stacked title */
  .title-3d {
    margin: 0;
    font-weight: 900;
    width: 100%;
    min-width: 0;
    font-size: 16px;
    line-height: 1.1;
    text-align: center;
    position: relative;
    height: 40px;
    perspective: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .title-layer {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
    max-width: calc(100% - 16px);
    overflow: hidden;
    text-overflow: ellipsis;
    -webkit-font-smoothing: antialiased;
  }
  .title-front {
    color: #111;
    background: linear-gradient(90deg, var(--gold), var(--gold-dark));
    padding: 8px 14px;
    border-radius: 10px;
    z-index: 30;
    transform: translateX(-50%) translateZ(18px);
    box-shadow: 0 8px 22px rgba(0,0,0,0.65);
    font-size: 15px;
    overflow: hidden;
  }
  /* shimmer overlay that loops */
  .title-front::after {
    content: "";
    position: absolute;
    top: -5%;
    left: -140%;
    width: 60%;
    height: 110%;
    transform: skewX(-20deg);
    background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.85) 50%, rgba(255,255,255,0) 100%);
    animation: ${shine} 2.2s linear infinite;
    mix-blend-mode: overlay;
    pointer-events: none;
    opacity: 0.95;
  }

  .title-mid {
    color: rgba(0,0,0,0.2);
    transform: translateX(-50%) translateY(2px) translateZ(8px);
    filter: blur(0.5px);
    z-index: 20;
  }
  .title-back {
    color: rgba(0,0,0,0.08);
    transform: translateX(-50%) translateY(4px) translateZ(0px);
    z-index: 10;
  }

  /* subtle pulsing on hover focus for the front title (keeps text size same) */
  .parent:hover .title-front,
  .parent:focus-within .title-front {
    animation: ${popZ} 320ms ease forwards;
  }

  /* PANEL BODY: glossy blurred effect */
  .panel-body {
    position: relative;
    min-width: 0;
    background: linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02));
    padding: 12px;
    border-radius: 12px;
    box-shadow: 0 8px 20px rgba(0,0,0,0.5);
    border: 1px solid rgba(255,255,255,0.05);
    overflow: hidden;
    /* glassy blur */
    backdrop-filter: blur(10px) saturate(130%);
    -webkit-backdrop-filter: blur(10px) saturate(130%);
    z-index: 24;
  }
  /* glossy highlight stripe */
  .panel-body::before {
    content: "";
    position: absolute;
    left: -10%;
    top: -30%;
    width: 120%;
    height: 60%;
    background: linear-gradient(180deg, rgba(255,255,255,0.14), rgba(255,255,255,0.02));
    transform: rotate(-12deg);
    filter: blur(8px);
    opacity: 0.8;
    pointer-events: none;
    z-index: 0;
  }
  /* subtle inner top gloss */
  .panel-body::after {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 8px;
    background: linear-gradient(90deg, rgba(255,255,255,0.18), rgba(255,255,255,0.02));
    pointer-events: none;
    border-top-left-radius: 12px;
    border-top-right-radius: 12px;
    z-index: 0;
  }

  .desc,
  .actions {
    position: relative;
    z-index: 1;
  }

  .desc {
    margin: 2px 0 10px;
    font-size: 13px;
    color: #fdc100;
    font-weight:700;
    text-align: center;
  }

  .actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    min-width: 0;
  }

  .tools {
    display: grid;
    grid-template-columns: repeat(5, clamp(30px, 2.5vw, 34px));
    justify-content: start;
    gap: clamp(5px, 0.5vw, 6px);
    flex: 1 1 auto;
    min-width: 0;
  }

  .tool {
    width: clamp(30px, 2.5vw, 34px);
    height: clamp(30px, 2.5vw, 34px);
    border-radius: 999px;
    padding: 5px;
    display: grid;
    place-items: center;
    background: #fff;
    border: none;
    box-shadow: 0 10px 18px rgba(0,0,0,0.45);
    cursor: default;
    appearance: none;
  }
  .tool img { width: 18px; height: 18px; object-fit: contain; user-select: none; pointer-events: none; }

  .view {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    flex: 0 0 auto;
    min-height: 42px;
    text-decoration: none;
    color: var(--gold);
    padding: 5px 8px;
    border-radius: 999px;
    background: linear-gradient(180deg, rgba(212,175,55,0.04), rgba(212,175,55,0.02));
    border: 1px solid rgba(212,175,55,0.12);
    font-weight: 800;
    box-shadow: 0 8px 20px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.02);
    transform-style: preserve-3d;
    transition: transform 0.22s ease, box-shadow 0.22s ease;
    white-space: nowrap;
  }

  .view-circle {
    display:inline-grid;
    place-items:center;
    width:32px; height:32px;
    flex: 0 0 32px;
    border-radius:50%;
    background: linear-gradient(180deg, var(--gold), var(--gold-dark));
    color: #111;
    box-shadow: 0 8px 18px rgba(212,175,55,0.12);
    transform: translateZ(8px);
  }
  .view .eye { width:16px; height:16px; color: #111; }

  .view-text { font-size: 13px; color: var(--gold); }

  .chev { width: 13px; height: 13px; color: var(--gold); flex: 0 0 13px; }

  .view:focus-visible,
  .card:focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 3px;
  }

  .parent:focus-within .card {
    box-shadow: 0 28px 78px rgba(0,0,0,0.7);
  }

  @media (hover: hover) and (pointer: fine) {
    .view:hover {
      transform: translateY(-3px);
      box-shadow: 0 16px 32px rgba(0,0,0,0.58);
    }

    .parent:hover .card {
      transform: rotate3d(1, 1, 0, 6deg) translateY(-6px) scale(1.01);
      box-shadow: 0 30px 90px rgba(0,0,0,0.7);
    }

    .parent:hover .glass { transform: translate3d(0,0,30px); }
  }

  /* responsive adjustments */
  @media (max-width: 520px) {
    .header { margin-bottom: 24px; }
    .parent { max-width: 390px; height: clamp(400px, 112vw, 440px); }
    .title-front { padding: 8px 12px; font-size: 14px; }
    .panel { left: 8px; right: 8px; bottom: 8px; gap: 6px; }
    .panel-body { padding: 10px; }
    .actions { flex-direction: column; align-items: stretch; gap: 10px; }
    .tools {
      width: 100%;
      grid-template-columns: repeat(5, 34px);
      justify-content: center;
      gap: 8px;
    }
    .tool { width: 34px; height: 34px; }
    .view { width: 100%; min-height: 44px; }
    .logo { transform: scale(0.9); transform-origin: top right; }
  }

  @media (prefers-reduced-motion: reduce) {
    .media-img,
    .logo .circle,
    .logo .logo-svg,
    .live-dot,
    .title-front::after,
    .parent:hover .title-front,
    .parent:focus-within .title-front {
      animation: none !important;
    }

    .card,
    .glass,
    .view {
      transition: none !important;
    }
  }
`;
