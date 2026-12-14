"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/lib/site-config";
import { ShieldCheck, UserCheck, Compass, FileCheck2, ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function TrustSection() {
  const iconMap = {
    UserCheck,
    ShieldCheck,
    Compass,
    FileCheck2,
  };

  return (
    <section id="about" className="py-20 sm:py-28 bg-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-[var(--signal)]/10 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <Reveal className="max-w-3xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[var(--signal-deep)] mb-3">
            About Sridhar Motor Driving School
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--ink)] tracking-tight text-balance">
            Safe, calm, patient instruction for Bengaluru roads.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[var(--muted)] leading-relaxed max-w-2xl">
            Dense traffic and steep streets can feel intimidating. We help learners
            build instinctive vehicle control and road awareness in a supportive
            environment — at Austin Town and Koramangala.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)]">
              <Image
                src="/DualControl.png"
                alt="Instructor explaining vehicle steering and dashboard controls"
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover w-full h-auto"
              />
            </div>
            <p className="mt-4 text-sm text-[var(--muted)]">
              <strong className="text-[var(--ink)] font-semibold">Training bases: </strong>
              Austin Town, Neelasandra, Richmond Town, Victoria Layout, Koramangala,
              HSR, BTM, Indiranagar, and Sarjapur Road.
            </p>
          </Reveal>

          <Stagger className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5" delay={0.1}>
            {SITE_CONFIG.trustPillars.map((pillar, idx) => {
              const IconComponent =
                iconMap[pillar.icon as keyof typeof iconMap] || ShieldCheck;

              return (
                <StaggerItem key={idx}>
                  <div className="h-full p-6 rounded-2xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--signal)]/60 transition-colors duration-300">
                    <div className="h-11 w-11 rounded-xl bg-[var(--signal-soft)] flex items-center justify-center text-[var(--ink)] mb-4">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--ink)] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[var(--muted)] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>

        <Reveal className="mt-12 pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
          <span className="text-sm text-[var(--muted)]">
            Ready to find the right training course for your experience level?
          </span>
          <a
            href="#courses"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--ink)] hover:text-[var(--signal-deep)] group"
          >
            <span>Explore our courses</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
