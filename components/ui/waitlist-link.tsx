"use client";

import Link from "next/link";
import { track } from "@/lib/analytics/track";
import { buttonStyles } from "./button";

export function WaitlistLink({
  location,
  variant = "primary",
  className = "",
  onNavigate,
  children = "Join the Waitlist",
}: {
  location: string;
  variant?: keyof typeof buttonStyles;
  className?: string;
  onNavigate?: () => void;
  children?: React.ReactNode;
}) {
  return (
    <Link
      href={`/waitlist?from=${location}`}
      className={`${buttonStyles[variant]} ${className}`}
      onClick={() => {
        track({ name: "Waitlist CTA", props: { location } });
        onNavigate?.();
      }}
    >
      {children}
    </Link>
  );
}
