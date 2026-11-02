"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaEye } from "react-icons/fa";
import {
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiVercel,
  SiAdobephotoshop,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiPhp,
  SiMysql,
  SiHostinger,
  SiGoogleanalytics,
  SiYoast,
  SiCanva,
  SiAdobeaftereffects,
  SiSquarespace,
  SiElementor,
  SiWordpress,
  SiShopify,
  SiWoocommerce,
} from "react-icons/si";
import { FiLayers } from "react-icons/fi";


/* ---------- toolIcons (kept from your list) ---------- */
const toolIcons = {
  nextjs: <SiNextdotjs className="text-lg" title="Next.js" />,
  react: <SiReact className="text-lg" title="React" />,
  tailwind: <SiTailwindcss className="text-lg" title="Tailwind CSS" />,
  vercel: <SiVercel className="text-lg" title="Vercel" />,
  photoshop: <SiAdobephotoshop className="text-lg" title="Photoshop" />,
  html: <SiHtml5 className="text-lg" title="HTML5" />,
  css: <SiCss3 className="text-lg" title="CSS3" />,
  javascript: <SiJavascript className="text-lg" title="JavaScript" />,
  php: <SiPhp className="text-lg" title="PHP" />,
  mysql: <SiMysql className="text-lg" title="MySQL" />,
  hostinger: <SiHostinger className="text-lg" title="Hostinger" />,
  googleanalytics: <SiGoogleanalytics className="text-lg" title="Google Analytics" />,
  yoast: <SiYoast className="text-lg" title="Yoast SEO" />,
  canva: <SiCanva className="text-lg" title="Canva" />,
  aftereffects: <SiAdobeaftereffects className="text-lg" title="After Effects" />,
  squarespace: <SiSquarespace className="text-lg" title="Squarespace" />,
  elementor: <SiElementor className="text-lg" title="Elementor" />,
  wordpress: <SiWordpress className="text-lg" title="WordPress" />,
  shopify: <SiShopify className="text-lg" title="Shopify" />,
  woocommerce: <SiWoocommerce className="text-lg" title="WooCommerce" />,
  lovable: (
    <span title="Lovable">
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5"
        fill="currentColor"
        fillRule="evenodd"
        aria-hidden="true"
        focusable="false"
      >
        <path
          clipRule="evenodd"
          d="M7.082 0c3.91 0 7.081 3.179 7.081 7.1v2.7h2.357c3.91 0 7.082 3.178 7.082 7.1 0 3.923-3.17 7.1-7.082 7.1H0V7.1C0 3.18 3.17 0 7.082 0z"
        />
      </svg>
    </span>
  ),
  divi: (
    <span title="Divi">
      <img
        src="/svg/Divi.svg"
        alt="Divi"
        className="w-6 h-6 pointer-events-none select-none"
        draggable="false"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          filter:
            "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
        }}
      />
    </span>
  ),
  wpbakery: (
    <span title="WPBakery">
      <img
        src="/svg/wpbakery.svg"
        alt="WPBakery"
        className="w-6 h-6 pointer-events-none select-none"
        draggable="false"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          filter:
            "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
        }}
      />
    </span>
  ),
  GoHighLevel: (
    <span title="GoHighLevel">
      <img
        src="/svg/gohighlevel.svg"
        alt="GoHighLevel"
        className="w-6 h-6 pointer-events-none select-none"
        draggable="false"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          filter:
            "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
        }}
      />
    </span>
  ),
  Shogun: (
    <span title="Shogun">
      <img
        src="/svg/shogun.svg"
        alt="Shogun"
        className="w-6 h-6 pointer-events-none select-none"
        draggable="false"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          filter:
            "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
        }}
      />
    </span>
  ),
  Foxify: (
    <span title="Foxify">
      <img
        src="/svg/foxify.svg"
        alt="Foxify"
        className="w-6 h-6 pointer-events-none select-none"
        draggable="false"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          filter:
            "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
        }}
      />
    </span>
  ),
  Liquid: (
    <span title="Liquid">
      <img
        src="/svg/liquid.svg"
        alt="Liquid"
        className="w-6 h-6 pointer-events-none select-none"
        draggable="false"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          filter:
            "brightness(0) saturate(100%) invert(100%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(103%) contrast(103%)",
        }}
      />
    </span>
  ),
};

/* ---------- projects (copied from your list) ---------- */
const allProjects = [
   {
    title: "Original Kettle Corn",
    image: "/img/Web Development/kettlecorn.webp",
    description: "Popcorns and Fundraiser Store",
    category: "Web Development",
    viewLink: "https://kettlecornmaker.com/",
    tools: ["shopify", "Liquid", "html", "javascript"],
  },
  {
    title: "Zen Diamond UK",
    image: "/img/Web Development/zen-uk.webp",
    description: "Luxury and Jewelry Store",
    category: "Web Development",
    viewLink: "https://zen-diamond.co.uk/",
    tools: ["wordpress", "elementor", "woocommerce"],
  },
   {
    title: "QCDryBulk",
    image: "/img/Web Development/qc-dry-bulk.webp",
    description: "Efficient Bulk Freight &amp; Dry Bulk Transportation",
    category: "Web Development",
    viewLink: "https://qcdrybulk.com/",
    tools: ["wordpress", "elementor", "php"],
  },
  {
    title: "Reedemer Hospice",
    image: "/img/Web Development/Redeemer Hospice.webp",
    description: "Reedemer Hospice – Web Development",
    category: "Web Development",
    viewLink: "https://redeemerhospice.com/",
    tools: ["lovable", "react", "tailwind"],
  },
  {
    title: "WeBuilt AI Agents",
    image: "/img/Web Development/WeBuilt.webp",
    description: "Deploy AI Agents – Frontend/Web Design",
    category: "Web Development",
    viewLink: "https://app.gohighlevel.com/v2/preview/dFp5wWMfb2kkwa1xxKO4#col-6u7nxbS48p",
    tools: ["GoHighLevel", "html", "css", "javascript"],
  },
  {
    title: "FullFat Skincare",
    image: "/img/Web Development/fullfatskin.webp",
    description: "FULLFAT Grooming Co – Web Development",
    category: "Web Development",
    viewLink: "https://fullfatskinco.com/",
    tools: ["shopify", "Liquid", "html", "javascript"],
  },
  {
    title: "I&A Jewelry",
    image: "/img/Web Development/ia-international-square.webp",
    description: "Luxury Redefined – Next.Js/Web Design",
    category: "Web Development",
    viewLink: "https://ia-international.vercel.app/",
    tools: ["nextjs", "tailwind", "vercel"],
  },
  {
    title: "UDS Logo",
    image: "/img/Graphic Designs/UDS1.webp",
    description: "Brand identity for Unique Digital Solution",
    category: "Graphic Designs",
    viewLink: "/img/Graphic Designs/UDS1.webp",
    tools: ["photoshop"],
  },
  {
    title: "Border DME - Medical Equipment",
    image: "/img/Web Development/BorderDME.webp",
    description: "Medical equipment Informational Site - Web Development",
    category: "Web Development",
    viewLink: "https://borderdme.com/",
    tools: ["lovable", "react", "tailwind"],
  },
  {
    title: "Blue Sky Company SEO Performance",
    image: "/img/SEO Works/Blue sky company SEO.webp",
    description: "Before & After SEO Optimization Report",
    category: "SEO Works",
    viewLink: "/img/SEO Works/Blue sky company SEO.webp",
    tools: ["googleanalytics", "yoast"],
  },
  {
    title: "Calming Bites",
    image: "/img/Digital Marketing/CalmingBites.webp",
    description: "Product packaging and marketing design",
    category: "Digital Marketing",
    viewLink: "/img/Digital Marketing/CalmingBites.webp",
    tools: ["canva"],
  },
  {
    title: "Car Rental UI",
    image: "/img/Web Development/indOz-cars-square.webp",
    description: "Landing page UI for car rental",
    category: "Web Development",
    viewLink: "https://indoz-cars.vercel.app/",
    tools: ["react", "tailwind", "vercel"],
  },
  {
    title: "New Sneakers Collection",
    image: "/img/Graphic Designs/New Sneakers Collection 1.webp",
    description: "Promotional graphic for Sneakers Collection",
    category: "Graphic Designs",
    viewLink: "/img/Graphic Designs/New Sneakers Collection 1.webp",
    tools: ["canva"],
  },
  {
    title: "Dental Billing",
    image: "/img/Digital Marketing/Dental Billing Poster 1.webp",
    description: "Marketing graphic for healthcare SaaS",
    category: "Digital Marketing",
    viewLink: "/img/Digital Marketing/Dental Billing Poster 1.webp",
    tools: ["canva", "photoshop"],
  },
   {
    title: "Rico Rico",
    image: "/img/Web Development/ricorico.webp",
    description: "Authentic Mexican Dried Peppers & Chile Powders",
    category: "Web Development",
    viewLink: "https://shopricorico.com/",
    tools: ["shopify", "Liquid", "html", "javascript"],
  },
  {
    title: "Live Optimal",
    image: "/img/Web Development/liveoptimal.webp",
    description: "Research-use-only laboratory compounds for analytical purposes",
    category: "Web Development",
    viewLink: "https://live-optimal.com/",
    tools: ["shopify", "Liquid", "html", "javascript"],
  },
  {
    title: "Brad's Services",
    video: "/vid/Digital Marketing/SING LIKE NEVER BEFORE – TRANSFORM YOUR VOICE!.webm",
    description: "Promoting Brad's Vocal Coaching Servicing",
    category: "Digital Marketing",
    viewLink: "/vid/Digital Marketing/SING LIKE NEVER BEFORE – TRANSFORM YOUR VOICE!.webm",
    tools: ["aftereffects"],
  },
  {
    title: "Stephanie Blum Photography",
    image: "/img/Web Development/stephanie blum photography.webp",
    description: "Blogsite for Stephanie Blum",
    category: "Web Development",
    viewLink: "https://www.stephanieblumphoto.com/",
    tools: ["squarespace", "javascript", "html"],
  },
  {
    title: "Blue Sky Heating and Air",
    image: "/img/Digital Marketing/Blue Sky Heating and Air LLC.webp",
    description: "Promoting Blue Sky Heating and Air",
    category: "Digital Marketing",
    viewLink: "/img/Digital Marketing/Blue Sky Heating and Air LLC.webp",
    tools: ["canva"],
  },
  {
    title: "Brad's Services",
    video: "/vid/Digital Marketing/Radical Vocal Breakthrough with Brad Chapman.webm",
    description: "Promoting Brad's Vocal Coaching Servicing",
    category: "Digital Marketing",
    viewLink: "/vid/Digital Marketing/Radical Vocal Breakthrough with Brad Chapman.webm",
    tools: ["aftereffects"],
  },
  {
    title: "Queuedial Company SEO Performance",
    image: "/img/SEO Works/Queuedial SEO.webp",
    description: "Before & After SEO Optimization Report",
    category: "SEO Works",
    viewLink: "/img/SEO Works/Queuedial SEO.webp",
    tools: ["googleanalytics", "yoast"],
  },
  {
    title: "Rita's Marketing",
    video: "/vid/Digital Marketing/Rita's Marketing.webm",
    description: "Promoting Rita's Products",
    category: "Digital Marketing",
    viewLink: "/vid/Digital Marketing/Rita's Marketing.webm",
    tools: ["canva"],
  },
  {
    title: "EuroElektra - Empowered by Innovation",
    image: "/img/Web Development/EuroElektra.webp",
    description: "EuroElektra – Web Development",
    category: "Web Development",
    viewLink: "https://euroelektra.vercel.app/",
    tools: ["nextjs", "tailwind", "vercel"],
  },
  {
    title: "Skin & Coat",
    image: "/img/Digital Marketing/Skin&Coat.webp",
    description: "Product packaging and marketing design",
    category: "Digital Marketing",
    viewLink: "/img/Digital Marketing/Skin&Coat.webp",
    tools: ["canva"],
  },
  {
    title: "Zen Diamond - US",
    image: "/img/Web Development/zen-diamond.webp",
    description: "Luxury and Jewelry Store",
    category: "Web Development",
    viewLink: "https://us.zendiamond.com/",
    tools: ["shopify", "Liquid", "html", "javascript"],
  },
  {
    title: "GCM Youth Fellowship",
    image: "/img/Graphic Designs/GCM Event 1.webp",
    description: "Poster Event for GCM",
    category: "Digital Marketing",
    viewLink: "/img/Graphic Designs/GCM Event 1.webp",
    tools: ["canva", "photoshop"],
  },
  {
    title: "Blue Sky Heating and Air LLC",
    video: "/vid/Digital Marketing/Blue Sky Heating and Air LLC.webm ",
    description: "Promoting Blue Sky Heating and Air LLC",
    category: "Digital Marketing",
    viewLink: "/vid/Digital Marketing/Blue Sky Heating and Air LLC.webm",
    tools: ["canva"],
  },
  {
    title: "Dad's Wallet Finance",
    image: "/img/Web Development/dadswallet.webp",
    description: "Dad's Wallet – Web Development/SEO",
    category: "Web Development",
    viewLink: "https://dadswallet.com.au/",
    tools: ["wordpress", "wpbakery", "yoast"],
  },
  {
    title: "Brad's Services",
    video: "/vid/Digital Marketing/Your Voice, Your Power – Train with Brad Chapman.webm",
    description: "Promoting Brad's Vocal Coaching Servicing",
    category: "Digital Marketing",
    viewLink: "/vid/Digital Marketing/Your Voice, Your Power – Train with Brad Chapman.webm",
    tools: ["aftereffects"],
  },
  {
    title: "UDS Logo",
    image: "/img/Graphic Designs/UDS2.webp",
    description: "Brand identity for Unique Digital Solution",
    category: "Graphic Designs",
    viewLink: "/img/Graphic Designs/UDS2.webp",
    tools: ["photoshop"],
  },
  {
    title: "New Sneakers Collection",
    image: "/img/Graphic Designs/New Sneakers Collection 2.webp",
    description: "Promotional graphic for Sneakers Collection",
    category: "Graphic Designs",
    viewLink: "/img/Graphic Designs/New Sneakers Collection 2.webp",
    tools: ["canva"],
  },
  {
    title: "CityHill Church - Official Site",
    image: "/img/Web Development/CityHill Church.webp",
    description: "CityHill Church – Web Development",
    category: "Web Development",
    viewLink: "https://cityhillchurch.co.za/",
    tools: ["wordpress", "divi", "html", "javascript"],
  },
  {
    title: "Dental Billing",
    image: "/img/Digital Marketing/Dental Billing Poster 2.webp",
    description: "Marketing graphic for healthcare SaaS",
    category: "Digital Marketing",
    viewLink: "/img/Digital Marketing/Dental Billing Poster 2.webp",
    tools: ["photoshop", "canva"],
  },
  {
    title: "Border Sleep - Medical Equipment",
    image: "/img/Web Development/Border Store.webp",
    description: "Medical Equipment Store – Web Development",
    category: "Web Development",
    viewLink: "https://www.bordersleep.com/",
    tools: ["shopify", "Shogun", "html", "Liquid"],
  },
  {
    title: "Small Business Enterprise Center",
    image: "/img/Web Development/Small Business.webp",
    description: "Small Business – Web Development",
    category: "Web Development",
    viewLink: "https://app.gohighlevel.com/v2/preview/Il9wA6FxqN6HxzSGT9bk",
    tools: ["GoHighLevel", "html", "javascript"],
  },
  {
    title: "Elite Drip",
    video: "/vid/Digital Marketing/Facebook ads Animated.webm",
    description: "Promoting Elite Drip's Clothes",
    category: "Digital Marketing",
    viewLink: "/vid/Digital Marketing/Facebook ads Animated.webm",
    tools: ["canva"],
  },
  {
    title: "Dental Billing Innovative – Outsourcing",
    image: "/img/Web Development/DentalBilling.webp",
    description: "Dental Billing – Web Development",
    category: "Web Development",
    viewLink: "https://dentalbillingin.com/",
    tools: ["wordpress", "elementor", "html", "php"],
  },
  {
    title: "UDS Logo",
    image: "/img/Graphic Designs/UDS3.webp",
    description: "Brand identity for Unique Digital Solution",
    category: "Graphic Designs",
    viewLink: "/img/Graphic Designs/UDS3.webp",
    tools: ["photoshop"],
  },
  {
    title: "Artificial Intelligence Logo",
    image: "/img/Graphic Designs/AI Logo.webp",
    description: "Logo Brand for Artificial Intelligence",
    category: "Graphic Designs",
    viewLink: "/img/Graphic Designs/AI Logo.webp",
    tools: ["photoshop"],
  },
  {
    title: "SALS3 - Lifestyle Shopping",
    image: "/img/Web Development/Sals3.webp",
    description: "Lifestyle Store – Web Development",
    category: "Web Development",
    viewLink: "https://sals3.com/",
    tools: ["wordpress", "elementor", "woocommerce"],
  },
];

/* ---------- categories ---------- */
const categories = ["All", "Graphic Designs", "Web Development", "SEO Works", "Digital Marketing"];

/* ---------- helper: compact page range with ellipsis ---------- */
function getPageRange(page, total, maxButtons = 5) {
  if (total <= maxButtons) return Array.from({ length: total }, (_, i) => i + 1);
  const half = Math.floor(maxButtons / 2);
  let start = Math.max(1, page - half);
  let end = Math.min(total, page + half);
  if (page - start < half) end = Math.min(total, start + maxButtons - 1);
  if (end - page < half) start = Math.max(1, end - maxButtons + 1);
  const range = [];
  for (let i = start; i <= end; i++) range.push(i);
  if (start > 2) {
    range.unshift("...");
    range.unshift(1);
  } else if (start === 2) {
    range.unshift(1);
  }
  if (end < total - 1) {
    range.push("...");
    range.push(total);
  } else if (end === total - 1) {
    range.push(total);
  }
  return range;
}

/* ---------- PortfolioSection component ---------- */
export default function PortfolioSection({ itemsPerPage = 6 }) {
  const [projects, setProjects] = useState(allProjects);
  const [loading, setLoading] = useState(false);
  const [liveError, setLiveError] = useState(null);
  const [isLive, setIsLive] = useState(false);

  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Try to fetch live portfolio data (non-blocking). If it fails, we'll keep local data.
  useEffect(() => {
    let mounted = true;
    async function fetchLive() {
      setLoading(true);
      setLiveError(null);
      try {
        const res = await fetch("/api/portfolio");
        if (!res.ok) throw new Error(`Status ${res.status}`);
        const data = await res.json();
        if (!mounted) return;
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
          setIsLive(true);
        }
      } catch (err) {
        // fallback try sample endpoint
        try {
          const res2 = await fetch("/api/portfolio?sample=true");
          if (res2.ok) {
            const d2 = await res2.json();
            if (mounted && Array.isArray(d2) && d2.length > 0) {
              setProjects(d2);
              setIsLive(true);
            }
          } else {
            if (mounted) setLiveError(String(err));
          }
        } catch (err2) {
          if (mounted) setLiveError(String(err2));
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    fetchLive();
    return () => {
      mounted = false;
    };
  }, []);

  // Filtered projects
  const filtered = useMemo(() => {
    if (activeCategory === "All") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [projects, activeCategory]);

  // pagination
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

  // Reset to page 1 when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory]);

  // clamp currentPage
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
    if (currentPage < 1) setCurrentPage(1);
  }, [totalPages, currentPage]);

  const start = (currentPage - 1) * itemsPerPage;
  const pageItems = filtered.slice(start, start + itemsPerPage);

  // Motion variants
  const gridVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
  };

  // render
  return (
    <section id="portfolio" className="bg-[#0d0c0c] py-20 px-4 sm:px-6">
      <div className="max-w-screen-xl mx-auto text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl sm:text-3xl lg:text-6xl font-extrabold mb-4"
        >
          <span className="text-white">My</span>{" "}
          <span className="text-yellow-500">Portfolio</span>
        </motion.h2>

        {/* Live status 
        <div className="flex items-center justify-center gap-3 mb-6">
          {loading ? (
            <div className="text-xs text-slate-300">Loading projects…</div>
          ) : isLive ? (
            <div className="inline-flex items-center gap-2 text-xs bg-green-700/20 px-3 py-1 rounded-full border border-green-600 text-green-200">
              Live
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
          ) : liveError ? (
            <div className="text-xs text-rose-400">Live fetch failed</div>
          ) : (
            <div className="text-xs text-slate-400">Using local projects</div>
          )}
        </div> */}

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 text-xs sm:text-base font-semibold">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 ${
                activeCategory === c
                  ? "bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 text-black shadow-lg"
                  : "bg-transparent text-white border border-white/6 hover:bg-white/4"
              }`}
              aria-pressed={activeCategory === c}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
<AnimatePresence mode="wait">
  <motion.div
    key={`${activeCategory}-${currentPage}`}
    initial="hidden"
    animate="show"
    exit="hidden"
    variants={gridVariants}
    className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-6 sm:gap-8"
  >
    {pageItems.map((project, index) => (
      <motion.article
        key={project?.id ?? `${project.title}-${index}`}
        variants={itemVariants}
        className="relative bg-white/4 rounded-lg overflow-hidden border border-white/6 group transition-transform duration-300 hover:scale-[1.02]"
        role="article"
        aria-label={project.title}
      >
        <div className="relative z-10 h-[250px] sm:h-[300px] md:h-[350px] overflow-hidden">
          <motion.div
            className="w-full h-full"
            animate={{ y: [12, -12, 12] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: index * 0.15,
            }}
          >
            {project.video ? (
              <video
                src={project.video}
                className="w-full h-full object-cover transition duration-300"
                autoPlay
                loop
                muted
                playsInline
              />
            ) : (
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition duration-300"
              />
            )}
          </motion.div>

          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-opacity duration-300 z-10" />

          <div
            className="absolute left-0 right-0 bottom-0 z-20
                 transform translate-y-[65%] group-hover:translate-y-0
                 transition-transform duration-300"
          >
            <div className="bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 text-black px-3 sm:px-4 py-2 sm:py-3 font-bold text-sm sm:text-base">
              {project.title}
            </div>

            <div className="bg-[#1e1e1e] px-3 sm:px-4 pb-4 pt-3 sm:pt-4">
              <p className="text-white text-xs sm:text-sm mb-3 text-center">
                {project.description}
              </p>

              <div className="flex gap-2 sm:gap-3 w-full justify-center flex-wrap">
                {project.tools && project.tools.length > 0 && (
                  <div className="flex-1 max-w-[120px] sm:max-w-[130px]">
                    <div className="flex items-center justify-center gap-1 bg-black text-[10px] sm:text-xs py-1 sm:py-1.5 px-3 sm:px-4 rounded-full w-full h-8 sm:h-9 transition">
                      {project.tools.map((tool, i) => (
                        <span key={i} className="text-white" title={tool}>
                          {toolIcons[tool] ?? tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex-1 max-w-[120px] sm:max-w-[130px]">
                  <a
                    href={project.viewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1 bg-black text-white text-[10px] sm:text-xs py-1 sm:py-1.5 px-3 sm:px-4 rounded-full w-full h-8 sm:h-9 hover:bg-yellow-400 hover:text-black transition"
                    aria-label={`View ${project.title}`}
                  >
                    <FaEye className="text-xs sm:text-sm" /> View
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    ))}
  </motion.div>
</AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="text-gray-400 mt-6 text-center">
            No projects found in this category.
          </motion.p>
        )}

      {/* Pagination */}
<div className="mt-12 flex flex-col gap-4">

  {/* Info */}
  <div className="text-center sm:text-left text-sm text-slate-400">
    Showing{" "}
    <span className="text-white">
      {totalItems === 0 ? 0 : start + 1}–{Math.min(start + itemsPerPage, totalItems)}
    </span>{" "}
    of <span className="text-white">{totalItems}</span> projects
  </div>

  {/* Controls */}
  <nav
    aria-label="Pagination"
    className="flex flex-col sm:flex-row items-center justify-between gap-4"
  >
    {/* Left buttons */}
    <div className="flex items-center gap-2">

      {/* First */}
      <button
        onClick={() => setCurrentPage(1)}
        disabled={currentPage === 1}
        className="pagination-btn"
      >
        « First
      </button>

      {/* Prev */}
      <button
        onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
        disabled={currentPage === 1}
        className="pagination-btn"
      >
        ‹ Prev
      </button>
    </div>

    {/* Numbered Pages – Mobile scrollable pills */}
    <div className="flex overflow-x-auto scrollbar-hide sm:overflow-visible sm:flex-wrap gap-2 px-2 py-1 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
      {getPageRange(currentPage, totalPages, 5).map((pg, i) =>
        pg === "..." ? (
          <span
            key={i}
            className="text-slate-400 px-3 py-2 text-sm select-none"
          >
            …
          </span>
        ) : (
          <button
            key={pg}
            onClick={() => setCurrentPage(pg)}
            aria-current={currentPage === pg ? "page" : undefined}
            className={`pagination-number ${
              currentPage === pg ? "active" : ""
            }`}
          >
            {pg}
          </button>
        )
      )}
    </div>

    {/* Right buttons */}
    <div className="flex items-center gap-2">
      {/* Next */}
      <button
        onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
        disabled={currentPage === totalPages}
        className="pagination-btn"
      >
        Next ›
      </button>

      {/* Last */}
      <button
        onClick={() => setCurrentPage(totalPages)}
        disabled={currentPage === totalPages}
        className="pagination-btn"
      >
        Last »
      </button>
    </div>
  </nav>
</div>

      </div>
    </section>
  );
}
