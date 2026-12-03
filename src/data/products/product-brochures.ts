const brochures: Partial<Record<string, string>> = {
  "agri-v7": "/pdf/hardware/KFT-AGRI-V7 Brouchure - Made in India.pdf",
  "fc-v7": "/pdf/hardware/KFT-FC-V7 Brouchure - Made In India (1).pdf",
  "gps-rtk": "/pdf/hardware/KFT-GPS Brouchure - Made In India.pdf",
  "current-sensor": "/pdf/hardware/KFT-Hall-Sensor Brouchure - Made In India.pdf",
  led: "/pdf/hardware/KFT-LED Brouchure - Made In India.pdf",
  "kft-gcs": "/pdf/software/kft-gcs.pdf",
  "kft-configurator": "/pdf/software/kft-configurator.pdf",
  "fleet-management": "/pdf/software/fleet-management.pdf",
};

export function getProductBrochure(slug: string) {
  return Object.hasOwn(brochures, slug) ? brochures[slug] : undefined;
}
