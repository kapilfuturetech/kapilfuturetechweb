import type { Metadata } from "next";

export const pageMetadata = {
  home: {
    title: "Kapil Future Tech | Technology Solutions",
    description: "Kapil Future Tech (KFT) delivers Made-in-India UAV avionics, flight controllers, navigation systems and custom Ground Control Stations for industrial, agriculture and defense drones.",
  },
  hardware: {
    title: "KFT Hardware Products | UAV Avionics & Flight Controllers",
    description: "Explore KFT hardware products, including Made-in-India UAV avionics, flight controllers, Agri-V7, FC-V7, GPS, power modules and current sensors for industrial and agricultural drones.",
  },
  software: {
    title: "KFT Software Products | GCS, Configurator & Fleet Management",
    description: "Explore KFT software solutions for UAV operations, including Ground Control Station (GCS), flight controller configurator and fleet management for efficient drone mission control.",
  },
  about: {
    title: "About KFT | Kapil Future Tech – Made-in-India UAV Technology",
    description: "Learn about KFT (Kapil Future Tech), a Made-in-India UAV technology company focused on indigenous avionics, flight controllers, navigation systems and drone solutions.",
  },
  contact: {
    title: "Contact KFT | Kapil Future Tech – UAV Technology",
    description: "Contact KFT (Kapil Future Tech) for UAV flight controllers, avionics, navigation systems, Ground Control Stations and custom drone technology solutions.",
  },
};

export const productMetadata: Partial<Record<string, Metadata>> = {
  "agri-v7-combo": {
    title: "KFT Agri-V7 Combo | Agricultural UAV Flight Controller Combo",
    description: "Discover KFT Agri-V7 Combo, a Made-in-India agricultural UAV flight controller with dual-IMU safety, Multi-GNSS and precision spraying control.",
  },
  "fc-v7-combo": {
    title: "KFT FC-V7 Combo | Industrial Flight Controller for Agricultural UAVs",
    description: "Discover KFT FC-V7, a Made-in-India industrial UAV flight controller engineered for reliable, high-performance drone operations and advanced flight control.",
  },
  "agri-v7": {
    title: "KFT Agri-V7 | Agricultural UAV Flight Controller",
    description: "Discover KFT Agri-V7, a Made-in-India agricultural UAV flight controller with spray flow and tank-level feedback and support for up to four spray pumps.",
  },
  "fc-v7": {
    title: "KFT FC-V7 | High-Performance UAV Flight Controller",
    description: "Discover KFT FC-V7, a Made-in-India UAV flight controller for multirotor, VTOL and fixed-wing aircraft with GNSS and RTK navigation and ArduPilot and PX4 support.",
  },
  "gps-rtk": {
    title: "KFT GPS | UAV GPS & Navigation System",
    description: "Explore KFT GPS, a Made-in-India UAV navigation solution designed for accurate positioning, reliable flight control and precision drone operations.",
  },
  "power-module": {
    title: "KFT Power Module | UAV Power Management & Monitoring",
    description: "Explore KFT Power Module, a Made-in-India UAV power management solution designed for reliable power monitoring and efficient drone operations.",
  },
  "current-sensor": {
    title: "KFT Current Sensor | 200A UAV Current Monitoring",
    description: "Explore KFT Current Sensor, a Made-in-India UAV current monitoring solution with solderless pass-through sensing, electrical isolation and up to 200A capacity.",
  },
};
