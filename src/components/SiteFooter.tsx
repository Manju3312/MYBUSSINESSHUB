import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Globe, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/business";

export function SiteFooter() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello SMA Business Hub, I would like to enquire about your services."
  );

  return (
    <footer className="border-t border-slate-800 bg-[#102D52] text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-10 pb-20 sm:px-6 sm:py-14 lg:px-8 lg:pb-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Divisions */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              Led by {BUSINESS_INFO.proprietor} ({BUSINESS_INFO.proprietorTitle}), uniting{" "}
              <strong className="text-white">SMA Financial Services</strong> and{" "}
              <strong className="text-white">SMA Power Solutions</strong> under one
              dedicated guidance hub.
            </p>
            <div className="space-y-1.5 text-xs text-slate-300">
              <p>
                <span className="font-semibold text-white">Financial Services:</span>{" "}
                {BUSINESS_INFO.divisions.financial.tagline}
              </p>
              <p>
                <span className="font-semibold text-emerald-300">Power Solutions:</span>{" "}
                {BUSINESS_INFO.divisions.solar.tagline}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/financial-services"
                  className="transition-colors hover:text-white"
                >
                  SMA Financial Services
                </Link>
              </li>
              <li>
                <Link
                  href="/power-solutions"
                  className="transition-colors hover:text-white"
                >
                  SMA Power Solutions
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact &amp; Consultation
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-white">
                  Privacy Policy &amp; Disclosures
                </Link>
              </li>
            </ul>
          </div>

          {/* Service Scope */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Our Divisions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/financial-services#personal-loans"
                  className="hover:text-white"
                >
                  Personal, Business &amp; MSME Loans
                </Link>
              </li>
              <li>
                <Link
                  href="/financial-services#housing-loans"
                  className="hover:text-white"
                >
                  Housing, Plot &amp; Mortgage Loans
                </Link>
              </li>
              <li>
                <Link
                  href="/financial-services#car-used-car-loans"
                  className="hover:text-white"
                >
                  Car, Machinery &amp; Vehicle Insurance
                </Link>
              </li>
              <li>
                <Link
                  href="/power-solutions#residential-solar"
                  className="hover:text-emerald-300"
                >
                  Residential Rooftop Solar
                </Link>
              </li>
              <li>
                <Link
                  href="/power-solutions#subsidy-spotlight"
                  className="hover:text-emerald-300"
                >
                  PM Surya Ghar Subsidy Guidance
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#C71F29]"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[#C71F29]"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-medium text-white hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="break-all hover:text-white hover:underline"
                >
                  {BUSINESS_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe
                  className="h-4 w-4 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span>{BUSINESS_INFO.intendedDomainDisplay} (Intended Domain)</span>
              </li>
            </ul>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#137B58] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f6447]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Compliance & Copyright */}
        <div className="mt-12 border-t border-slate-700/80 pt-6 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="text-slate-200">Service Information:</strong> SMA
            Business Hub facilitates financial and solar enquiries. Loan rates,
            eligibility, repayment terms, approvals, and insurance policies are
            determined by the respective participating lenders or insurers. Solar
            system suitability, savings, and PM Surya Ghar subsidies depend on
            site conditions, DISCOM rules, and prevailing government guidelines.
          </p>
          <div className="mt-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <p>
              &copy; 2026 {BUSINESS_INFO.brandName}. All
              rights reserved.
            </p>
            <p>Pre-launch demonstration build &middot; Karimnagar, Telangana</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
