import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiPhp,
  SiWordpress,
  SiYoast,
  SiShopify,
  SiSquarespace,
  SiWebflow,
  SiFigma,
  SiCanva,
  SiAdobephotoshop,
  SiAdobeaftereffects,
  SiGithub,
  SiCpanel,
  SiVercel,
  SiElementor,
  SiGoogleanalytics,
  SiHostinger,
  SiWoocommerce,
} from "react-icons/si";
import { FiLayers } from "react-icons/fi";
import { FaRegCalendarAlt, FaServer} from "react-icons/fa";
import { AiOutlineCode } from "react-icons/ai";
import { MdOutlineStorage } from "react-icons/md";
import { BiPaint } from "react-icons/bi";
import { LuMonitorSmartphone } from "react-icons/lu";
import { RiCloudLine } from "react-icons/ri";

const BRAND_LOGOS = {
  "Claude": { path: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" },
  "Cursor": { path: "M11.503.131 1.891 5.678a.84.84 0 0 0-.42.726v11.188c0 .3.162.575.42.724l9.609 5.55a1 1 0 0 0 .998 0l9.61-5.55a.84.84 0 0 0 .42-.724V6.404a.84.84 0 0 0-.42-.726L12.497.131a1.01 1.01 0 0 0-.996 0M2.657 6.338h18.55c.263 0 .43.287.297.515L12.23 22.918c-.062.107-.229.064-.229-.06V12.335a.59.59 0 0 0-.295-.51l-9.11-5.257c-.109-.063-.064-.23.061-.23" },
  "GitHub Copilot": { path: "M23.922 16.997C23.061 18.492 18.063 22.02 12 22.02 5.937 22.02.939 18.492.078 16.997A.641.641 0 0 1 0 16.741v-2.869a.883.883 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656.167-.429.414-1.055.644-1.517a10.098 10.098 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368.397-.406.89-.717 1.474-.952C7.255 2.937 9.248 1.98 11.978 1.98c2.731 0 4.767.957 6.166 2.093.584.235 1.077.546 1.474.952.85.869 1.132 2.037 1.132 3.368 0 .368-.014.733-.052 1.086.23.462.477 1.088.644 1.517 1.258.364 2.233 1.721 2.605 2.656a.841.841 0 0 1 .053.22v2.869a.641.641 0 0 1-.078.256Zm-11.75-5.992h-.344a4.359 4.359 0 0 1-.355.508c-.77.947-1.918 1.492-3.508 1.492-1.725 0-2.989-.359-3.782-1.259a2.137 2.137 0 0 1-.085-.104L4 11.746v6.585c1.435.779 4.514 2.179 8 2.179 3.486 0 6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259-1.59 0-2.738-.545-3.508-1.492a4.359 4.359 0 0 1-.355-.508Zm2.328 3.25c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm-5 0c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm3.313-6.185c.136 1.057.403 1.913.878 2.497.442.544 1.134.938 2.344.938 1.573 0 2.292-.337 2.657-.751.384-.435.558-1.15.558-2.361 0-1.14-.243-1.847-.705-2.319-.477-.488-1.319-.862-2.824-1.025-1.487-.161-2.192.138-2.533.529-.269.307-.437.808-.438 1.578v.021c0 .265.021.562.063.893Zm-1.626 0c.042-.331.063-.628.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578-.341-.391-1.046-.69-2.533-.529-1.505.163-2.347.537-2.824 1.025-.462.472-.705 1.179-.705 2.319 0 1.211.175 1.926.558 2.361.365.414 1.084.751 2.657.751 1.21 0 1.902-.394 2.344-.938.475-.584.742-1.44.878-2.497Z" },
  "Cloudflare": { path: "M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713c-.0283-.042-.0351-.0986-.021-.1553.0278-.084.1123-.1484.2036-.1562l8.7359-.1123c1.0351-.0489 2.1601-.8868 2.5537-1.9136l.499-1.3013c.0215-.0561.0293-.1128.0147-.168-.5625-2.5463-2.835-4.4453-5.5499-4.4453-2.5039 0-4.6284 1.6177-5.3876 3.8614-.4927-.3658-1.1187-.5625-1.794-.499-1.2026.119-2.1665 1.083-2.2861 2.2856-.0283.31-.0069.6128.0635.894C1.5683 13.171 0 14.7754 0 16.752c0 .1748.0142.3515.0352.5273.0141.083.0844.1475.1689.1475h15.9814c.0909 0 .1758-.0645.2032-.1553l.12-.4268zm2.7568-5.5634c-.0771 0-.1611 0-.2383.0112-.0566 0-.1054.0415-.127.0976l-.3378 1.1744c-.1475.5068-.0918.9707.1543 1.3164.2256.3164.6055.498 1.0625.5195l1.8437.1133c.0557 0 .1055.0263.1329.0703.0283.043.0351.1074.0214.1562-.0283.084-.1132.1485-.204.1553l-1.921.1123c-1.041.0488-2.1582.8867-2.5527 1.914l-.1406.3585c-.0283.0713.0215.1416.0986.1416h6.5977c.0771 0 .1474-.0489.169-.126.1122-.4082.1757-.837.1757-1.2803 0-2.6025-2.125-4.727-4.7344-4.727" },
  "GoDaddy": { path: "M20.702 2.29c-2.494-1.554-5.778-1.187-8.706.654C9.076 1.104 5.79.736 3.3 2.29c-3.941 2.463-4.42 8.806-1.07 14.167 2.47 3.954 6.333 6.269 9.77 6.226 3.439.043 7.301-2.273 9.771-6.226 3.347-5.361 2.872-11.704-1.069-14.167zM4.042 15.328a12.838 12.838 0 01-1.546-3.541 10.12 10.12 0 01-.336-3.338c.15-1.98.956-3.524 2.27-4.345 1.315-.822 3.052-.87 4.903-.137.281.113.556.24.825.382A15.11 15.11 0 007.5 7.54c-2.035 3.255-2.655 6.878-1.945 9.765a13.247 13.247 0 01-1.514-1.98zm17.465-3.541a12.866 12.866 0 01-1.547 3.54 13.25 13.25 0 01-1.513 1.984c.635-2.589.203-5.76-1.353-8.734a.39.39 0 00-.563-.153l-4.852 3.032a.397.397 0 00-.126.546l.712 1.139a.395.395 0 00.547.126l3.145-1.965c.101.306.203.606.28.916.296 1.086.41 2.214.335 3.337-.15 1.982-.956 3.525-2.27 4.347a4.437 4.437 0 01-2.25.65h-.101a4.432 4.432 0 01-2.25-.65c-1.314-.822-2.121-2.365-2.27-4.347-.074-1.123.039-2.251.335-3.337a13.212 13.212 0 014.05-6.482 10.148 10.148 0 012.849-1.765c1.845-.733 3.586-.685 4.9.137 1.316.822 2.122 2.365 2.271 4.345a10.146 10.146 0 01-.33 3.334z" },
  "Codex": { path: "M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z", fillRule: "evenodd" },
  "Lovable": { path: "M7.082 0c3.91 0 7.081 3.179 7.081 7.1v2.7h2.357c3.91 0 7.082 3.178 7.082 7.1 0 3.923-3.17 7.1-7.082 7.1H0V7.1C0 3.18 3.17 0 7.082 0z", fillRule: "evenodd" },
  "ChatGPT": { path: "M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z", fillRule: "evenodd" },
  "Grok": { path: "M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815", fillRule: "evenodd" },
};

const BrandLogo = ({ name }) => {
  const logo = BRAND_LOGOS[name];

  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5 text-black"
      fill="currentColor"
      fillRule={logo.fillRule || "nonzero"}
      aria-hidden="true"
      focusable="false"
    >
      <path d={logo.path} />
    </svg>
  );
};

const Resume = () => {
  const [activeTab, setActiveTab] = useState("skills");
  const [modalImage, setModalImage] = useState(null);

  const tabs = ["Skills", "Experience", "Education", "Achievements"];

  const experiences = [
  {
    image: "/img/Experience/borderdme.webp",
    role: "WordPress & Shopify Web Developer",
    company: "Border Medical Supplies & Equipment (Remote from Mexico border)",
    year: "2025",
  },
  {
    image: "/img/Experience/SALS3.webp",
    role: "Shopify Web Developer",
    company: "SALS3 - Online Lifestyle Shopping platform (Remote from Australia)",
    year: "2025",
  },
  {
    image: "/img/Experience/CityHill.webp",
    role: "WordPress Developer",
    company: "CityHill Church (Remote from South Africa)",
    year: "2024",
  },
  {
    image: "/img/Experience/I&A.webp",
    role: "Full Stack Web Developer",
    company: "Glimbyte - I&A International (Remote from Albania, Ireland)",
    year: "2024",
  },
  {
    image: "/img/Experience/phrmdologo.webp",
    role: "Database Management",
    company: "PHRMDO, Misamis Occidental (Local From Philippines)",
    year: "2024",
  },
  {
    image: "/img/Experience/AgriMart.webp",
    role: "Web Developer",
    company: "AgriMart - USTP (Local From Philippines)",
    year: "2024",
  },
  {
    image: "/img/Experience/DentalBilling.webp",
    role: "Web Developer and Graphics Designer",
    company: "Dental Billing Innovative (Remote from U.S)",
    year: "2023",
  },
  {
    image: "/img/Experience/Brad.webp",
    role: "Graphics and Web Designer",
    company: "Brad Chapman Vocal Coach (Remote from Las Vegas, Nevada)",
    year: "2023",
  },
  {
    image: "/img/Experience/Dad'sWallet.webp",
    role: "Web Developer and SEO Optimization",
    company: "Dad's Wallet (Remote from Australia)",
    year: "2022",
  },
  {
    image: "/img/Experience/penguinpr.webp",
    role: "Web Developer and Graphics Designer",
    company: "Penguin PR - Marketing Agency (Remote from U.S)",
    year: "2022",
  },
  {
    image: "/img/Experience/gcmlogo.webp",
    role: "Graphic Designer",
    company: "GCM Church Oroquieta (Local From Philippines)",
    year: "2022",
  },
  {
    image: "/img/Experience/dure&dunelogo.webp",
    role: "Computer System Servicing",
    company: "Deor & Dune Academe School of Technology Inc. (Local From Philippines)",
    year: "2020",
  },
];


  const education = [
    {
      image: "/img/Education/MU Logo.webp",
      year: "2023 - 2024",
      school: "Misamis University",
      course: "Bachelor of Science in Information Technology",
    },
    {
      image: "/img/Education/MONHS.webp",
      year: "2019 - 2020",
      school: "Misamis Occidental National Highschool",
      course: "Information and Communication Technology",
    },
  ];

  const achievements = [
    {
      image: "/img/acheivements/nc2certificate.webp",
      title: "National Certificate II | Computer System Servicing",
      description: "Certified under Philippine TVET Competency System.",
      date: "February 05, 2020",
    },
    {
      image: "/img/acheivements/phrmdoaward.webp",
      title: "Certificate of Completion",
      description: "Completed 486-hour Work Immersion at PHRMDO.",
      date: "May 27, 2024",
    },
    {
      image: "/img/acheivements/mkrotikcertificate.webp",
      title: "Certificate of Participation",
      description: `"Mikrotik: Managing Networks" at Misamis University.`,
      date: "May 13, 2023",
    },
  ];

 const skills = {
  frontend: [
    { name: "HTML", icon: <SiHtml5 className="text-black text-xl" /> },
    { name: "CSS", icon: <SiCss3 className="text-black text-xl" /> },
    { name: "JavaScript", icon: <SiJavascript className="text-black text-xl" /> },
    { name: "React", icon: <SiReact className="text-black text-xl" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-black text-xl" /> },
    { name: "Tailwind", icon: <SiTailwindcss className="text-black text-xl" /> },
    { name: "Liquid",icon: (<img src="/svg/liquid.svg" alt="Liquid" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
    { name: "Elementor", icon: <SiElementor className="text-black text-xl" /> },
    { name: "WooCommerce", icon: <SiWoocommerce className="text-black text-xl" /> },
    { name: "Divi",icon: (<img src="/svg/Divi.svg" alt="Divi" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
    { name: "Gutenberg",icon: (<img src="/svg/Gutenberg.svg" alt="Gutenberg" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
    { name: "WPBakery",icon: (<img src="/svg/wpbakery.svg" alt="WPBakery" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
    { name: "Shogun",icon: (<img src="/svg/shogun.svg" alt="Shogun" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
    { name: "Foxify",icon: (<img src="/svg/foxify.svg" alt="Foxify" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
   
  ],
  backend: [
    { name: "PHP", icon: <SiPhp className="text-black text-xl" /> },
    { name: "MySQL",icon: (<img src="/svg/MySQL.svg"alt="MySQL" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
    { name: "Yoast SEO", icon: <SiYoast className="text-black text-xl" /> },
    { name: "Google Analytics", icon: < SiGoogleanalytics className="text-black text-xl" /> },
  ],
  aiTools: [
    { name: "Claude", icon: <BrandLogo name="Claude" /> },
    { name: "Cursor", icon: <BrandLogo name="Cursor" /> },
    { name: "Codex", icon: <BrandLogo name="Codex" /> },
    { name: "Lovable", icon: <BrandLogo name="Lovable" /> },
    { name: "GitHub Copilot", icon: <BrandLogo name="GitHub Copilot" /> },
    { name: "ChatGPT", icon: <BrandLogo name="ChatGPT" /> },
    { name: "Grok", icon: <BrandLogo name="Grok" /> },
  ],
  cms: [
    { name: "WordPress", icon: <SiWordpress className="text-black text-xl" /> },
    { name: "Shopify", icon: <SiShopify className="text-black text-xl" /> },
    { name: "Wix",icon: (<img src="/svg/Wix.svg" alt="Wix" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},
    { name: "Squarespace", icon: <SiSquarespace className="text-black text-xl" /> },
    { name: "Webflow", icon: <SiWebflow className="text-black text-xl" /> },
    { name: "GoHighLevel",icon: (<img src="/svg/gohighlevel.svg" alt="GoHighLevel" className="w-6 h-6 brightness-0 pointer-events-none select-none" draggable="false" onContextMenu={(e) => e.preventDefault()}/>),},


  ],
  deploy: [
    { name: "GitHub", icon: <SiGithub className="text-black text-xl" /> },
    { name: "cPanel", icon: <SiCpanel className="text-black text-xl" /> },
    { name: "Hostinger", icon: <SiHostinger className="text-black text-xl" /> },
    { name: "Vercel", icon: <SiVercel className="text-black text-xl" /> },
    { name: "Cloudflare", icon: <BrandLogo name="Cloudflare" /> },
    { name: "GoDaddy", icon: <BrandLogo name="GoDaddy" /> },
  ],
  design: [
    { name: "Figma", icon: <SiFigma className="text-black text-xl" /> },
    { name: "Canva", icon: <SiCanva className="text-black text-xl" /> },
    { name: "Photoshop", icon: <SiAdobephotoshop className="text-black text-xl" /> },
    { name: "After Effects", icon: <SiAdobeaftereffects className="text-black text-xl" /> },
  ],
};

  const fadeVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="resume" className="bg-black text-white py-24 px-8 md:px-24 xl:px-32 scroll-mt-24">
      {/* --- Modal Image --- */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center"
          onClick={() => setModalImage(null)}
        >
          <div className="relative max-w-3xl w-full px-4" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setModalImage(null)}
              className="absolute top-2 right-2 text-white text-3xl font-bold hover:text-red-400"
            >
              &times;
            </button>
            <img
              src={modalImage}
              alt="Preview"
              className="w-full max-h-[80vh] object-contain rounded-md"
            />
          </div>
        </div>
      )}

      <div className="max-w-screen-xl mx-auto grid md:grid-cols-3 gap-12">
        {/* --- Left Side Tabs --- */}
        <div>
          <h2 className="text-4xl font-extrabold mb-6">Why Hire Me?</h2>
          <p className="text-base text-gray-300 mb-8 leading-relaxed">
            I bring real-world experience from local institutions to global companies.
            From full-stack development to design and SEO, I help brands shine online.
          </p>

          <div className="space-y-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`w-full text-left px-5 py-3 rounded-md border text-base transition ${
                  activeTab === tab.toLowerCase()
                    ? "border-transparent bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 text-black font-semibold"
                    : "bg-[#0d0c0c] text-white border-[#201d1d] hover:bg-[#1d1b1b]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* --- Right Side Content --- */}
        <div className="md:col-span-2">
          <h3 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 mb-4">
            My {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h3>
          <p className="text-base text-gray-300 mb-6 leading-relaxed">
            Here's a look at my {activeTab}.
          </p>

          <div className="max-h-[600px] overflow-y-auto pr-3 gradient-scrollbar">
            <AnimatePresence mode="wait">
              {activeTab === "skills" && (
                <motion.div
                  key="skills"
                  variants={fadeVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0 }}
                  className="space-y-12"
                >
                  {Object.entries(skills).map(([category, list]) => {
                    const categoryLabels = {
                      frontend: {
                        label: "Frontend Development",
                        icon: <LuMonitorSmartphone className="text-yellow-400 text-lg mr-2" />,
                      },
                      backend: {
                        label: "Backend Development",
                        icon: <MdOutlineStorage className="text-yellow-400 text-lg mr-2" />,
                      },
                      aiTools: {
                        label: "AI Tools Used in Coding",
                        icon: <AiOutlineCode className="text-yellow-400 text-lg mr-2" />,
                      },
                      cms: {
                        label: "CMS Builders",
                        icon: <FiLayers className="text-yellow-400 text-lg mr-2" />,
                      },
                      deploy: {
                        label: "Deployment & Hosting",
                        icon: <RiCloudLine className="text-yellow-400 text-lg mr-2" />,
                      },
                      design: {
                        label: "Design & Creative Tools",
                        icon: <BiPaint className="text-yellow-400 text-lg mr-2" />,
                      },
                    };

                    const section = categoryLabels[category] || { label: category, icon: <SiCodepen className="text-yellow-400 text-lg mr-2" /> };

                    return (
                      <div key={category} className="space-y-4">
                        {/* Divider with icon and label */}
                        <div className="relative flex items-center justify-center">
                          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>
                          <h3 className="relative flex items-center px-4 text-lg font-semibold text-yellow-400 bg-black uppercase tracking-wide">
                            {section.icon}
                            {section.label}
                          </h3>
                        </div>

                        {/* Skills Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
                          {list.map((skill, idx) => (
                            <motion.div
                              key={idx}
                              whileHover={{ y: -5 }}
                              className="relative flex flex-col items-center justify-center px-4 py-4 text-sm font-semibold text-black rounded-md bg-gradient-to-r from-yellow-400 via-amber-300 to-yellow-500 shadow-md overflow-hidden group transition-all duration-300 hover:shadow-[0_0_20px_4px_rgba(255,215,0,0.6)] hover:scale-[1.05]"
                            >
                              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-out" />
                              <div className="mb-1 relative z-10">{skill.icon}</div>
                              <div className="text-xs sm:text-sm text-center relative z-10">{skill.name}</div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {activeTab === "experience" && (
                <motion.div
                  key="experience"
                  variants={fadeVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0 }}
                  className="grid md:grid-cols-2 gap-6"
                >
                  {experiences.map((exp, idx) => (
                    <div key={idx} className="bg-[#0d0c0c] rounded-md p-5 shadow border border-[#201d1d] flex gap-4">
                      <img
                        src={exp.image}
                        alt={exp.company}
                        onClick={() => setModalImage(exp.image)}
                        className="w-16 h-16 object-contain rounded cursor-pointer hover:scale-105 transition-transform duration-200"
                      />
                      <div>
                        <p className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                          <FaRegCalendarAlt className="text-amber-300" />
                          {exp.year}
                        </p>
                        <h4 className="text-lg font-semibold mt-1">{exp.role}</h4>
                        <p className="text-sm text-gray-300 mt-1">{exp.company}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "education" && (
                <motion.div
                  key="education"
                  variants={fadeVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0 }}
                  className="grid md:grid-cols-2 gap-6"
                >
                  {education.map((edu, idx) => (
                    <div key={idx} className="bg-[#0d0c0c] rounded-md p-5 shadow border border-[#201d1d] flex gap-4">
                      <img
                        src={edu.image}
                        alt={edu.school}
                        onClick={() => setModalImage(edu.image)}
                        className="w-16 h-16 object-contain rounded cursor-pointer hover:scale-105 transition-transform duration-200"
                      />
                      <div>
                        <p className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                          <FaRegCalendarAlt className="text-amber-300" />
                          {edu.year}
                        </p>
                        <h4 className="text-lg font-semibold mt-1">{edu.school}</h4>
                        <p className="text-sm text-gray-300 mt-1">{edu.course}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "achievements" && (
                <motion.div
                  key="achievements"
                  variants={fadeVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0 }}
                  className="grid md:grid-cols-2 gap-6"
                >
                  {achievements.map((ach, idx) => (
                    <div key={idx} className="bg-[#0d0c0c] rounded-md p-5 shadow border border-[#201d1d] flex gap-4">
                      <img
                        src={ach.image}
                        alt={ach.title}
                        onClick={() => setModalImage(ach.image)}
                        className="w-16 h-16 object-contain rounded cursor-pointer hover:scale-105 transition-transform duration-200"
                      />
                      <div>
                        <p className="text-sm font-bold text-yellow-400 flex items-center gap-2">
                          <FaRegCalendarAlt className="text-amber-300" />
                          {ach.date}
                        </p>
                        <h4 className="text-lg font-semibold mt-1">{ach.title}</h4>
                        <p className="text-sm text-gray-300 mt-1">{ach.description}</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
