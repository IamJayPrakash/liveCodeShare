'use client';

import { JsonLdScript } from 'next-seo';

interface SeoProps {
  structuredData?: Record<string, unknown>;
}

export default function Seo({ structuredData }: SeoProps) {
  if (!structuredData) {
    return null;
  }

  return <JsonLdScript data={structuredData} scriptKey="seo-structured-data" />;
}
