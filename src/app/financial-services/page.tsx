import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Info, Phone } from "lucide-react";
import {
  BUSINESS_INFO,
  FINANCIAL_SERVICES,
  FINANCE_FAQS,
} from "@/data/business";
import { ServiceIcon } from "@/components/ServiceIcon";
import { EmiEstimator } from "@/components/EmiEstimator";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: {
    absolute:
      "Personal, Business, Home & MSME Loan Enquiries – SMA Financial Services",
  },
  description:
    "Explore loan enquiries for personal, business, home, mortgage, vehicle, machinery and MSME funding with SMA.",
  alternates: {
    canonical: "/financial-services",
  },
};

export default function FinancialServicesPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Financial and Insurance Enquiry Guidance",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_INFO.divisions.financial.name,
      telephone: BUSINESS_INFO.phoneDisplay,
      email: BUSINESS_INFO.email,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FINANCE_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="bg-[#102D52] py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#C71F29] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              {BUSINESS_INFO.divisions.financial.name}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.12]">
              Financial Solutions for Your Next Milestone
            </h1>
            <p className="mt-3 text-sm font-semibold text-red-200">
              {BUSINESS_INFO.divisions.financial.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              SMA Financial Services provides dedicated financial enquiry and
              guidance support for individuals, businesses, and property owners
              across India — helping you understand documentation, suitability,
              and next steps before applying with participating providers.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#emi-estimator"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C71F29] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a91922]"
              >
                <span>Try EMI Estimator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5 shadow-lg">
              <Image
                src="/images/financial-consultation.jpg"
                alt="Illustrative business and personal finance consultation in an Indian office"
                width={1200}
                height={800}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 11 Financial Categories */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold text-[#102D52]">
              Loan &amp; Insurance Enquiry Categories
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Select a category below to start a tailored consultation enquiry.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FINANCIAL_SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#102D52]/5 text-[#C71F29]">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#102D52]">
                      {service.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">
                    {service.detailDescription}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    {service.enquiryHighlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#137B58]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#102D52] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C71F29]"
                >
                  <span>Enquire for {service.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive EMI Estimator */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <EmiEstimator />
        </div>
      </section>

      {/* Compliance & FAQs */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-5 text-sm leading-relaxed text-slate-700">
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#102D52]">
                  Important Financial Disclosures
                </p>
                <p className="mt-1">
                  SMA Business Hub is a financial enquiry and guidance service.
                  Interest rates, eligibility criteria, repayment tenures,
                  sanctions, disbursal timelines, and insurance terms are
                  determined solely by the respective banks, NBFCs, or insurers.
                  We do not promise guaranteed approvals, fixed low rates, or
                  instant disbursal.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="font-display text-2xl font-extrabold text-[#102D52] sm:text-3xl">
              Financial Enquiry FAQs
            </h2>
            <div className="mt-6">
              <FaqAccordion items={FINANCE_FAQS} />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-6 shadow-xs ring-1 ring-slate-200">
            <div>
              <h3 className="font-display text-lg font-bold text-[#102D52]">
                Exploring rooftop solar or solar financing too?
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Visit SMA Power Solutions to learn about residential solar and
                PM Surya Ghar guidance.
              </p>
            </div>
            <Link
              href="/power-solutions"
              className="inline-flex items-center gap-2 rounded-xl bg-[#137B58] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f6447]"
            >
              <span>Explore Power Solutions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
