"use client";

import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { certifications } from "@/content/certifications";

/**
 * Professional certification logos carousel.
 * Displays official regulatory body logos in a single-row, auto-scrolling
 * marquee to save vertical space instead of stacking into multiple rows.
 * Loops seamlessly, pauses on hover/focus, and freezes for reduced-motion users.
 */
export function CertificationLogos() {
  const reduce = useReducedMotion();
  // Duplicate the list once so the CSS marquee can loop seamlessly at -50%.
  const track = [...certifications, ...certifications];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-ink mb-2">
          Regulatory Alignment
        </h2>
        <p className="text-sm text-graphite max-w-2xl mx-auto">
          Compliance with international standards and Nigerian regulatory frameworks across all sectors.
        </p>
      </div>

      {/* Logo Carousel */}
      <div
        className="group/track relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
        role="list"
        aria-label="Regulatory certifications and standards"
      >
        <div
          className={
            reduce
              ? "flex items-center gap-14 flex-wrap justify-center"
              : "flex w-max items-center gap-14 animate-cert-marquee group-hover/track:[animation-play-state:paused] motion-reduce:animate-none"
          }
        >
          {(reduce ? certifications : track).map((cert, i) => (
            <div
              key={`${cert.abbr}-${i}`}
              role="listitem"
              className="group flex flex-col items-center gap-2.5 shrink-0"
              title={cert.full}
            >
              <div className="relative h-14 w-24 flex items-center justify-center">
                <Image
                  src={cert.logo}
                  alt={`${cert.abbr} certification logo`}
                  width={96}
                  height={56}
                  className="max-h-14 w-auto object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100"
                  priority={false}
                />
              </div>
              <div className="text-[11px] font-semibold text-graphite group-hover:text-signal transition-colors">
                {cert.abbr}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Compliance Note */}
      <p className="text-xs text-graphite text-center mt-6">
        Red Planet Global maintains alignment with these frameworks and holds relevant certifications across operational sectors.
      </p>
    </div>
  );
}
