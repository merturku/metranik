"use client";

import { useEffect } from "react";

// Servis çalışanını yalnız üretimde kaydeder (geliştirmede önbellek kafa karıştırır).
export function SwKayit() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
