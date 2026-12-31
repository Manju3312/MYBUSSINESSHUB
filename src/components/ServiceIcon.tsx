import React from "react";
import {
  User,
  Briefcase,
  Home,
  Building2,
  Car,
  MapPin,
  Cog,
  Factory,
  FolderKanban,
  Landmark,
  ShieldCheck,
} from "lucide-react";
import type { FinancialServiceItem } from "@/data/business";

interface ServiceIconProps {
  name: FinancialServiceItem["iconName"];
  className?: string;
}

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  switch (name) {
    case "User":
      return <User className={className} aria-hidden="true" />;
    case "Briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "Home":
      return <Home className={className} aria-hidden="true" />;
    case "Building2":
      return <Building2 className={className} aria-hidden="true" />;
    case "Car":
      return <Car className={className} aria-hidden="true" />;
    case "MapPin":
      return <MapPin className={className} aria-hidden="true" />;
    case "Cog":
      return <Cog className={className} aria-hidden="true" />;
    case "Factory":
      return <Factory className={className} aria-hidden="true" />;
    case "FolderKanban":
      return <FolderKanban className={className} aria-hidden="true" />;
    case "Landmark":
      return <Landmark className={className} aria-hidden="true" />;
    case "ShieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
  }
}
