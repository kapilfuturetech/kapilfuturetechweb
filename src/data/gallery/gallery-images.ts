const expoPhotoPath = "/images/gallery/expo";

export const galleryImages = [
  {
    title: "KFT expo team",
    description: "A group portrait in front of the KFT avionics display.",
    image: `${expoPhotoPath}/kft-expo-team.webp`,
    category: "Team",
  },
  {
    title: "Kapil Future Tech expo booth",
    description: "The KFT exhibition stand and its UAV avionics displays.",
    image: `${expoPhotoPath}/kft-expo-booth.webp`,
    category: "Booth",
  },
  {
    title: "Visitors at the KFT stand",
    description: "Expo attendees gather around the KFT display.",
    image: `${expoPhotoPath}/visitors-at-kft-stand.webp`,
    category: "Booth",
  },
  {
    title: "Expo interview",
    description: "A KFT team member speaks on camera from the exhibition stand.",
    image: `${expoPhotoPath}/on-camera-expo-interview.webp`,
    category: "Booth",
  },
  {
    title: "KFT team at the exhibition stand",
    description: "The team pictured beneath the Kapil Future Tech booth sign.",
    image: `${expoPhotoPath}/kft-team-at-exhibition-stand.webp`,
    category: "Team",
  },
] as const;
