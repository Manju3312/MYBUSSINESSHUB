import type { Metadata } from "next";
import Link from "next/link";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy Policy & Service Disclosures",
  description:
    "Privacy policy, enquiry data handling, and financial & solar service disclosures for SMA Business Hub.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-extrabold text-[#102D52] sm:text-4xl">
          Privacy Policy &amp; Service Disclosures
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          {BUSINESS_INFO.brandName} &middot; {BUSINESS_INFO.address.full}
        </p>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-slate-700 sm:text-base">
          <div>
            <h2 className="font-display text-xl font-bold text-[#102D52]">
              1. Information Collected in This Demo
            </h2>
            <p className="mt-2">
              This website provides an enquiry and consultation interface for{" "}
              {BUSINESS_INFO.brandName}. The Contact page prepares a local
              WhatsApp message draft in your browser and only opens WhatsApp if
              you explicitly click to send it. Do not submit Aadhaar, PAN,
              bank account numbers, card details, OTPs, or confidential
              documents on this website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#102D52]">
              2. How Enquiry Details Are Used
            </h2>
            <p className="mt-2">
              Basic contact details you choose to share by phone, email (
              {BUSINESS_INFO.email}), or WhatsApp ({BUSINESS_INFO.phoneDisplay})
              are used solely to respond to your financial or rooftop solar
              enquiry and explain relevant documentation or next steps.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#102D52]">
              3. Financial &amp; Insurance Disclosures
            </h2>
            <p className="mt-2">
              SMA Financial Services facilitates loan and vehicle insurance
              enquiries. Interest rates, eligibility criteria, repayment
              schedules, approvals, and insurance policy terms are determined
              exclusively by the respective lenders or insurers. EMI
              calculations on this site are illustrative estimates only and are
              not a loan offer.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#102D52]">
              4. Rooftop Solar &amp; Subsidy Disclosures
            </h2>
            <p className="mt-2">
              SMA Power Solutions facilitates rooftop solar enquiries. System
              capacity, generation, and savings depend on roof area, shading,
              electricity consumption, installation, and applicable tariff or
              net-metering rules. PM Surya Ghar central assistance rates are
              provisional and subject to current official guidelines at{" "}
              <a
                href="https://pmsuryaghar.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#102D52] underline"
              >
                pmsuryaghar.gov.in
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#102D52]">
              5. Contact for Privacy Questions
            </h2>
            <p className="mt-2">
              For any privacy or data questions, contact{" "}
              {BUSINESS_INFO.proprietor} at{" "}
              <a
                href={BUSINESS_INFO.emailHref}
                className="font-semibold text-[#102D52] underline"
              >
                {BUSINESS_INFO.email}
              </a>{" "}
              or{" "}
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-semibold text-[#102D52] underline"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6">
          <Link
            href="/"
            className="text-sm font-semibold text-[#102D52] hover:text-[#C71F29]"
          >
            &larr; Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
