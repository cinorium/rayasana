"use client";

import { useEffect } from "react";

/**
 * Broadcasts responsive container height via postMessage to parent host websites
 * without requiring cross-origin DOM access.
 */
export function EmbedResizeBridge() {
  useEffect(() => {
    if (typeof window === "undefined" || window.parent === window) return;

    const sendHeight = () => {
      const height = document.documentElement.scrollHeight;
      window.parent.postMessage({ type: "rayasana:resize", height }, "*");
    };

    sendHeight();
    const observer = new ResizeObserver(sendHeight);
    observer.observe(document.body);
    return () => observer.disconnect();
  }, []);

  return null;
}
