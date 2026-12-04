import type { ProductDetails } from "@/types/product.types";

type SoftwareProduct = ProductDetails & {
  slug: string;
  title: string;
  description: string;
  image: string;
  detailImage?: string;
};

export const softwareProducts: readonly SoftwareProduct[] = [
  {
    slug: "kft-gcs",
    title: "KFT GCS",
    description: "Ground control software for flight monitoring, control, and mission management.",
    image: "/images/home/software/kft-gcs-mission-planning.webp",
    overview: "Developed in India, KFT GCS brings live telemetry, mission planning and flight controls into one Android ground control app. Agricultural operators can plan field coverage, monitor spraying and review flight logs.",
    download: "https://play.google.com/store/apps/details?id=com.kft.gcs",
    specifications: [
      ["Platform", "Android"],
      ["Vehicle connection", "TCP or Bluetooth"],
      ["Flight log download", "USB connection to the flight controller"],
      ["Mission types", "Waypoint and grid missions"],
      ["Field boundaries", "KML import or drawing on the map"],
      ["Map views", "Road and satellite"],
    ],
    capabilities: [
      ["Live flight monitoring", "View battery voltage, current, satellite count, positioning quality and arming status."],
      ["Agricultural mission planning", "Set grid spacing, direction, altitude and field margins when planning a mission."],
      ["Spray monitoring", "Monitor flow, treated area and liquid usage during supported operations."],
      ["Mission pause and resume", "Save the interruption point when pausing for a battery swap or refill."],
      ["Calibration and diagnostics", "Access aircraft and spray-system calibration tools from the app."],
    ],
    applications: ["Flight monitoring", "Agricultural mission planning", "Spray operation review"],
  },
  {
    slug: "kft-configurator",
    title: "KFT Configurator",
    description: "Configure, calibrate, and tune flight controllers from one desktop application.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB908Bq93O7DVOowDOkrMyB9rzB2JrBxdtjJsuuSOMpgi0zF3vmJunJ0ko-Tvu-jTk9PNs-jtOW7b4ty10zW528-11LcnpXT6aoz2GaCQ8QsjHt2L2_FjbDHrIjz4VUFLH08IR2c9xSEFv-k9Imre2EIyQlKLZd0--hm2TTFIZRqZAZiUTk25H4bv1nsC5l5niez0GALsVUULERh1SSI64GdfQnPWbvTNfzKFvm9P93",
    overview: "KFT Configurator is a desktop tool for setting up and fine-tuning drone flight controllers. Use it to program the controller, calibrate hardware and review settings before flight.",
    download: "https://apps.microsoft.com/detail/9nwr06bd6cq4",
    specifications: [["Platform", "Windows"]],
    capabilities: [
      ["Controller setup", "Program and configure a flight controller from the desktop application."],
      ["Calibration and tuning", "Calibrate hardware and adjust flight controller settings."],
    ],
    applications: ["Flight controller commissioning", "Maintenance and tuning"],
  },
  {
    slug: "fleet-management",
    title: "Fleet Management",
    description: "Track, schedule, and review agricultural operations across multiple drones.",
    image: "/images/home/software/fleet-management-monthly-dashboard.webp",
    detailImage: "/images/home/software/fleet-management-annual-dashboard.webp",
    overview: "Fleet Management gives agricultural teams one cloud dashboard for scheduling, tracking and reviewing work across multiple UAVs.",
    download: "https://kftgcs.com/",
    specifications: [["Delivery", "Cloud dashboard"], ["Scope", "Multi-UAV agricultural operations"]],
    capabilities: [
      ["Fleet scheduling", "Coordinate agricultural jobs across multiple drones."],
      ["Operations tracking", "Follow active work from a central dashboard."],
      ["Operations review", "Review completed jobs to assess fleet activity."],
    ],
    applications: ["Multi-drone agricultural operations", "Fleet reporting"],
  },
  {
    slug: "custom-gcs-support",
    title: "Custom GCS Support",
    description: "Adapt the Ground Control Station to your workflows and payloads.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXfRmOuYuP197CLBcWfBE2RjLoCdN7sAQYHh7N_JYdwb3D96d9wO3AdaWt3LG7p_OOpAiukyq2TE1S1xqge6jzDVsvyr4r4pM-mIrPolMDy_7tXr1I7YBGYPJglDm9QQDs4cgCS6K7NtjP2TLrBJ9nf-0QUym745UOpqBkrVfVIrkK0QkkAD4OefNkWbkUtBxMMPE-MfocJaSvUaebjUqgA9lxPbEPUOBWXnec5jxo",
    overview: "Work with Kapil Future Tech to adapt the Ground Control Station to your aircraft, payload and operator workflow. Contact us to discuss the interface changes or integration support you need.",
    capabilities: [
      ["Workflow customization", "Adapt the Ground Control Station interface to operator needs."],
      ["Payload integration", "Define requirements for payload controls, status displays and operator workflows."],
    ],
    applications: ["Custom operator workflows", "Payload integration"],
  }
];
