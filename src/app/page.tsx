import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Phone,
  MessageCircle,
  CheckCircle2,
  Sun,
  Briefcase,
  Building2,
  HeadphonesIcon,
} from "lucide-react";
import {
  BUSINESS_INFO,
  FINANCIAL_SERVICES,
  HOME_FAQS,
  buildWhatsAppUrl,
} from "@/data/business";
import { ServiceIcon } from "@/components/ServiceIcon";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: {
    absolute:
      "SMA Business Hub – Financial Services & Solar Solutions in Karimnagar",
  },
  description:
    "Explore loan and insurance enquiries and rooftop solar power solutions with SMA Business Hub in Karimnagar, Telangana. Contact Srinu for guidance.",
  alternates: {
    canonical: "/",
  },
};

const HIGHLIGHTS = [
  {
    title: "Personal & Business Loans",
    description:
      "Structured guidance for personal requirements, working capital, and MSME growth enquiries.",
    icon: Briefcase,
  },
  {
    title: "Property & Vehicle Finance",
    description:
      "Support for housing, mortgage, open plot, car, machinery, and vehicle insurance enquiries.",
    icon: Building2,
  },
  {
    title: "Rooftop Solar",
    description:
      "Residential and commercial rooftop solar product, installation, and subsidy guidance.",
    icon: Sun,
  },
  {
    title: "Dedicated Assistance",
    description:
      "Direct consultation with Srinu to review requirements, documentation, and next steps.",
    icon: HeadphonesIcon,
  },
];

const HOW_WE_HELP = [
  {
    step: "01",
    title: "Consultation",
    description:
      "Understand your personal, business, or energy goals through a straightforward initial conversation.",
  },
  {
    step: "02",
    title: "Explore Options",
    description:
      "Discuss documentation, site or financial suitability, scheme requirements, and provider terms.",
  },
  {
    step: "03",
    title: "Next Steps",
    description:
      "Review the participating provider’s terms or tailored solar proposal before making your decision.",
  },
];

export default function HomePage() {
  const coreFinanceCategories = FINANCIAL_SERVICES.slice(0, 8);
  const whatsappHref = buildWhatsAppUrl(
    "Hello Srinu / SMA Business Hub, I would like to discuss a financial or solar enquiry."
  );

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#F4F7FA] py-8 sm:py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#102D52]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#102D52] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#C71F29]" />
              Karimnagar, Telangana &middot; Pan-India Finance Enquiries
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-[#102D52] sm:text-5xl lg:leading-[1.12]">
              Finance Your Ambitions.{" "}
              <span className="text-[#C71F29]">Power Your Future.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore the right funding for your personal and business goals, and
              make the switch to smarter solar energy with SMA Business Hub.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/financial-services"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#102D52] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0b203b]"
              >
                <span>Explore Financial Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/power-solutions"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#137B58] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0f6447]"
              >
                <span>Discover Solar Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-[#102D52] hover:text-[#C71F29]"
              >
                <Phone className="h-4 w-4 text-[#C71F29]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span className="text-slate-300">|</span>
              <span>Proprietor: {BUSINESS_INFO.proprietor}</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg sm:rounded-3xl">
              <Image
                src="/images/hero-home-solar.jpg"
                alt="Illustrative modern Indian home equipped with rooftop solar panels under clear daylight"
                width={1200}
                height={750}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[16/10] w-full object-cover sm:aspect-auto sm:h-auto"
              />
              <div className="border-t border-slate-100 bg-white px-4 py-2.5 text-[11px] text-slate-500 sm:px-5 sm:py-3 sm:text-xs">
                Illustrative imagery: Modern residential rooftop solar and
                advisory services for Indian households and businesses.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Service Highlights */}
      <section className="border-y border-slate-200/80 bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/90 bg-[#F4F7FA]/60 p-4 transition-shadow hover:shadow-sm sm:p-6"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#102D52] text-white sm:h-11 sm:w-11">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-3 font-display text-sm font-bold text-[#102D52] sm:mt-4 sm:text-lg">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Two Business Divisions */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-[#102D52] sm:text-4xl">
              Two Dedicated Divisions Under One Roof
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Whether you are planning your next financial milestone or switching
              to rooftop solar, get clear guidance from a single trusted hub.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* Financial Services Division */}
            <div className="flex flex-col justify-between rounded-3xl border-t-4 border-t-[#C71F29] bg-[#102D52] p-8 text-white shadow-md sm:p-10">
              <div>
                <span className="inline-block rounded-full bg-[#C71F29] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Financial Division
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  {BUSINESS_INFO.divisions.financial.name}
                </h3>
                <p className="mt-2 text-sm font-semibold text-red-200">
                  &ldquo;{BUSINESS_INFO.divisions.financial.tagline}&rdquo;
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {BUSINESS_INFO.divisions.financial.summary}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#C71F29]"
                      aria-hidden="true"
                    />
                    <span>Personal, Business, Housing &amp; Mortgage Loans</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#C71F29]"
                      aria-hidden="true"
                    />
                    <span>MSME, Machinery, Project Funding &amp; MUDRA/PMEGP</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#C71F29]"
                      aria-hidden="true"
                    />
                    <span>Car, Used Car &amp; Vehicle Insurance Enquiries</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/financial-services"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C71F29] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a91922]"
                >
                  <span>Visit Financial Services</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Power Solutions Division */}
            <div className="flex flex-col justify-between rounded-3xl border-t-4 border-t-[#137B58] bg-[#F4F7FA] p-8 text-[#102D52] shadow-md sm:p-10">
              <div>
                <span className="inline-block rounded-full bg-[#137B58] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  Solar Division
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold sm:text-3xl">
                  {BUSINESS_INFO.divisions.solar.name}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#137B58]">
                  &ldquo;{BUSINESS_INFO.divisions.solar.tagline}&rdquo;
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {BUSINESS_INFO.divisions.solar.summary}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#137B58]"
                      aria-hidden="true"
                    />
                    <span>Residential &amp; Commercial Rooftop Solar Enquiries</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#137B58]"
                      aria-hidden="true"
                    />
                    <span>PM Surya Ghar Subsidy Guidance (Eligible Homes)</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#137B58]"
                      aria-hidden="true"
                    />
                    <span>Solar Payment Options &amp; Site Assessment Support</span>
                  </li>
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  href="/power-solutions"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#137B58] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f6447]"
                >
                  <span>Visit Power Solutions</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Finance Services */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#C71F29]">
                SMA Financial Services
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#102D52]">
                Core Finance &amp; Insurance Categories
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Explore loan and insurance enquiry categories across India. All
                rates, eligibility, and approvals are determined by participating
                providers.
              </p>
            </div>
            <Link
              href="/financial-services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#102D52] hover:text-[#C71F29]"
            >
              <span>View all 11 categories &amp; EMI Estimator</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {coreFinanceCategories.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-shadow hover:shadow-md sm:p-6"
              >
                <div className="flex items-start gap-3.5 sm:block">
                  <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4F7FA] text-[#C71F29] sm:h-11 sm:w-11">
                    <ServiceIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#102D52] sm:mt-4 sm:text-lg">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:mt-2 sm:text-sm">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#102D52] hover:text-[#C71F29] sm:mt-5 sm:text-sm"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Solar Spotlight */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-md">
              <Image
                src="/images/solar-residential-consultation.jpg"
                alt="Illustrative rooftop solar consultation with an engineer reviewing system layout with an Indian homeowner"
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#137B58]/10 px-3.5 py-1 text-xs font-semibold text-[#137B58]">
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              <span>SMA Power Solutions Spotlight</span>
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-[#102D52] sm:text-4xl">
              Smarter Rooftop Solar for Homes &amp; Businesses
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Generate clean daytime electricity, explore flexible solar payment
              enquiries, and understand your potential eligibility under{" "}
              <strong className="text-[#102D52]">
                PM Surya Ghar: Muft Bijli Yojana
              </strong>{" "}
              (provisional central assistance of ₹30,000 for 1 kW, ₹60,000 for
              2 kW, and up to ₹78,000 for 3 kW+ eligible residential systems).
            </p>
            <p className="mt-3 text-sm text-slate-500">
              Suitable capacity and savings depend on roof area, shading,
              electricity consumption, installation, and applicable tariff or
              net-metering rules.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/power-solutions"
                className="inline-flex items-center gap-2 rounded-xl bg-[#137B58] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f6447]"
              >
                <span>Learn More About Solar</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact?service=Residential+Rooftop+Solar"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#102D52] transition-colors hover:bg-[#F4F7FA]"
              >
                <span>Request Site Enquiry</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. How We Help */}
      <section className="bg-[#102D52] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              How We Help
            </h2>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              A transparent, three-step guidance process designed around clarity
              before commitment.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
            {HOW_WE_HELP.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-2xl border border-white/15 bg-white/5 p-5 md:block md:p-7"
              >
                <span className="font-display text-2xl font-extrabold text-[#C71F29] sm:text-3xl">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-white md:mt-3 md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300 md:mt-2">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQs & Final CTA */}
      <section className="bg-[#F4F7FA] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold text-[#102D52]">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Clear answers on loan enquiries, rooftop solar, subsidies, and
              how to reach us.
            </p>
          </div>

          <div className="mt-10">
            <FaqAccordion items={HOME_FAQS} />
          </div>

          {/* Final Call to Action */}
          <div className="mt-14 rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-slate-200 sm:p-10">
            <h2 className="font-display text-2xl font-extrabold text-[#102D52] sm:text-3xl">
              Let’s discuss your next big step
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
              Speak directly with {BUSINESS_INFO.proprietor} at SMA Business Hub
              for financial or rooftop solar guidance.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#102D52] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b203b]"
              >
                <Phone className="h-4 w-4 text-[#C71F29]" aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#137B58] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0f6447]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C71F29] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#a91922]"
              >
                <span>Get a Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
