import type { ProductDetails } from "@/types/product.types";

// Both combo images show these accessories alongside their respective controller.
const comboAccessories = [
  "KFT GPS / GNSS module",
  "KFT PMU V2.0 power module",
  "KFT Hall current sensor",
  "KFT RGB LED status indicator",
] as const;

export const productDetails: Partial<Record<string, ProductDetails>> = {
  "agri-v7-combo": {
    source: "https://www.kapilfuturetech.com/flight-controller-v7-view-details/",
    includedItems: ["KFT AGRI-V7 flight controller", ...comboAccessories],
    specifications: [
      ["Processor", "32-bit flight processor"],
      ["Navigation", "GPS, GLONASS, Galileo, BeiDou and NavIC"],
      ["Current sensing", "200 A Hall effect"],
      ["Operating temperature", "−10 °C to +60 °C"],
    ],
    capabilities: [
      ["Redundant flight sensors", "Dual IMUs and barometers provide independent sensor readings."],
      ["Spray system control", "Supports up to four pump outputs and flow meter monitoring."],
    ],
    applications: ["Precision crop spraying", "Agricultural flight logging"],
  },
  "fc-v7-combo": {
    source: "https://www.kapilfuturetech.com/products/",
    includedItems: ["KFT FC-V7 flight controller", ...comboAccessories],
    capabilities: [
      ["Integrated flight management", "An industrial flight management system for professional UAV platforms."],
    ],
    applications: ["Professional UAV integration", "Commercial and industrial flight management"],
  },
  "power-module": {
    source: "https://www.kapilfuturetech.com/power-module-view-details/",
    specifications: [
      ["Input voltage", "12–92 V (3S–22S)"],
      ["Output voltage", "5.5 V"],
      ["Output current", "3 A"],
      ["Dimensions", "47.3 × 27.3 × 12.8 mm"],
      ["Weight", "33 g"],
    ],
    capabilities: [
      ["Regulated supply", "Provides a 5.5 V rail for flight electronics."],
      ["Wide input range", "Accepts a 12–92 V input from the aircraft battery system."],
    ],
    applications: ["Regulated power for UAV flight electronics"],
  },
};
