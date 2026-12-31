"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import {
  SERVICE_CATEGORY_OPTIONS,
  buildWhatsAppUrl,
} from "@/data/business";

export function ContactEnquiryForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") ?? "";

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [serviceCategory, setServiceCategory] = useState<string>(
    SERVICE_CATEGORY_OPTIONS.includes(
      initialService as (typeof SERVICE_CATEGORY_OPTIONS)[number]
    )
      ? initialService
      : "General Consultation"
  );
  const [city, setCity] = useState("");
  const [requirement, setRequirement] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [draftReady, setDraftReady] = useState(false);

  useEffect(() => {
    if (
      initialService &&
      SERVICE_CATEGORY_OPTIONS.includes(
        initialService as (typeof SERVICE_CATEGORY_OPTIONS)[number]
      )
    ) {
      setServiceCategory(initialService);
    }
  }, [initialService]);

  const cleanedMobile = mobile.replace(/\D/g, "");

  const formattedMessage = [
    "Hello SMA Business Hub,",
    `Name: ${name.trim()}`,
    `Mobile: ${cleanedMobile}`,
    `Service: ${serviceCategory}`,
    `City: ${city.trim()}`,
    requirement.trim() ? `Requirement: ${requirement.trim()}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const handlePrepareDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanedMobile)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (city.trim().length < 2) {
      setError("Please enter your city or town.");
      return;
    }

    setDraftReady(true);
  };

  return (
    <form
      onSubmit={handlePrepareDraft}
      className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      noValidate
    >
      <h2 className="font-display text-2xl font-bold text-[#102D52]">
        Service Enquiry Form
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Fill in your basic details to prepare a local WhatsApp consultation
        draft. Nothing is sent until you choose to open WhatsApp.
      </p>

      {/* Sensitive document notice */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs leading-relaxed text-slate-700">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
          aria-hidden="true"
        />
        <p>
          <strong>Privacy Reminder:</strong> Do not enter Aadhaar, PAN,
          banking credentials, OTPs, or sensitive documents in this form.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-[#C71F29]"
        >
          {error}
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-semibold text-[#102D52]"
          >
            Full Name <span className="text-[#C71F29]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setDraftReady(false);
            }}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20 sm:text-sm"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="enquiry-mobile"
              className="block text-sm font-semibold text-[#102D52]"
            >
              Mobile Number (10 digits) <span className="text-[#C71F29]">*</span>
            </label>
            <input
              id="enquiry-mobile"
              type="tel"
              inputMode="numeric"
              required
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                setDraftReady(false);
              }}
              placeholder="e.g. 9876543210"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20 sm:text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="enquiry-city"
              className="block text-sm font-semibold text-[#102D52]"
            >
              City / Town <span className="text-[#C71F29]">*</span>
            </label>
            <input
              id="enquiry-city"
              type="text"
              required
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setDraftReady(false);
              }}
              placeholder="e.g. Karimnagar"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20 sm:text-sm"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="enquiry-service"
            className="block text-sm font-semibold text-[#102D52]"
          >
            Service Category <span className="text-[#C71F29]">*</span>
          </label>
          <select
            id="enquiry-service"
            value={serviceCategory}
            onChange={(e) => {
              setServiceCategory(e.target.value);
              setDraftReady(false);
            }}
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20 sm:text-sm"
          >
            {SERVICE_CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="enquiry-requirement"
            className="block text-sm font-semibold text-[#102D52]"
          >
            Optional Requirement
          </label>
          <textarea
            id="enquiry-requirement"
            rows={3}
            value={requirement}
            onChange={(e) => {
              setRequirement(e.target.value);
              setDraftReady(false);
            }}
            placeholder="Briefly share your loan requirement or rooftop solar inquiry (no sensitive IDs)."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#F4F7FA] px-4 py-3 text-base text-[#111827] focus:border-[#102D52] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102D52]/20 sm:text-sm"
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-6 w-full rounded-xl bg-[#102D52] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b203b]"
      >
        Preview Consultation Draft
      </button>

      {draftReady && (
        <div className="mt-6 rounded-2xl border border-[#137B58]/30 bg-[#137B58]/5 p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-[#137B58]">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            <span>Local WhatsApp Draft Ready</span>
          </div>
          <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-3.5 font-sans text-xs leading-relaxed text-slate-700">
            {formattedMessage}
          </pre>
          <a
            href={buildWhatsAppUrl(formattedMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#137B58] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0f6447]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Send via WhatsApp</span>
          </a>
        </div>
      )}
    </form>
  );
}
