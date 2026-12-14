"use client";

import Image from "next/image";
import { CheckCircle, HeartHandshake, MapPin } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export function WhyChooseUsSection() {
  const points = [
    {
      title: "Patient, Stress-Free Instruction",
      description:
        "Learning to drive can trigger anxiety. Our instructors maintain a calm, encouraging demeanour with zero shouting, allowing you to build muscle memory at your natural pace.",
    },
    {
      title: "1-on-1 Dedicated Behind-the-Wheel Time",
      description:
        "You do not share the driver's seat with three other learners. Your scheduled hour is 100% focused on your practice and immediate feedback.",
    },
    {
      title: "Dual-Control Safety Fleet",
      description:
        "All instruction vehicles are fitted with approved dual safety pedals (instructor clutch and brake) so mistakes can be safely intercepted on public streets.",
    },
    {
      title: "Real Bangalore Road Navigation",
      description:
        "We move beyond empty grounds into realistic traffic scenarios—junctions, roundabouts, and narrow residential lanes.",
    },
    {
      title: "Flexible Batch Schedules",
      description:
        "Morning batches start early from 6:00 AM before city rush hour; evening slots run up to 7:30 PM for office-goers and students.",
    },
    {
      title: "Two Convenient Bengaluru Branches",
      description:
        "Train at your nearest centre — Austin Town (Neelasandra) for central Bengaluru, and Koramangala for East Bengaluru. Both branches offer the same patient, 1-on-1 instruction with dual-control vehicles.",
    },
  ];

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-white border-b border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-5 relative order-2 lg:order-1" delay={0.05}>
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)]">
              <Image
                src="/Training.png"
                alt="Driving instructor providing patient one-on-one guidance to student"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>

            <div className="mt-4 bg-[var(--signal-soft)] p-4 rounded-xl border border-[var(--signal)]/30 text-[var(--ink)]">
              <div className="flex items-center gap-2 font-bold text-sm">
                <HeartHandshake className="h-4 w-4" />
                <span>Beginner Friendly</span>
              </div>
              <p className="text-xs mt-1.5 text-[var(--ink-soft)] leading-relaxed">
                Designed specifically for nervous and first-time drivers.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <Reveal>
              <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[var(--signal-deep)] mb-3">
                Why Choose Sridhar Motor Driving School
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--ink)] tracking-tight leading-tight text-balance">
                We teach safe driving habits — not just how to steer.
              </h2>
              <p className="mt-4 text-base text-[var(--muted)] leading-relaxed">
                Driving is a lifelong practical skill. Our training emphasizes
                situational awareness, smooth clutch engagement, gentle braking,
                and understanding traffic flow.
              </p>
            </Reveal>

            <Stagger className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4" delay={0.08}>
              {points.map((pt, i) => (
                <StaggerItem key={i}>
                  <div className="flex items-start gap-3 p-3.5 rounded-xl hover:bg-[var(--background)] transition-colors h-full">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--signal-soft)] text-[var(--ink)] mt-0.5">
                      <CheckCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-[var(--ink)]">{pt.title}</h3>
                      <p className="text-xs text-[var(--muted)] leading-relaxed mt-1">
                        {pt.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal className="mt-8 pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-4" delay={0.1}>
              <a
                href="#enquiry"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[var(--signal)] hover:bg-[var(--signal-deep)] text-[var(--ink)] font-bold text-sm transition-colors"
              >
                Book Your Admission Enquiry
              </a>
              <span className="text-xs text-[var(--muted)] flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-[var(--signal-deep)]" />
                Austin Town & Koramangala, Bengaluru
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
