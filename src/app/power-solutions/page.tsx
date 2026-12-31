import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Sun,
  Home,
  Building,
  Wrench,
  CreditCard,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Phone,
} from "lucide-react";
import {
  BUSINESS_INFO,
  SOLAR_BRAND_OPTIONS,
  SOLAR_FAQS,
} from "@/data/business";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: {
    absolute: "Rooftop Solar in Karimnagar – SMA Power Solutions",
  },
  description:
    "Explore rooftop solar products, installation enquiries, solar EMI options and PM Surya Ghar subsidy guidance in Karimnagar.",
  alternates: {
    canonical: "/power-solutions",
  },
};

export default function PowerSolutionsPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Rooftop Solar Product & Installation Enquiry Guidance",
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS_INFO.divisions.solar.name,
      telephone: BUSINESS_INFO.phoneDisplay,
      email: BUSINESS_INFO.email,
    },
    areaServed: {
      "@type": "City",
      name: "Karimnagar",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SOLAR_FAQS.map((faq) => ({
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
      <section className="bg-gradient-to-br from-[#102D52] via-[#102D52] to-[#0f4d3b] py-14 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#137B58] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{BUSINESS_INFO.divisions.solar.name}</span>
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:leading-[1.12]">
              A Brighter Tomorrow Starts with Solar Power
            </h1>
            <p className="mt-3 text-sm font-semibold text-emerald-300">
              {BUSINESS_INFO.divisions.solar.tagline}
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              Explore rooftop solar product options, installation support,
              payment and EMI enquiries, and PM Surya Ghar residential subsidy
              guidance in Karimnagar and surrounding regions.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Suitable system capacity and potential electricity savings depend
              on roof area, shading, electricity consumption, installation
              design, and applicable tariff or net-metering rules.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact?service=Residential+Rooftop+Solar"
                className="inline-flex items-center gap-2 rounded-xl bg-[#137B58] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0f6447]"
              >
                <span>Request Solar Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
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
                src="/images/solar-residential-consultation.jpg"
                alt="Illustrative residential rooftop solar consultation in India"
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

      {/* Residential & Commercial Solar */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Residential */}
            <div
              id="residential-solar"
              className="rounded-3xl border border-slate-200 bg-[#F4F7FA] p-8 sm:p-10"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#137B58] text-white">
                <Home className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-[#102D52]">
                Residential Rooftop Solar
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Tailored enquiries for independent homes and villas — covering
                system sizing, roof shadow assessment, and customer-specific
                proposals aligned with your monthly electricity usage.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#137B58]"
                    aria-hidden="true"
                  />
                  <span>Roof area and shading feasibility check</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#137B58]"
                    aria-hidden="true"
                  />
                  <span>On-grid &amp; net-metering guidance per DISCOM rules</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#137B58]"
                    aria-hidden="true"
                  />
                  <span>PM Surya Ghar eligibility orientation</span>
                </li>
              </ul>
              <Link
                href="/contact?service=Residential+Rooftop+Solar"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#137B58] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0f6447]"
              >
                <span>Enquire for Home Solar</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Commercial & Industrial */}
            <div
              id="commercial-solar"
              className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10"
            >
              <div>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#102D52] text-white">
                  <Building className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-bold text-[#102D52]">
                  Commercial &amp; Industrial Solar
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Enquiries for shops, offices, commercial facilities, and
                  industrial units. Project feasibility, capacity scope, and
                  applicable tariff rules are evaluated per site.
                </p>
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
                  <Image
                    src="/images/solar-commercial.jpg"
                    alt="Illustrative commercial rooftop solar panel installation on a business facility"
                    width={1000}
                    height={560}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="h-48 w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-6">
                <Link
                  href="/contact?service=Commercial+%26+Industrial+Solar"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#102D52] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0b203b]"
                >
                  <span>Enquire for Commercial Solar</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PM Surya Ghar Subsidy Spotlight */}
      <section
        id="subsidy-spotlight"
        className="bg-[#F4F7FA] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#137B58]/25 bg-white p-8 shadow-sm sm:p-10 lg:p-12">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-[#137B58]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#137B58]">
                  Government Subsidy Spotlight
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold text-[#102D52]">
                  PM Surya Ghar: Muft Bijli Yojana
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Eligible residential households installing grid-connected
                  rooftop solar may apply for central financial assistance
                  through the national portal. Published central assistance rates
                  are outlined below as provisional guidance:
                </p>
              </div>
              <a
                href="https://pmsuryaghar.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#137B58] bg-[#137B58]/5 px-4 py-2.5 text-sm font-semibold text-[#137B58] hover:bg-[#137B58] hover:text-white"
              >
                <span>Official Portal: pmsuryaghar.gov.in</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 grid gap-3.5 sm:grid-cols-3 sm:gap-5">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F4F7FA] p-4 sm:block sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    1 kW Eligible System
                  </p>
                  <p className="mt-1 text-xs text-slate-600 sm:hidden">
                    Provisional central assistance
                  </p>
                </div>
                <div className="text-right sm:text-left">
                  <p className="font-display text-2xl font-extrabold text-[#137B58] sm:mt-2 sm:text-3xl">
                    ₹30,000
                  </p>
                  <p className="mt-1 hidden text-xs text-slate-600 sm:block">
                    Provisional central assistance rate
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F4F7FA] p-4 sm:block sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    2 kW Eligible System
                  </p>
                  <p className="mt-1 text-xs text-slate-600 sm:hidden">
                    Provisional central assistance
                  </p>
                </div>
                <div className="text-right sm:text-left">
                  <p className="font-display text-2xl font-extrabold text-[#137B58] sm:mt-2 sm:text-3xl">
                    ₹60,000
                  </p>
                  <p className="mt-1 hidden text-xs text-slate-600 sm:block">
                    Provisional central assistance rate
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F4F7FA] p-4 sm:block sm:p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    3 kW or Above
                  </p>
                  <p className="mt-1 text-xs text-slate-600 sm:hidden">
                    Capped residential assistance
                  </p>
                </div>
                <div className="text-right sm:text-left">
                  <p className="font-display text-2xl font-extrabold text-[#137B58] sm:mt-2 sm:text-3xl">
                    Up to ₹78,000
                  </p>
                  <p className="mt-1 hidden text-xs text-slate-600 sm:block">
                    Capped central assistance for residential systems
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                aria-hidden="true"
              />
              <p>
                <strong>Important Scheme Notice:</strong> Rates above are
                provisional and subject to rechecking against current official
                guidelines at{" "}
                <a
                  href="https://pmsuryaghar.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#102D52] underline"
                >
                  pmsuryaghar.gov.in
                </a>
                . Approved eligibility, capacity limits, vendor registration,
                and scheme conditions apply. Subsidies are not guaranteed and
                residential subsidy rates do not apply to commercial or
                industrial installations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Options, Solar Finance & Installation Support */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Solar Product Options */}
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#102D52] sm:text-3xl">
              Solar Product Options
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-600 sm:text-base">
              The following brands are listed on SMA’s service portfolio.
              Specific model availability, dealership terms, and manufacturer
              warranties are confirmed at the time of proposal.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
              {SOLAR_BRAND_OPTIONS.map((brand, idx) => (
                <div
                  key={brand.name}
                  className={`rounded-2xl border border-slate-200 bg-[#F4F7FA] p-4 sm:p-5 ${
                    idx === SOLAR_BRAND_OPTIONS.length - 1
                      ? "col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  <p className="font-display text-sm font-bold text-[#102D52] sm:text-base">
                    {brand.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:mt-1.5">
                    {brand.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Finance + Installation Support */}
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#102D52]/10 text-[#102D52]">
                <CreditCard className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#102D52]">
                Solar Finance &amp; EMI Enquiries
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Discuss payment schedules and solar financing enquiries. Loan
                options, interest rates, and repayment terms depend strictly on
                participating financing providers and applicant eligibility.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold">
                <Link
                  href="/financial-services#emi-estimator"
                  className="inline-flex items-center gap-1.5 text-[#102D52] hover:text-[#C71F29]"
                >
                  <span>Use EMI Estimator</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/contact?service=Solar+Finance+%26+EMI"
                  className="inline-flex items-center gap-1.5 text-[#137B58] hover:underline"
                >
                  <span>Enquire About Solar EMI</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#137B58]/10 text-[#137B58]">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#102D52]">
                Installation &amp; Support
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Enquiries cover site assessment, system design, component
                selection, installation coordination, maintenance guidance, and
                applicable manufacturer warranty terms. Specific component
                warranty durations and terms are provided in writing with your
                quotation.
              </p>
              <Link
                href="/contact?service=Residential+Rooftop+Solar"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#137B58] hover:underline"
              >
                <span>Schedule Site Assessment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Solar FAQs */}
          <div className="mx-auto mt-16 max-w-4xl">
            <h2 className="font-display text-2xl font-extrabold text-[#102D52] sm:text-3xl">
              Solar Power FAQs
            </h2>
            <div className="mt-6">
              <FaqAccordion items={SOLAR_FAQS} accentColor="green" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
