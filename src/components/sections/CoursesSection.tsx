"use client";

import { SITE_CONFIG, CoursePackage } from "@/lib/site-config";
import { getCourseWhatsAppUrl } from "@/lib/whatsapp";
import { MessageSquare, Check, Clock, Car, Calendar, ArrowRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

interface CoursesSectionProps {
  onSelectCourse?: (courseTitle: string) => void;
}

export function CoursesSection({ onSelectCourse }: CoursesSectionProps) {
  const handleSelectCourse = (course: CoursePackage) => {
    if (onSelectCourse) {
      onSelectCourse(course.title);
    }
    const enquiryElem = document.getElementById("enquiry");
    if (enquiryElem) {
      enquiryElem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="courses" className="py-20 sm:py-28 bg-section-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[var(--signal-deep)] mb-3">
            Comprehensive Curriculum
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[var(--ink)] tracking-tight">
            Courses & Driving Programs
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[var(--muted)]">
            Structured practical instruction focused on real traffic safety, clutch
            balance, and RTO test readiness.
          </p>
        </Reveal>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-7" delay={0.08}>
          {SITE_CONFIG.courses.map((course) => (
            <StaggerItem key={course.id}>
              <article
                className={`relative flex h-full flex-col justify-between rounded-2xl bg-white border p-5 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                  course.popular
                    ? "border-[var(--signal-deep)] shadow-md ring-1 ring-[var(--signal)]/35"
                    : "border-[var(--border)] hover:border-[var(--signal)]/50 hover:shadow-md"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] bg-[var(--signal-soft)] px-3 py-1 rounded-md">
                      {course.category === "car"
                        ? "4-Wheeler Car"
                        : course.category === "bike"
                          ? "2-Wheeler"
                          : course.category === "refresher"
                            ? "Confidence Refresher"
                            : "Licence Advisory"}
                    </span>
                    {course.badge && (
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-md ${
                          course.popular
                            ? "bg-[var(--asphalt)] text-[var(--signal)]"
                            : "bg-[var(--surface-muted)] text-[var(--muted)]"
                        }`}
                      >
                        {course.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)] tracking-tight mb-2.5">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                    {course.shortDescription}
                  </p>

                  <div className="grid grid-cols-2 gap-3 p-3.5 sm:p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] mb-6 text-xs text-[var(--ink-soft)]">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[var(--signal-deep)] shrink-0" />
                      <div>
                        <div className="font-medium text-[var(--muted)]">Duration</div>
                        <div className="font-bold text-[var(--ink)]">{course.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[var(--signal-deep)] shrink-0" />
                      <div>
                        <div className="font-medium text-[var(--muted)]">Sessions</div>
                        <div className="font-bold text-[var(--ink)]">{course.sessions}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 col-span-2 pt-2 border-t border-[var(--border)]/70">
                      <Car className="h-4 w-4 text-[var(--signal-deep)] shrink-0" />
                      <div>
                        <div className="font-medium text-[var(--muted)]">Training Vehicle</div>
                        <div className="font-bold text-[var(--ink)]">{course.vehicle}</div>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <div className="text-xs font-bold uppercase tracking-wider text-[var(--muted)] mb-3">
                      Course Inclusions
                    </div>
                    <ul className="space-y-2.5 text-sm text-[var(--ink-soft)]">
                      {course.inclusions.map((inclusion, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--signal-soft)] text-[var(--ink)] mt-0.5">
                            <Check className="h-3 w-3 stroke-[3]" />
                          </span>
                          <span className="leading-snug">{inclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-5 sm:pt-6 border-t border-[var(--border)] mt-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs text-[var(--muted)] font-medium">Batch Pricing:</span>
                    <span className="text-xs sm:text-sm font-bold text-[var(--ink)] bg-[var(--signal-soft)] px-3 py-1 rounded-md">
                      {course.priceConfirmed && course.price
                        ? `₹${course.price.toLocaleString("en-IN")}`
                        : course.priceDisplay || "Enquire for Fee Details"}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      onClick={() => handleSelectCourse(course)}
                      type="button"
                      className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl text-sm font-bold text-[var(--ink)] bg-[var(--background)] hover:bg-[var(--surface-muted)] border border-[var(--border)] transition-colors"
                    >
                      <span>Enquire Online</span>
                      <ArrowRight className="h-4 w-4 text-[var(--muted)]" />
                    </button>

                    <a
                      href={getCourseWhatsAppUrl(course.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-bold text-[var(--ink)] bg-[var(--signal)] hover:bg-[var(--signal-deep)] transition-colors"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
