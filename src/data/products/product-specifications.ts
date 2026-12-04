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
  "fpv-flight-controller": {
    overview: "The FPV Flight Controller is a compact, high-performance control board powered by the STM32H743, designed for FPV drones and multirotor UAVs. It provides reliable flight stabilization, sensor processing, motor control, and peripheral connectivity with ArduPilot firmware support.",
    specifications: [
      ["Main MCU", "STM32H743VIT6"],
      ["CPU frequency", "480 MHz"],
      ["Flash", "2 MB"],
      ["IMU", "Dual IMUs"],
      ["OSD", "AT7456E analog OSD"],
      ["Storage", "MicroSD card"],
      ["UARTs", "6 × UART"],
      ["PWM outputs", "10"],
      ["DShot", "DShot and bidirectional DShot on PWM1–PWM8"],
      ["I²C", "1 × I²C"],
      ["CAN", "1 × CAN"],
      ["ADC", "2 × ADC (battery voltage and current)"],
      ["USB", "USB Type-C"],
      ["HD VTX", "DJI O3/O4 connector with DisplayPort"],
      ["5 V BEC", "5 V / 3 A"],
      ["9 V BEC", "9 V / 3 A"],
      ["Mounting pattern", "30.5 × 30.5 mm"],
      ["Mounting hole diameter", "4 mm"],
      ["Board dimensions", "38 × 38 × 8 mm"],
      ["UART6", "RC input"],
      ["UART7", "ESC telemetry"],
      ["Supported firmware", "ArduPilot, PX4, Betaflight, INAV"],
    ],
    applications: ["FPV drones", "Multirotor UAVs"],
  },
  visionnav: {
    overview: "VisionNav, currently in development at Kapil Future Tech, is a vision-based navigation technology designed to help drones understand their position when satellite signals are weak, blocked or unavailable. By combining onboard cameras with intelligent processing, it aims to estimate the drone's movement in real time without relying solely on GPS. VisionNav is a step towards more resilient and dependable drone operations in challenging environments.",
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
