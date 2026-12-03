// Update the filename hash whenever a GLB changes; browsers cache these URLs as immutable.
const agriV7 = { video: "AGRI-V7", model: "AGRI_V7.9b5c3a807528.glb" };
const fcV7 = { video: "FC_V7", model: "FC_V7.ddea4eef81c9.glb" };

export const productMedia: Partial<Record<string, { video?: string; model: string }>> = {
  "agri-v7": agriV7,
  "agri-v7-combo": agriV7,
  "fc-v7": fcV7,
  "fc-v7-combo": fcV7,
  "gps-rtk": { video: "GPS", model: "gps.233de1b2beed.glb" },
  "power-module": { video: "POWER_MODULE", model: "power_module.0db8078e805b.glb" },
  "current-sensor": { video: "CURRENT_SENSOR", model: "CURRENT_SENSOR.ab303433354b.glb" },
  led: { model: "led.d0a37f51f6af.glb" },
};
