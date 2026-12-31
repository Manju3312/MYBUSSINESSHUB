import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, ArrowRight, UserCheck } from "lucide-react";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SMA Business Hub in Karimnagar, Telangana, led by proprietor Srinu — uniting SMA Financial Services and SMA Power Solutions.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#F4F7FA] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#102D52]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#102D52]">
            About SMA Business Hub
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102D52] sm:text-5xl">
            One Hub for Financial Guidance &amp; Solar Solutions
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Based in Karimnagar, Telangana,{" "}
            <strong className="text-[#102D52]">SMA Business Hub</strong> is led
            by <strong className="text-[#102D52]">{BUSINESS_INFO.proprietor}</strong>{" "}
            ({BUSINESS_INFO.proprietorTitle}) and brings together two focused
            service divisions:
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border-t-4 border-t-[#C71F29] bg-white p-6 shadow-xs">
              <h2 className="font-display text-xl font-bold text-[#102D52]">
                {BUSINESS_INFO.divisions.financial.name}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#C71F29]">
                {BUSINESS_INFO.divisions.financial.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {BUSINESS_INFO.divisions.financial.summary}
              </p>
              <Link
                href="/financial-services"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#102D52] hover:text-[#C71F29]"
              >
                <span>Explore Financial Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-2xl border-t-4 border-t-[#137B58] bg-white p-6 shadow-xs">
              <h2 className="font-display text-xl font-bold text-[#102D52]">
                {BUSINESS_INFO.divisions.solar.name}
              </h2>
              <p className="mt-1 text-xs font-semibold text-[#137B58]">
                {BUSINESS_INFO.divisions.solar.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {BUSINESS_INFO.divisions.solar.summary}
              </p>
              <Link
                href="/power-solutions"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#137B58] hover:underline"
              >
                <span>Explore Power Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Proprietor & Office Details */}
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#102D52] text-white">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-[#102D52]">
                  Leadership &amp; Office Location
                </h2>
                <p className="text-sm text-slate-600">
                  Direct, accountable guidance from Karimnagar, Telangana
                </p>
              </div>
            </div>

            <dl className="mt-6 grid gap-5 border-t border-slate-100 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Proprietor
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#102D52]">
                  {BUSINESS_INFO.proprietor}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Intended Website
                </dt>
                <dd className="mt-1 text-base font-semibold text-[#102D52]">
                  {BUSINESS_INFO.intendedDomainDisplay}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <MapPin className="h-3.5 w-3.5 text-[#C71F29]" aria-hidden="true" />
                  <span>Office Address</span>
                </dt>
                <dd className="mt-1 text-sm text-slate-700 sm:text-base">
                  {BUSINESS_INFO.address.full}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Phone className="h-3.5 w-3.5 text-[#C71F29]" aria-hidden="true" />
                  <span>Phone / WhatsApp</span>
                </dt>
                <dd className="mt-1">
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base font-semibold text-[#102D52] hover:text-[#C71F29]"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Mail className="h-3.5 w-3.5 text-[#137B58]" aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd className="mt-1">
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="break-all text-base font-semibold text-[#102D52] hover:underline"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C71F29] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a91922]"
              >
                <span>Schedule a Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
