import React from "react";
import Link from "next/link";
import { Phone, MessageCircle, CalendarCheck } from "lucide-react";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/data/business";

export function MobileActionBar() {
  const whatsappHref = buildWhatsAppUrl(
    "Hello SMA Business Hub, I would like to enquire about your services."
  );

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-2 shadow-[0_-4px_16px_rgba(16,45,82,0.08)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F4F7FA] px-3 py-2.5 text-xs font-semibold text-[#102D52] active:bg-slate-200"
        >
          <Phone className="h-4 w-4 text-[#C71F29]" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#137B58] px-3 py-2.5 text-xs font-semibold text-white active:bg-[#0f6447]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C71F29] px-3 py-2.5 text-xs font-semibold text-white active:bg-[#a91922]"
        >
          <CalendarCheck className="h-4 w-4" aria-hidden="true" />
          <span>Consult</span>
        </Link>
      </div>
    </div>
  );
}
