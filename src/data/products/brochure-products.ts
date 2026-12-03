import type { ProductDetails } from "@/types/product.types";

type BrochureProduct = ProductDetails & {
  slug: string;
  name: string;
  image: string;
  description: string;
  overview: string;
  features: readonly string[];
};

const commonPlatforms = ["Fixed-wing UAVs", "VTOL UAVs", "Quadcopters", "Hexacopters", "Octocopters"];

export const brochureProducts: Record<"fc-v7" | "agri-v7" | "led" | "current-sensor" | "gps-rtk", BrochureProduct> = {
  "fc-v7": {
    slug: "fc-v7",
    name: "KFT FC-V7 Flight Controller",
    image: "/images/home/hardware/fcv7.png",
    description: "Made-in-India flight controller for multirotor, VTOL and fixed-wing UAVs, with ArduPilot and PX4 support.",
    overview: "The KFT FC-V7 brings flight control, navigation and peripheral integration together for multirotor, VTOL and fixed-wing aircraft. It supports automated missions and configurable failsafes for a range of UAV operations.",
    features: ["ArduPilot and PX4", "8 main and 6 auxiliary outputs", "GNSS and RTK navigation"],
    specifications: [
      ["Supported multirotor frames", "Quadcopter (X, +), hexacopter (X, +, Y6) and coaxial X, up to 8 rotors"],
      ["ESC protocols", "PWM (50–490 Hz), OneShot125, DShot150/300/600 and DroneCAN ESC"],
      ["Output channels", "8 main (I/O co-processor) and 6 auxiliary"],
      ["Receiver input", "S.BUS"],
      ["Battery support", "6S–22S LiPo via PMU V2.0, or 2S–14S with an alternate power module"],
      ["Typical power consumption", "Less than 4 W"],
      ["Operating temperature", "−20 °C to +60 °C"],
      ["Storage temperature", "−40 °C to +55 °C"],
      ["Failsafe options", "Return-to-Launch, Hover and Land"],
      ["GNSS hover accuracy", "±1.0 m horizontal and ±0.3 m vertical"],
      ["RTK hover accuracy", "±0.10 m horizontal and ±0.15 m vertical"],
      ["Maximum tilt angle", "35°"],
    ],
    capabilities: [
      ["Flight and positioning modes", "Stabilize, Altitude Hold, Loiter, Position Hold, Guided, Circle, Follow and AutoTune."],
      ["Automated missions", "Auto for waypoint spray missions, terrain-following spray, breakpoint resume and A–B line operation."],
      ["Return and recovery", "Return-to-Launch, Smart RTL and Land modes."],
      ["Operational safeguards", "Cylindrical and polygonal geofencing, RC/GCS/battery/EKF failsafes, vibration protection, low-flow and empty-tank interlocks, pre-arm checks, and tilt and yaw limits."],
    ],
    platforms: ["Fixed-wing UAVs", "Fixed-wing VTOL UAVs", "Quadcopters", "Hexacopters", "Octocopters", "Coaxial multirotors"],
    firmware: ["ArduPilot", "PX4"],
    applications: ["Surveillance and reconnaissance", "Aerial mapping and surveying", "Precision agriculture", "Industrial inspection", "Payload delivery", "UAV research and development"],
  },
  "agri-v7": {
    slug: "agri-v7",
    name: "KFT AGRI-V7 Agricultural Flight Controller",
    image: "/images/home/hardware/agriV7.png",
    description: "Made-in-India flight controller for crop spraying, fogging and seeding, with support for up to four spray pumps.",
    overview: "Built for agricultural UAVs, the KFT AGRI-V7 combines flight control and sensing with dedicated inputs for spray flow and tank level. Its EMI-resistant design supports operation in high-vibration and high-load environments.",
    features: ["Up to four spray pumps", "Flow and tank-level feedback", "Automatic spraying via mission control"],
    specifications: [
      ["S.Bus", "One servo output and an RC input"],
      ["Telemetry and GPS", "One telemetry port and one GPS port"],
      ["I²C and CAN", "One I²C port and dual CAN (CAN1 and CAN2)"],
      ["USB and status hardware", "One USB port, buzzer and boot LED"],
      ["Input protection", "Reverse polarity, overvoltage and overcurrent protection"],
      ["Electrical protection", "Ignition-spike protection and ESD-protected inputs"],
      ["Peripheral outputs", "Overcurrent protection on all peripheral outputs"],
    ],
    capabilities: [
      ["Spray system integration", "Connect up to four pumps and monitor flow and tank level through dedicated sensor feedback."],
      ["Automatic spraying", "Run spray operations from the ground control station or as part of a planned mission."],
      ["Failsafe spray cut-off", "Stops spraying on a low-battery warning, Return-to-Launch or a system error."],
    ],
    platforms: ["Agricultural quadcopters", "Agricultural hexacopters", "Agricultural octocopters", "Heavy-lift agricultural UAVs", "Fogging UAVs", "Granular spreading UAVs"],
    firmware: ["ArduPilot", "PX4"],
    applications: ["Precision crop spraying", "Agricultural fogging", "Seed broadcasting", "Granular fertilizer spreading", "Automated spraying missions"],
  },
  led: {
    slug: "led",
    name: "KFT RGB LED Drone Status Indicator",
    image: "/images/home/hardware/led.png",
    description: "Made-in-India external RGB indicator for displaying drone status from a Pixhawk flight controller.",
    overview: "The KFT RGB LED gives ground crews a visible way to check drone status. Connect it to a compatible Pixhawk flight controller using the included 3-pin servo extension cable and configure the indications for your aircraft.",
    features: ["Configurable RGB status display", "Included 3-pin servo extension cable"],
    specifications: [
      ["Input voltage", "5 V"],
      ["Colour", "RGB"],
      ["Weight", "5 g"],
      ["Dimensions", "24 × 24 × 8.9 mm"],
      ["Cable", "3-pin servo extension cable"],
    ],
    capabilities: [
      ["External status display", "Shows configured aircraft states using an externally mounted RGB indicator."],
      ["Flight controller connection", "The included extension cable connects the indicator to a compatible Pixhawk controller."],
    ],
    platforms: [...commonPlatforms, "Agricultural UAVs", "Industrial UAVs", "Custom-built UAVs"],
    applications: ["Flight mode and status indication", "Arming and disarming indication", "GPS status indication", "Battery and system health indication", "Visual alerts for ground crews"],
  },
  "current-sensor": {
    slug: "current-sensor",
    name: "KFT Hall Current and Voltage Sensor",
    image: "/images/home/hardware/currentSensor.png",
    description: "Made-in-India power monitoring module for 2S–22S UAV systems, with non-contact current sensing up to 200 A.",
    overview: "The KFT Hall Sensor combines non-contact current sensing and voltage monitoring for UAV power systems. It provides live data to compatible controllers such as KFT V7 and Pixhawk for power monitoring during flight.",
    features: ["Up to 200 A current sensing", "2S–22S power systems", "Flight controller telemetry"],
    specifications: [
      ["Product type", "Hall sensor"],
      ["Current capacity", "200 A"],
      ["Compatible power systems", "2S–22S"],
      ["Sensor supply voltage", "5 V"],
      ["Detection ratio", "125 A/V"],
      ["Detection reference", "0.4 V at 50 A"],
      ["Threading aperture", "10 mm"],
      ["Mounting-hole spacing", "21 mm"],
      ["Dimensions (L × W × H)", "29 × 20 × 12.2 mm"],
      ["Weight", "15 g"],
    ],
    capabilities: [
      ["Non-contact current sensing", "Measures current without a direct electrical connection to the conductor being monitored."],
      ["Separate sensing module", "Uses a separate Hall sensor and main module with integrated digital processing and a built-in reference."],
      ["Live power telemetry", "Reports current and voltage data to compatible flight controllers."],
    ],
    platforms: [...commonPlatforms, "Heavy-lift UAVs", "Agricultural UAVs", "High-power UAVs", "KFT V7 and Pixhawk flight controllers"],
    applications: ["Real-time battery current and voltage monitoring", "Power and energy consumption analysis", "Battery performance monitoring", "Flight power management", "UAV health and flight performance monitoring"],
  },
  "gps-rtk": {
    slug: "gps-rtk",
    name: "KFT GPS DroneCAN GNSS Module",
    image: "/images/home/hardware/gps.png",
    description: "Made-in-India GNSS module with DroneCAN connectivity, an IST 8310 compass and navigation updates up to 25 Hz.",
    overview: "KFT GPS provides positioning and heading data for UAV navigation over a 1 Mbit/s DroneCAN connection. The STM32-based module supports firmware updates and can be integrated using Mission Planner.",
    features: ["DroneCAN at 1 Mbit/s", "Up to 25 Hz navigation updates", "IST 8310 compass"],
    specifications: [
      ["Model", "KFT GPS"],
      ["Position accuracy", "1.5 m (3D fix), HDOP 0.4"],
      ["Maximum satellites", "Up to 32"],
      ["Processor", "STM32"],
      ["Navigation update rate", "Up to 25 Hz"],
      ["Compass", "IST 8310"],
      ["Communication protocol", "DroneCAN at 1 Mbit/s"],
      ["Operating temperature", "−15 °C to +60 °C"],
      ["Dimensions (L × W × H)", "71 × 65 × 13 mm"],
      ["Weight", "57 g"],
    ],
    capabilities: [
      ["Navigation and heading", "Tracks up to 32 satellites and provides heading data from the integrated IST 8310 compass."],
      ["DroneCAN connectivity", "Sends navigation updates over a 1 Mbit/s bus and supports integration through Mission Planner."],
      ["Enclosure protection", "Designed for improved resistance to dust and water."],
    ],
    platforms: [...commonPlatforms, "Agricultural UAVs", "Custom-built UAVs", "DroneCAN navigation systems", "ArduPilot- and PX4-based UAVs"],
    applications: ["UAV positioning and waypoint navigation", "Autonomous flight", "Aerial mapping and surveying", "Precision agriculture", "Surveillance and reconnaissance", "UAV research and development"],
  },
};
