import Image from "next/image";
import { certifications } from "@/content/certifications";

/**
 * Professional certification logos grid.
 * Displays official regulatory body logos with proper spacing, alignment, and accessibility.
 * Responsive: 6 columns on desktop, 3 on tablet, 2 on mobile.
 */
export function CertificationLogos() {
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

      {/* Logo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center">
        {certifications.map((cert) => (
          <div
            key={cert.abbr}
            className="group flex flex-col items-center gap-3 p-4 rounded-[4px] transition-all hover:bg-bone-dim"
            title={cert.full}
          >
            {/* Logo Image */}
            <div className="relative h-20 w-full flex items-center justify-center">
              <Image
                src={cert.logo}
                alt={`${cert.abbr} certification logo`}
                width={120}
                height={120}
                className="max-h-20 w-auto object-contain"
                priority={false}
              />
            </div>

            {/* Logo Label */}
            <div className="text-center">
              <div className="text-xs font-semibold text-ink group-hover:text-signal transition-colors">
                {cert.abbr}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Compliance Note */}
      <p className="text-xs text-graphite text-center mt-8">
        Red Planet Global maintains alignment with these frameworks and holds relevant certifications across operational sectors.
      </p>
    </div>
  );
}
