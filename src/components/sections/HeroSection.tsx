"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { SITE_CONFIG } from "@/lib/site-config";
import { MessageSquare, ArrowDown } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative isolate min-h-[min(92vh,920px)] overflow-hidden bg-road-mesh text-white"
    >
      {/* Full-bleed hero visual */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="absolute inset-0"
          initial={reduceMotion ? false : { scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.4, ease }}
        >
          <Image
            src="/Car_Sideview.png"
            alt="Training car used for practical driving lessons in Bengaluru"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[68%_center] sm:object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220]/92 via-[#0B1220]/72 to-[#0B1220]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1220]/85 via-transparent to-[#0B1220]/45" />
      </div>

      {/* Animated road stripe accent */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-1.5 road-stripe opacity-90"
        initial={reduceMotion ? false : { x: "-20%" }}
        animate={reduceMotion ? undefined : { x: ["-20%", "0%"] }}
        transition={{ duration: 1.1, ease }}
      />

      <div className="relative mx-auto flex min-h-[min(92vh,920px)] max-w-7xl flex-col justify-end px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8 lg:pb-24">
        <div className="max-w-3xl">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease }}
            className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-[var(--signal)] sm:text-base"
          >
            {SITE_CONFIG.name}
          </motion.p>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white text-balance sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Learn to Drive.
            <span className="mt-2 block text-[var(--signal)]">
              Build Confidence for Every Journey.
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease }}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
          >
            Patient 1-on-1 instruction across Austin Town and Koramangala —
            dual-control cars, real Bengaluru traffic practice, and clear RTO
            guidance.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--signal)] px-6 py-3.5 text-sm font-bold text-[var(--ink)] transition-transform duration-200 hover:bg-[var(--signal-deep)] active:scale-[0.98] sm:text-base"
            >
              <MessageSquare className="h-5 w-5" />
              Enquire on WhatsApp
            </a>

            <a
              href="#courses"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white/10 sm:text-base"
            >
              Explore Courses
              <ArrowDown className="h-4 w-4 opacity-80" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
