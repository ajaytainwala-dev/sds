import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { MapPin, Phone, MessageSquare, Mail, Clock, ArrowUpRight } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--asphalt)] text-white/65 pt-16 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-[var(--signal)] flex items-center justify-center text-[var(--ink)] font-display font-bold text-sm">
                {SITE_CONFIG.shortName}
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-white/70">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-2 text-xs text-[var(--signal)] font-medium pt-1">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>Austin Town & Koramangala, Bengaluru</span>
            </div>
          </div>

          <div>
            <h3 className="text-white text-sm font-display font-bold tracking-wider uppercase mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["#hero", "Home"],
                ["#about", "About Our School"],
                ["#courses", "Courses & Training"],
                ["#fees", "Course Fees & Inclusions"],
                ["#why-us", "Why Learn With Us"],
                ["#gallery", "Training Gallery"],
                ["#faqs", "Frequently Asked Questions"],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="hover:text-[var(--signal)] transition-colors">
                    {label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/privacy" className="hover:text-[var(--signal)] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-display font-bold tracking-wider uppercase mb-4">
              Our Courses
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SITE_CONFIG.courses.map((course) => (
                <li key={course.id}>
                  <a
                    href="#courses"
                    className="hover:text-[var(--signal)] transition-colors flex items-center justify-between group"
                  >
                    <span>{course.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3.5 text-sm">
            <h3 className="text-white text-sm font-display font-bold tracking-wider uppercase mb-4">
              Contact & Hours
            </h3>

            <p className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-[var(--signal)] shrink-0 mt-0.5" />
              <a
                href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                className="hover:text-white transition-colors"
              >
                {SITE_CONFIG.contact.phone}
              </a>
            </p>

            <p className="flex items-start gap-2.5">
              <MessageSquare className="h-4 w-4 text-[var(--signal)] shrink-0 mt-0.5" />
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors text-[var(--signal)] font-semibold"
              >
                Chat on WhatsApp
              </a>
            </p>

            <p className="flex items-start gap-2.5">
              <Mail className="h-4 w-4 text-[var(--signal)] shrink-0 mt-0.5" />
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="hover:text-white transition-colors"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </p>

            <div className="flex items-start gap-2.5 pt-2 border-t border-white/10">
              <Clock className="h-4 w-4 text-[var(--signal)] shrink-0 mt-0.5" />
              <div className="text-xs text-white/70 space-y-1">
                <div>Mon – Sat: 6:00 AM – 7:30 PM</div>
                <div>Sunday: 7:00 AM – 1:00 PM</div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white/80 transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <span>Motor Driving Instruction & RTO Guidance</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
