'use client';

import { useState } from 'react';

import EducationItem from './EducationItem';
import CertificatePreview from './CertificatePreview';

interface Certificate {
  id: number;
  year: number;
  title: string;
  institution: string;
  period: string;
  duration: string;
  image: string;
  description: string[];
}

interface EducationInteractiveProps {
  certificates: Certificate[];
}

export default function EducationInteractive({
  certificates,
}: EducationInteractiveProps) {
  const [hoveredCertificate, setHoveredCertificate] =
    useState<Certificate | null>(null);
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);

  const years = [...new Set(certificates.map((certificate) => certificate.year))];

  return (
    <>
      <div className="content-background relative">
        {years.map((year) => {
          const yearCertificates = certificates.filter(
            (certificate) => certificate.year === year,
          );

          return (
            <div key={year} className="mb-20 last:mb-0">
              <div className="mb-6 flex items-center gap-5">
                <span className="font-medium tracking-[0.2em]">
                  {year}
                </span>
                <div className="h-px flex-1 opacity-15" />
              </div>

              <div className="relative">
                {yearCertificates.map((certificate, index) => (
                  <EducationItem
                    key={certificate.id}
                    certificate={certificate}
                    index={index}
                    active={hoveredCertificate?.id === certificate.id}
                    onHover={() => setHoveredCertificate(certificate)}
                    onLeave={() => setHoveredCertificate(null)}
                    onClick={() => setSelectedCertificate(certificate)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <CertificatePreview
        certificate={selectedCertificate || hoveredCertificate}
        dialog={!!selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </>
  );
}