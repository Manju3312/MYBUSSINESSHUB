import type { Metadata } from "next";
import React, { Suspense } from "react";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/business";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Srinu at SMA Business Hub in Karimnagar, Telangana by phone, WhatsApp, email, or service enquiry form.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello Srinu / SMA Business Hub, I would like to schedule a consultation."
  );

  return (
    <section className="bg-[#F4F7FA] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-block rounded-full bg-[#102D52]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#102D52]">
            Get in Touch
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#102D52] sm:text-5xl">
            Let’s Discuss Your Next Big Step
          </h1>
          <p className="mt-4 text-base text-slate-600">
            Reach out directly to {BUSINESS_INFO.proprietor} for financial
            enquiries across India or rooftop solar guidance in Karimnagar,
            Telangana.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-[#102D52] p-8 text-white shadow-sm">
              <h2 className="font-display text-xl font-bold">
                Direct Contact Information
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {BUSINESS_INFO.proprietor} &middot;{" "}
                {BUSINESS_INFO.proprietorTitle}
              </p>

              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C71F29]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-slate-300">Telephone</p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="text-base font-semibold text-white hover:underline"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-slate-300">Email</p>
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="break-all text-base font-semibold text-white hover:underline"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#C71F29]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-slate-300">Office Address</p>
                    <p className="mt-0.5 leading-relaxed text-slate-100">
                      {BUSINESS_INFO.address.full}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C71F29] px-5 py-3 text-sm font-semibold text-white hover:bg-[#a91922]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#137B58] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0f6447]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Quick WhatsApp Message</span>
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-3xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactEnquiryForm />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
