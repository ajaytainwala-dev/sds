"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/site-config";
import { getGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { withBasePath } from "@/lib/assets";
import {
  Menu,
  X,
  Phone,
  MessageSquare,
  Car,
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

/* ------------------------------------------------------------------ */
/* Desktop link                                                       */
/* ------------------------------------------------------------------ */
function DesktopLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  return (
    <Link
      href={item.href}
      className={cn(
        "px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
        isActive
          ? "text-[#18181B] bg-[#FEF9C3] shadow-xs"
          : "text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F4F6]"
      )}
    >
      {item.label}
    </Link>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop dropdown item                                              */
/* ------------------------------------------------------------------ */
function DesktopDropdownItem({ item }: { item: NavItem }) {
  return (
    <a
      href={item.href}
      className="flex items-center justify-between px-4 py-2.5 text-sm text-[#52525B] hover:bg-[#FEF9C3] hover:text-[#18181B] transition-colors"
    >
      <span>{item.label}</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Desktop dropdown (hover-triggered)                                 */
/* ------------------------------------------------------------------ */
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
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-[#52525B] hover:text-[#18181B] hover:bg-[#F3F4F6] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {item.label}
        <ChevronDown className="h-3.5 w-3.5 text-[#71717A] shrink-0 transition-transform duration-200" />
      </Link>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 z-50 mt-1.5 w-[220px] rounded-xl border border-[#E4E4E7] bg-white shadow-xl py-2"
          >
            {item.items?.map((sub) => (
              <DesktopDropdownItem key={sub.href} item={sub} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Call button                                                        */
/* ------------------------------------------------------------------ */
function CallButton({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  return (
    <a
      href={`tel:${SITE_CONFIG.contact.phoneClean}`}
      className={cn(
        "inline-flex items-center gap-2 rounded-xl text-sm transition-all duration-200 shadow-2xs",
        variant === "desktop"
          ? "px-3.5 py-2 font-semibold text-[#18181B] bg-white border border-[#E4E4E7] hover:border-[#D4D4D8] hover:bg-[#F4F4F5]"
          : "w-full py-3 px-4 font-bold text-[#18181B] bg-[#FAFAF7] border border-[#E4E4E7] hover:bg-[#F4F4F5]"
      )}
    >
      <Phone className="h-4 w-4 text-[#CA8A04]" />
      <span className="xl:hidden">Call</span>
      <span className="hidden xl:inline">{SITE_CONFIG.contact.phone}</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* WhatsApp button                                                    */
/* ------------------------------------------------------------------ */
function WhatsAppButton({ variant = "desktop" }: { variant?: "desktop" | "mobile" }) {
  return (
    <a
      href={getGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center gap-2 rounded-xl text-sm transition-all duration-200 transform active:scale-95 shadow-xs",
        variant === "desktop"
          ? "px-4 py-2 font-bold text-[#18181B] bg-[#FACC15] hover:bg-[#EAB308] hover:shadow-sm"
          : "w-full py-3 px-4 justify-center font-bold text-white bg-[#25D366] hover:bg-[#20bd5a]"
      )}
    >
      <MessageSquare className="h-4 w-4 fill-current" />
      <span className="xl:hidden">WhatsApp</span>
      <span className="hidden xl:inline">WhatsApp</span>
    </a>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile accordion item                                              */
/* ------------------------------------------------------------------ */
function MobileAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: NavItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const hasChildren = Boolean(item.items?.length);

  return (
    <div key={item.href}>
      <button
        onClick={onToggle}
        disabled={!hasChildren}
        className={cn(
          "flex w-full items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold transition-colors",
          "text-[#3F3F46] hover:text-[#18181B] hover:bg-[#FEF9C3] active:bg-[#FEF08A]"
        )}
      >
        <span>{item.label}</span>
        {hasChildren && (
          <ChevronDown
            className={cn("h-4 w-4 text-[#71717A] shrink-0 transition-transform duration-200", isOpen && "rotate-180")}
          />
        )}
      </button>

      {hasChildren && isOpen && (
        <motion.div
          layout
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="ml-2 space-y-0.5 border-l-2 border-[#FACC15] pl-3"
        >
          {item.items?.map((sub) => (
            <a
              key={sub.href}
              href={sub.href}
              className="flex items-center justify-between px-1 py-2 text-sm text-[#52525B] hover:text-[#18181B] hover:bg-[#FEF9C3] rounded-lg transition-colors"
            >
              {sub.label}
            </a>
          ))}
        </motion.div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Mobile drawer                                                      */
/* ------------------------------------------------------------------ */
function MobileDrawer({
  closeMenu,
  openDropdowns,
  toggleDropdown,
}: {
  isOpen: boolean;
  closeMenu: () => void;
  openDropdowns: string[];
  toggleDropdown: (id: string) => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-[60] bg-[#18181B]/60 backdrop-blur-sm flex items-start justify-end"
      onClick={closeMenu}
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="fixed right-0 top-0 z-[61] h-full w-[85vw] max-w-xs bg-white shadow-2xl flex flex-col overflow-y-auto"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7]">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-[#FACC15] flex items-center justify-center text-[#18181B] font-bold">
              <Car className="h-4.5 w-4.5 stroke-[2.2]" />
            </div>
            <span className="font-extrabold text-sm text-[#18181B] tracking-tight">{SITE_CONFIG.name}</span>
          </div>
          <button
            onClick={closeMenu}
            aria-label="Close menu"
            className="h-9 w-9 flex items-center justify-center rounded-lg text-[#71717A] hover:bg-[#F4F4F5] hover:text-[#18181B] active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-4 flex flex-col space-y-1">
          {NAV_LINKS.map((item) =>
            item.items ? (
              <MobileAccordionItem
                key={item.href}
                item={item}
                isOpen={openDropdowns.includes(item.href)}
                onToggle={() => toggleDropdown(item.href)}
              />
            ) : (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-[#3F3F46] hover:text-[#18181B] hover:bg-[#FEF9C3] active:bg-[#FEF08A] transition-colors"
              >
                <span>{item.label}</span>
                <ChevronRight className="h-4 w-4 text-[#A1A1AA]" />
              </a>
            )
          )}
        </nav>

        <div className="mt-auto pt-5 border-t border-[#E4E4E7] space-y-2">
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-[#25D366] hover:bg-[#20bd5a] transition-all shadow-xs"
          >
            <MessageSquare className="h-4 w-4 fill-current" />
            Chat on WhatsApp
          </a>

          <CallButton variant="mobile" />

          <p className="text-center text-[11px] text-[#71717A] px-4 pt-1">
            Austin Town, Neelasandra, Bengaluru 560047
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Navbar                                                             */
/* ------------------------------------------------------------------ */
export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [activeSection, setActiveSection] = useState("#hero");
  const [openMobileDropdowns, setOpenMobileDropdowns] = useState<string[]>([]);

  /* Scroll spy — highlight the section currently in view */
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
    const handleScroll = () => setIsScrolled(window.scrollY > 15);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock body scroll when mobile drawer is open */
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";
    } else {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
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
          ? "bg-white/95 backdrop-blur-md shadow-sm border-[#E4E4E7]"
          : "bg-[#FAFAF7]/95 backdrop-blur border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-2">
          {/* Brand / Wordmark */}
          <Link
            href="#hero"
            className="flex items-center gap-2 sm:gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] rounded-xl p-1 min-w-0"
          >
            <img
              src={withBasePath("/Logo.webp")}
              alt="Sridhar Motor Driving School logo"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-[#FACC15] object-contain shadow-xs group-hover:scale-105 transition-transform shrink-0"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-extrabold text-sm sm:text-lg text-[#18181B] tracking-tight leading-tight truncate group-hover:text-[#854D0E] transition-colors">
                {SITE_CONFIG.name}
              </span>
              <span className="text-[10px] sm:text-xs font-medium text-[#71717A] flex items-center gap-1 leading-none mt-0.5">
                <MapPin className="h-2.5 w-2.5 text-[#CA8A04] shrink-0" />
                Austin Town, Bengaluru
              </span>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden lg:flex items-center gap-0.5 text-sm font-medium text-[#52525B]"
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

          {/* Desktop quick actions */}
          <div className="hidden sm:flex items-center gap-3">
            <CallButton variant="desktop" />
            <WhatsAppButton variant="desktop" />
          </div>

          {/* Mobile actions (WhatsApp + hamburger) */}
          <div className="flex lg:hidden items-center gap-1.5 sm:gap-2">
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp enquiry"
              className="h-10 w-10 flex items-center justify-center rounded-xl bg-[#25D366] text-white hover:bg-[#20bd5a] active:scale-95 transition-all shadow-2xs"
            >
              <MessageSquare className="h-4 w-4 fill-current" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(true)}
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label="Open navigation menu"
              className="h-10 w-10 flex items-center justify-center rounded-xl text-[#18181B] bg-white border border-[#E4E4E7] hover:bg-[#F4F4F5] active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {mounted && mobileMenuOpen && (
        <MobileDrawer
          isOpen={mobileMenuOpen}
          closeMenu={() => setMobileMenuOpen(false)}
          openDropdowns={openMobileDropdowns}
          toggleDropdown={toggleMobileDropdown}
        />
      )}
    </header>
  );
}
