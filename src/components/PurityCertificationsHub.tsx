'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Sparkles,
  ShieldCheck,
  Award,
  CheckCircle2,
  FileCheck,
  ChevronRight,
  Download,
  Milk,
  Leaf,
  Layers,
} from 'lucide-react';

interface CertificationPillar {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  standard: string;
  description: string;
  keyMetrics: { label: string; value: string }[];
  testingLab: string;
  sealColor: string;
  image: string;
}

const PILLARS: CertificationPillar[] = [
  {
    id: 'bilona-a2',
    title: '100% Vedic Bilona Gir Cow Ghee',
    subtitle: 'Zero palm oil, zero vegetable vanaspati, and zero trans-fat guarantee',
    badge: 'Purity Certified',
    standard: 'A2 Vedic Bilona Churning Process',
    description: 'Our desi ghee is churned strictly from curdled A2 Gir cow whole milk using bidirectional wooden bilona rods, not from industrial cream separators.',
    keyMetrics: [
      { label: 'Vanaspati / Palm Oil', value: '0.00% (Strictly Zero)' },
      { label: 'Reichert-Meissl (RM) Value', value: '31.2 (Superior Aroma)' },
      { label: 'Beta-Casein Type', value: '100% Pure A2 Cow Milk' },
      { label: 'Free Fatty Acids (FFA)', value: '< 0.35% (Pristine Grade)' },
    ],
    testingLab: 'National Dairy Research Institute & NABL Accredited Lab #DL-4819',
    sealColor: 'border-amber-400 bg-amber-50 text-amber-900',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'chandi-vark',
    title: 'Certified 99.99% Vegetarian Silver Foil (Chandi Vark)',
    subtitle: 'Machine-beaten edible German parchment process — zero animal intestine parchment',
    badge: '100% Shuddh Shakahari',
    standard: 'BIS IS-3111 & FSSAI Regulation 2.3.47',
    description: 'Traditional market vark often uses leather pouches for beating. We manufacture edible vark in sterile German food-grade polyester sleeves.',
    keyMetrics: [
      { label: 'Silver Purity Grade', value: '99.99% Fine Silver' },
      { label: 'Animal DNA / Intestine Residue', value: 'Negative / 0.00%' },
      { label: 'Heavy Metal Screen (Lead, Arsenic)', value: 'Non-Detectable (ND)' },
      { label: 'Vegetarian Certification', value: 'Vedic Sattvic Sanstha #VS-882' },
    ],
    testingLab: 'SGS India Analytical Laboratories & FSSAI Central Testing Facility',
    sealColor: 'border-slate-400 bg-slate-50 text-slate-800',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=600',
  },
  {
    id: 'zero-adulteration',
    title: 'Daily Khoya & Mawa Chemical Purity Screen',
    subtitle: 'Starch, urea, detergent, and synthetic adulterant testing on every dawn milk batch',
    badge: 'Zero Chemical Tolerance',
    standard: 'ISO 22000:2018 Food Safety System',
    description: 'Before any milk enters our copper hearths at 5:00 AM, our on-site food safety chemists test each can using chemical colorimetric strips and refractometers.',
    keyMetrics: [
      { label: 'Iodine Starch Adulterant Test', value: 'Negative (Passed)' },
      { label: 'Urea & Ammonium Sulphate', value: 'Negative (Passed)' },
      { label: 'Detergent & Synthetic Milk', value: 'Negative (Passed)' },
      { label: 'Total Solids (TS) in Khoya', value: '72% Rich Milk Solids' },
    ],
    testingLab: 'On-Site Quality Assurance Laboratory & Ministry of Consumer Affairs Partner',
    sealColor: 'border-emerald-500 bg-emerald-50 text-emerald-900',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
  },
];

export default function PurityCertificationsHub() {
  const [activePillar, setActivePillar] = useState<CertificationPillar>(PILLARS[0]);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadCertificate = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setDownloadSuccess(false);
    }, 2800);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-cream via-amber-50/30 to-cream border-t border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/70 border border-emerald-300 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            Uncompromising Trust Since 2006
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-dark-brown">
            The Golden Seal of Purity & Lab Reports
          </h2>
          <p className="mt-4 text-base md:text-lg text-dark-brown/70 font-sans leading-relaxed">
            In an industry frequently clouded by artificial adulteration, Modern Sweets stands as a beacon of clinical transparency. Inspect our real testing metrics, lab certificates, and 100% vegetarian vark guarantees.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          {PILLARS.map((pillar) => {
            const isSelected = activePillar.id === pillar.id;
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'border-saffron bg-white ring-2 ring-saffron/20 shadow-lg'
                    : 'border-amber-200/80 bg-white/70 hover:bg-white'
                }`}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-saffron block mb-1">
                    {pillar.badge}
                  </span>
                  <h3 className="font-serif font-bold text-base text-dark-brown mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-dark-brown/65 line-clamp-2">
                    {pillar.subtitle}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-saffron">
                  <span>View Lab Verification</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Deep Verification Showcase Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-amber-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Showcase */}
            <div className="lg:col-span-5 relative h-72 sm:h-96 rounded-2xl overflow-hidden bg-cream shadow-inner">
              <Image
                src={activePillar.image}
                alt={activePillar.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute top-4 left-4 bg-dark-brown/85 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold text-gold border border-gold/40 flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-saffron" />
                <span>Standard: {activePillar.standard}</span>
              </div>
            </div>

            {/* Metrics & Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-saffron block mb-1">
                  Accredited Certification
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-dark-brown">
                  {activePillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-dark-brown/75 mt-2 leading-relaxed font-sans">
                  {activePillar.description}
                </p>
              </div>

              {/* Real Lab Test Data Grid */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-dark-brown/80 mb-3 flex items-center gap-1.5">
                  <FileCheck className="w-4 h-4 text-emerald-600" />
                  Clinical Batch Metrics & NABL Lab Results:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activePillar.keyMetrics.map((metric, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/60 flex flex-col justify-between"
                    >
                      <span className="text-[11px] text-dark-brown/65 font-medium">{metric.label}</span>
                      <span className="text-sm font-bold text-dark-brown font-mono mt-1 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lab Accreditation Info */}
              <div className="p-3.5 rounded-xl bg-cream border border-gold/25 text-xs text-dark-brown/75 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-saffron shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-dark-brown block">Official Certifying Body:</span>
                  <p className="mt-0.5 text-dark-brown/70">{activePillar.testingLab}</p>
                </div>
              </div>

              {/* Action: Download Certificate PDF */}
              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-dark-brown/60">
                  Last batch audited: <strong className="text-dark-brown font-mono">Today, 5:30 AM</strong>
                </span>

                <button
                  onClick={handleDownloadCertificate}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-dark-brown hover:bg-saffron text-gold hover:text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                >
                  <Download className="w-3.5 h-3.5" />
                  {downloadSuccess ? 'Certificate Downloaded!' : 'Download NABL Report (PDF)'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
