"use client";

/**
 * Single registration point for GSAP plugins. Import gsap and useGSAP from
 * here (never directly) so plugins are registered exactly once.
 */
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
