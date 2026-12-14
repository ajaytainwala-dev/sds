"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { MessageSquare, Phone, MapPin } from "lucide-react";

export function FinalCtaSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-road-mesh text-white py-20 sm:py-28">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-10 h-px road-stripe opacity-40"
        initial={reduceMotion ? false : { x: "-30%" }}
        whileInView={reduceMotion ? undefined : { x: "0%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[var(--signal)] mb-4">
            Join Upcoming Batches
          </p>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight text-balance">
            Ready to start learning to drive?
          </h2>

          <p className="mt-5 text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
            Contact Sridhar Motor Driving School for batch availability,
            personalized timings, and course consultation across Austin Town and
            Koramangala.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-[var(--signal)] hover:bg-[var(--signal-deep)] text-[var(--ink)] font-bold text-base transition-transform active:scale-[0.98]"
            >
              <MessageSquare className="h-5 w-5" />
              Enquire on WhatsApp
            </a>

            <a
              href={`tel:${SITE_CONFIG.contact.phoneClean}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-base transition-colors"
            >
              <Phone className="h-5 w-5 text-[var(--signal)]" />
              Call {SITE_CONFIG.contact.phone}
            </a>
          </div>

          <p className="mt-7 text-sm text-white/60 flex items-center justify-center gap-1.5 font-medium">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--signal)]" />
            Austin Town & Koramangala — Morning & Evening Batches
          </p>
        </motion.div>
      </div>
    </section>
  );
}
