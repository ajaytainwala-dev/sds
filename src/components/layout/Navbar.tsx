"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import {
  Menu,
  X,
  Phone,
  MessageSquare,
  MapPin,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  items?: NavItem[];
};

const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  {
    label: "Courses",
    href: "#courses",
    items: [
      { label: "Complete Car Driving (4-Wheeler)", href: "#courses" },
      { label: "Two-Wheeler Licence Assistance", href: "#courses" },
      { label: "Confidence & Refresher Course", href: "#courses" },
      { label: "RTO Licence Assistance", href: "#courses" },
    ],
  },
  { label: "Fees", href: "#fees" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

function DesktopLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "px-3 py-2 rounded-lg text-sm font-semibold transition-colors duration-200",
        isActive
          ? "text-[var(--ink)] bg-[var(--signal-soft)]"
          : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)]"
      )}
    >
      {item.label}
    </Link>
  );
}

function DesktopDropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <Link
        href={item.href}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)]"
      >
        {item.label}
        <ChevronDown className="h-3.5 w-3.5 shrink-0 transition-transform duration-200" />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="absolute top-full left-0 z-50 mt-1.5 w-[240px] rounded-xl border border-[var(--border)] bg-white py-2 shadow-lg"
          >
            {item.items?.map((sub) => (
              <a
                key={sub.label}
                href={sub.href}
                className="block px-4 py-2.5 text-sm text-[var(--muted)] hover:bg-[var(--signal-soft)] hover:text-[var(--ink)] transition-colors"
              >
                {sub.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [openMobileDropdowns, setOpenMobileDropdowns] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-14% 0% -78% 0%", threshold: 0 }
    );

    document.querySelectorAll("section[id]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const toggleMobileDropdown = (href: string) => {
    setOpenMobileDropdowns((prev) =>
      prev.includes(href) ? prev.filter((id) => id !== href) : [...prev, href]
    );
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b",
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-[var(--border)]"
          : "bg-[var(--background)]/90 backdrop-blur border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-2">
          <Link
            href="#hero"
            className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--signal)] rounded-xl p-1 min-w-0"
          >
            <Image
              src="/Logo.png"
              alt="Sridhar Motor Driving School logo"
              width={56}
              height={56}
              className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-[var(--signal)] object-contain transition-transform group-hover:scale-105 shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-display font-bold text-sm sm:text-base text-[var(--ink)] tracking-tight leading-tight truncate">
                {SITE_CONFIG.shortName}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-[var(--muted)] flex items-center gap-1 leading-none mt-0.5">
                <MapPin className="h-2.5 w-2.5 text-[var(--signal-deep)] shrink-0" />
                Austin Town · Koramangala
              </span>
            </div>
          </Link>

          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-0.5"
          >
            {NAV_LINKS.map((item) =>
              item.items ? (
                <DesktopDropdown key={item.href} item={item} />
              ) : (
                <DesktopLink
                  key={item.href}
                  item={item}
                  isActive={activeSection === item.href}
                />
              )
            )}
          </nav>

          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={`tel:${SITE_CONFIG.contact.phoneClean}`}
              className="inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold text-[var(--ink)] bg-white border border-[var(--border)] hover:bg-[var(--surface-muted)] transition-colors"
            >
              <Phone className="h-4 w-4 text-[var(--signal-deep)]" />
              <span className="hidden xl:inline">{SITE_CONFIG.contact.phone}</span>
              <span className="xl:hidden">Call</span>
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold text-[var(--ink)] bg-[var(--signal)] hover:bg-[var(--signal-deep)] transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              WhatsApp
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-1.5">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp enquiry"
              className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#25D366] text-white hover:bg-[#20bd5a] active:scale-95 transition-all"
            >
              <MessageSquare className="h-4 w-4" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(true)}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              className="h-10 w-10 flex items-center justify-center rounded-xl text-[var(--ink)] bg-white border border-[var(--border)] hover:bg-[var(--surface-muted)] active:scale-95 transition-all"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-[60] bg-[var(--asphalt)]/55 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-[85vw] max-w-xs bg-white shadow-2xl flex flex-col overflow-y-auto p-4"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
                <span className="font-display font-bold text-sm text-[var(--ink)]">
                  {SITE_CONFIG.name}
                </span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="h-9 w-9 flex items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-muted)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-4 flex flex-col space-y-1">
                {NAV_LINKS.map((item) =>
                  item.items ? (
                    <div key={item.href}>
                      <button
                        onClick={() => toggleMobileDropdown(item.href)}
                        className="flex w-full items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-[var(--ink-soft)] hover:bg-[var(--signal-soft)]"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            openMobileDropdowns.includes(item.href) && "rotate-180"
                          )}
                        />
                      </button>
                      {openMobileDropdowns.includes(item.href) && (
                        <div className="ml-2 space-y-0.5 border-l-2 border-[var(--signal)] pl-3">
                          {item.items.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block px-1 py-2 text-sm text-[var(--muted)] hover:text-[var(--ink)]"
                            >
                              {sub.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-[var(--ink-soft)] hover:bg-[var(--signal-soft)]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="h-4 w-4 text-[var(--muted)]" />
                    </a>
                  )
                )}
              </nav>

              <div className="mt-auto pt-5 border-t border-[var(--border)] space-y-2">
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#25D366]"
                >
                  <MessageSquare className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneClean}`}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-[var(--ink)] bg-[var(--surface-muted)] border border-[var(--border)]"
                >
                  <Phone className="h-4 w-4 text-[var(--signal-deep)]" />
                  Call {SITE_CONFIG.contact.phone}
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
