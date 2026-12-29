"use client";

import { useEffect } from "react";
import { startLanding } from "./motion";

/** Runs the scroll scenes of the home page. Renders nothing. */
export default function LandingMotion() {
  useEffect(() => {
    const root = document.getElementById("landing");
    return root ? startLanding(root) : undefined;
  }, []);
  return null;
}
