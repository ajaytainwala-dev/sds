import { SITE_CONFIG } from "@/lib/site-config";
import { getCourseWhatsAppUrl } from "@/lib/whatsapp";
import { CheckCircle2, MessageSquare, ShieldAlert } from "lucide-react";

export function AdditionalServicesSection() {
  return (
    <section id="additional-services" className="py-16 sm:py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--signal-soft)] text-[var(--ink)] text-xs font-bold uppercase tracking-wider mb-3">
            Specialised Training & Support
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--ink)] tracking-tight">
            Additional Driving Services & Consultation
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-[var(--muted)]">
            Targeted practical drills and procedural guidance to support your ongoing driving needs beyond beginner training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SITE_CONFIG.additionalServices.map((service) => (
            <div
              key={service.id}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-white border border-[var(--border)] shadow-xs hover:border-[var(--signal)] hover:shadow-md transition-all"
            >
              <div>
                <h3 className="text-xl font-bold text-[var(--ink)] mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  {service.shortDescription}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-[var(--ink-soft)] mb-6">
                  {service.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[var(--signal-deep)] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[var(--surface-muted)]">
                <a
                  href={getCourseWhatsAppUrl(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--ink)] hover:text-[var(--ink)] transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-[var(--signal-deep)]" />
                  <span>{service.ctaLabel} →</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Regulatory Advisory Notice */}
        <div className="mt-10 p-4 rounded-xl bg-white border border-[var(--border)] flex items-start gap-3 text-xs text-[var(--muted)]">
          <ShieldAlert className="h-4 w-4 text-[var(--signal-deep)] shrink-0 mt-0.5" />
          <div>
            <strong className="text-[var(--ink)]">Official Disclaimer:</strong> Sridhar Motor Driving School provides training, test orientation, and procedural consultation. Driving tests, licence approvals, and physical smart-card licence issuance are conducted solely by the Karnataka Motor Vehicles Department (RTO) in accordance with the Motor Vehicles Act.
          </div>
        </div>
      </div>
    </section>
  );
}
