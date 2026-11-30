"use client";

import React from "react";
import { ArrowRight, ShieldCheck, Activity, Award, PhoneCall, ChevronRight, Check } from "lucide-react";
import { COMPANY_INFO } from "@/data/catalog";

interface HeroProps {
  onOpenRFQ: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenRFQ }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-16 lg:pb-24 bg-gradient-to-b from-brand-dark-950 via-brand-dark-900 to-brand-dark-950">
      {/* Background ambient glow circles */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-brand-green/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-brand-gold/10 blur-[110px] rounded-full pointer-events-none" />

      {/* Grid line subtle pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Pill badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-brand-green/30 text-xs text-brand-green-light backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-brand-green-light animate-ping" />
              <span className="font-semibold uppercase tracking-wider">
                Industrial 5.0 Ready • Ballabgarh, Faridabad
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12]">
              One Solution for Modern Industries.{" "}
              <span className="block mt-2 bg-gradient-to-r from-brand-green-light via-emerald-400 to-brand-gold bg-clip-text text-transparent">
                You Imagine, We Deliver.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              We empower manufacturing plants with end-to-end industrial solutions: precision parts trading, machine overhaul & retrofitting, auxiliary equipment, and real-time <strong className="text-white">IIoT 5.0 smart factory telemetry</strong>.
            </p>

            {/* Key Value bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green/20 text-brand-green-light flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Parts Trading & Industrial Consumables</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green/20 text-brand-green-light flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Services & Overhaul of Heavy Machines</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green/20 text-brand-green-light flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Electronic Card & PCB Component Lab</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-brand-green/20 text-brand-green-light flex items-center justify-center flex-shrink-0">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <span>Works with IIoT 5.0 Edge Telemetry</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenRFQ}
                className="flex items-center gap-2.5 bg-brand-green hover:bg-brand-green-dark text-white px-7 py-3.5 rounded-xl font-bold text-base shadow-xl shadow-emerald-950/60 hover:shadow-emerald-900/40 transition-all border border-emerald-400/30 transform hover:-translate-y-0.5"
              >
                <span>Request Instant Quotation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#catalog"
                className="flex items-center gap-2 bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 px-6 py-3.5 rounded-xl font-semibold text-base border border-slate-700 transition-all hover:border-slate-600"
              >
                <span>Explore Catalog</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>

              <a
                href={`tel:${COMPANY_INFO.phones[0]}`}
                className="flex items-center gap-2 text-brand-gold hover:text-brand-gold-light text-sm font-semibold px-2 py-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Quick Call: {COMPANY_INFO.phones[0]}</span>
              </a>
            </div>

            {/* Trust badge */}
            <div className="pt-4 flex items-center gap-6 border-t border-slate-800/80 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-brand-green-light" />
                <span>ISO Industrial Standards</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-brand-gold" />
                <span>Approved OEM Supplier</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-cyan-400" />
                <span>24/7 Breakdown Support</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive IIoT Edge Machine Terminal Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              {/* Outer decorative glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-brand-green via-brand-gold to-emerald-600 rounded-2xl blur-lg opacity-30 animate-pulse-subtle" />

              <div className="relative bg-brand-dark-900/95 border border-slate-700/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
                {/* Header of terminal */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                        <span>ADS IIoT 5.0 Edge Gateway</span>
                      </h4>
                      <p className="text-[11px] text-slate-400 font-mono">NODE-BLB-042 // ONLINE</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-brand-green/20 text-brand-green-light font-mono text-xs font-semibold border border-brand-green/30">
                    OEE: 94.8%
                  </span>
                </div>

                {/* Machine Preview Details */}
                <div className="py-4 space-y-3 font-mono text-xs">
                  <div className="bg-slate-950/80 rounded-lg p-3 border border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase">Connected Machine</span>
                      <strong className="text-white text-sm">Servo Injection Moulding #04</strong>
                    </div>
                    <span className="text-right text-[11px] text-emerald-400 font-semibold">
                      Client: PPAP Auto
                    </span>
                  </div>

                  {/* Telemetry sensor metrics */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                      <span className="text-slate-400 text-[10px] block">BARREL TEMP</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-lg font-bold text-amber-400">208.4</span>
                        <span className="text-slate-400 text-[10px]">°C</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                        <div className="bg-amber-400 h-full w-[72%]" />
                      </div>
                    </div>

                    <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                      <span className="text-slate-400 text-[10px] block">HYDRAULIC PRESSURE</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-lg font-bold text-cyan-400">142.6</span>
                        <span className="text-slate-400 text-[10px]">Bar</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded-full mt-1.5 overflow-hidden">
                        <div className="bg-cyan-400 h-full w-[65%]" />
                      </div>
                    </div>

                    <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                      <span className="text-slate-400 text-[10px] block">VIBRATION RMS</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-lg font-bold text-emerald-400">1.84</span>
                        <span className="text-slate-400 text-[10px]">mm/s</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 mt-1 block">Normal Range</span>
                    </div>

                    <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                      <span className="text-slate-400 text-[10px] block">CYCLE TIME</span>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-lg font-bold text-white">24.2</span>
                        <span className="text-slate-400 text-[10px]">sec</span>
                      </div>
                      <span className="text-[10px] text-brand-green-light mt-1 block">+3.8% Efficiency</span>
                    </div>
                  </div>

                  {/* Real-time status stream message */}
                  <div className="p-2.5 rounded bg-brand-dark-950 border border-slate-800 flex items-center gap-2 text-[11px] text-slate-300">
                    <Activity className="w-3.5 h-3.5 text-brand-green-light animate-pulse flex-shrink-0" />
                    <span>Real-time predictive telemetry streaming active over MQTT</span>
                  </div>
                </div>

                {/* Footer stats in card */}
                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                  <span>Deployments: <strong className="text-white">20+ Hubs</strong></span>
                  <span>Connected Fleet: <strong className="text-brand-green-light">500+ Machines</strong></span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Highlight Stats Strip */}
        <div className="mt-14 pt-8 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/60 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-brand-green-light font-mono">
              500+
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
              Machines Connected
            </div>
            <div className="text-[11px] text-slate-500">Live IIoT 5.0 Monitoring</div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/60 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-brand-gold font-mono">
              20+
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
              Plant Deployments
            </div>
            <div className="text-[11px] text-slate-500">Across NCR, Haryana & North India</div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/60 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">
              10+
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
              Industrial Divisions
            </div>
            <div className="text-[11px] text-slate-500">Pneumatics to PU Lines</div>
          </div>

          <div className="bg-slate-900/40 p-4 rounded-xl border border-slate-800/60 backdrop-blur-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono">
              100%
            </div>
            <div className="text-xs sm:text-sm font-medium text-slate-300 mt-1">
              Commitment to Quality
            </div>
            <div className="text-[11px] text-brand-gold">You Imagine We Deliver</div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
