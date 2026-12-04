import { brochureProducts } from "./brochure-products";

export const hardwareProducts = [
  { slug: "agri-v7-combo", name: "KFT Agri-V7 Combo", image: "/images/products/kft-agri-v7-combo-platform.webp", description: "Flight management system for precision agriculture and automated crop spraying.", features: ["Redundant sensors", "Multi-GNSS navigation"] },
  { slug: "fc-v7-combo", name: "KFT FC-V7 Combo", image: "/images/products/kft-fc-v7-combo-platform.webp", description: "Integrated flight management system for professional UAV platforms.", features: ["Integrated flight management"] },
  brochureProducts["agri-v7"],
  brochureProducts["fc-v7"],
  {
    slug: "fpv-flight-controller",
    name: "FPV Flight Controller",
    image: "/images/products/fpv-flight-controller.webp",
    description: "Compact STM32H743 flight controller for FPV drones and multirotor UAVs.",
    features: ["Dual IMUs", "10 PWM outputs", "ArduPilot support"],
  },
  brochureProducts["gps-rtk"],
  {
    slug: "visionnav",
    name: "VisionNav",
    image: "/images/products/visionnav-payload.webp",
    description: "Vision-based drone navigation for environments with weak or unavailable satellite signals. Currently in development.",
    features: [],
  },
  { slug: "power-module", name: "KFT Power Module", image: "/images/home/hardware/powerModule.png", description: "Regulated power distribution for flight electronics and onboard accessories.", features: ["5.5 V regulated output", "3S–22S input"] },
  brochureProducts["current-sensor"],
  brochureProducts.led,
];
