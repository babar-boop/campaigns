"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Fires Google Ads conversion and Meta Pixel Lead events once when /thank-you mounts.
 */
export default function ThankYouConversions() {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;

    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: "AW-17236431031/q1BZCODi7OYcELeh_JpA",
        });
      }
    } catch {}

    try {
      if (typeof window.fbq === "function") {
        window.fbq("track", "Lead");
      }
    } catch {}
  }, []);

  return null;
}

