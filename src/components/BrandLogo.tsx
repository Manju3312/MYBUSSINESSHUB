import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Official SMA Business Hub logo rendered at its natural aspect ratio (2000x750).
 * On dark backgrounds (variant="light"), it sits inside a crisp white surface
 * so the navy wordmark retains full contrast without altering the logo.
 */
export function BrandLogo({ variant = "dark", className = "" }: BrandLogoProps) {
  if (variant === "light") {
    return (
      <span
        className={`inline-flex items-center rounded-2xl bg-white px-3.5 py-2 shadow-xs ${className}`}
      >
        <Image
          src="/images/sma-logo.png"
          alt="SMA Business Hub"
          width={2000}
          height={750}
          className="h-10 w-auto object-contain sm:h-11"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center ${className}`}>
      <Image
        src="/images/sma-logo.png"
        alt="SMA Business Hub"
        width={2000}
        height={750}
        priority
        className="h-11 w-auto object-contain sm:h-12"
      />
    </span>
  );
}
