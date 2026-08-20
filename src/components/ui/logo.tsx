"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  href?: string;
  variant?: "light" | "dark";
  className?: string;
  imageClassName?: string;
  size?: "sm" | "md" | "lg";
  withWordmark?: boolean;
  onClick?: () => void;
}

/**
 * Brand logo. Renders the uploaded Neutral State logo when available and
 * gracefully falls back to a typographic wordmark.
 */
export function Logo({
  href,
  variant = "light",
  className,
  imageClassName,
  size = "md",
  withWordmark = true,
  onClick,
}: LogoProps) {
  const [broken, setBroken] = useState(false);
  const src = variant === "dark" ? "/logo/logo-black.png" : "/logo/logo-white.png";

  const heights = { sm: "h-5", md: "h-7", lg: "h-10" } as const;

  const mark = broken ? (
    <span
      className={cn(
        "grid place-items-center rounded-sm bg-accent font-display font-bold text-white",
        size === "sm" && "h-5 w-5 text-[0.6rem]",
        size === "md" && "h-7 w-7 text-sm",
        size === "lg" && "h-10 w-10 text-lg"
      )}
    >
      NS
    </span>
  ) : (
    <span className={cn("relative block", heights, "aspect-[4/1] w-auto", imageClassName)}>
      <Image
        src={src}
        alt="Neutral State"
        fill
        sizes="160px"
        priority
        className="object-contain object-left"
        onError={() => setBroken(true)}
      />
    </span>
  );

  const wordmark = (
    <span
      className={cn(
        "font-display font-semibold uppercase tracking-[0.28em]",
        variant === "dark" ? "text-black" : "text-white",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        size === "lg" && "text-lg"
      )}
    >
      Neutral&nbsp;State
    </span>
  );

  const inner = (
    <span className={cn("flex items-center gap-3", className)}>
      {mark}
      {withWordmark && wordmark}
    </span>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-label="Neutral State — home"
        className="inline-flex shrink-0"
        onClick={onClick}
      >
        {inner}
      </Link>
    );
  }

  return <span onClick={onClick}>{inner}</span>;
}