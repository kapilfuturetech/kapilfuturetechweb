"use client";

import { useEffect } from "react";

export default function ScrollToAboutSection() {
  useEffect(() => {
    document.getElementById("reliability")?.scrollIntoView();
  }, []);

  return null;
}
