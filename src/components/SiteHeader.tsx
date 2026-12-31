"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/business";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/financial-services", label: "Financial Services" },
  { href: "/power-solutions", label: "Power Solutions" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const whatsappHref = buildWhatsAppUrl(
    "Hello SMA Business Hub, I would like to request a consultation."
  );

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top utility bar */}
      <div className="bg-[#102D52] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6 lg:px-8">
          <p className="truncate text-slate-200">
            <span className="sm:hidden">Karimnagar, Telangana</span>
            <span className="hidden sm:inline">
              Karimnagar, Telangana &middot; Financial Enquiries Across India
              &amp; Rooftop Solar
            </span>
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-slate-200"
            >
              <Phone
                className="h-3.5 w-3.5 text-[#C71F29]"
                aria-hidden="true"
              />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 font-medium text-emerald-300 transition-colors hover:text-emerald-200 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-3.5 lg:px-8">
        <Link
          href="/"
          aria-label="SMA Business Hub Home"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102D52] focus-visible:ring-offset-2"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop links */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-[#F4F7FA] font-semibold text-[#102D52]"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#102D52]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#137B58]/30 bg-[#137B58]/5 px-3.5 py-2 text-sm font-semibold text-[#137B58] transition-colors hover:bg-[#137B58] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C71F29] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#a91922]"
          >
            <span>Get a Consultation</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile quick call + menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={BUSINESS_INFO.phoneHref}
            aria-label={`Call ${BUSINESS_INFO.phoneDisplay}`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-[#F4F7FA] text-[#102D52] hover:bg-slate-100"
          >
            <Phone className="h-4 w-4 text-[#C71F29]" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#102D52] hover:bg-[#F4F7FA]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-[#F4F7FA] font-semibold text-[#102D52]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-[#102D52]"
            >
              <Phone className="h-4 w-4 text-[#C71F29]" aria-hidden="true" />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#137B58] bg-[#137B58]/10 px-4 py-3 text-sm font-semibold text-[#137B58]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C71F29] px-4 py-3 text-sm font-semibold text-white sm:col-span-2"
            >
              <span>Get a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
