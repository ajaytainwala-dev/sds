"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/site-config";

const SPLASH_KEY = "sds_splash_viewed";

function subscribe() {
  return () => {};
}

function getSplashViewed() {
  return sessionStorage.getItem(SPLASH_KEY) === "true";
}

/** Assume not viewed on the server so first-time visitors still get the splash after hydration. */
function getServerSnapshot() {
  return false;
}

export function SplashScreen() {
  const reduceMotion = useReducedMotion();
  const alreadyViewed = useSyncExternalStore(subscribe, getSplashViewed, getServerSnapshot);
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  const loading = !alreadyViewed && !dismissed;

  useEffect(() => {
    if (!loading) return;

    if (reduceMotion) {
      const t = setTimeout(() => {
        sessionStorage.setItem(SPLASH_KEY, "true");
        setDismissed(true);
      }, 400);
      return () => clearTimeout(t);
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 2;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            sessionStorage.setItem(SPLASH_KEY, "true");
            setDismissed(true);
          }, 180);
          return 100;
        }
        return next;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [loading, reduceMotion]);

  const handleSkip = () => {
    sessionStorage.setItem(SPLASH_KEY, "true");
    setDismissed(true);
  };

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="splash-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-road-mesh text-white select-none p-6"
        >
          <div className="w-full max-w-md text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mb-8 h-16 w-16 rounded-2xl bg-[var(--signal)] flex items-center justify-center shadow-lg"
            >
              <span className="font-display text-xl font-black text-[var(--ink)]">
                {SITE_CONFIG.shortName}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight"
            >
              {SITE_CONFIG.name}
            </motion.h2>
            <p className="mt-2 text-sm text-white/65">
              Austin Town & Koramangala · Bengaluru
            </p>

            <div className="mt-10 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
              <motion.div
                className="h-full rounded-full bg-[var(--signal)]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <button
              onClick={handleSkip}
              type="button"
              className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-white/70 hover:text-white transition-colors"
            >
              Enter site
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
