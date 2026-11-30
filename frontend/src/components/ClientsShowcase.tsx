"use client";

import React from "react";
import { CLIENTS } from "@/data/catalog";
import { ShieldCheck, Award, Factory, Cpu, CheckCircle } from "lucide-react";

export const ClientsShowcase: React.FC = () => {
  return (
    <section id="customers" className="py-20 bg-brand-dark-950 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-green/10 border border-brand-green/20 text-brand-green-light text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Proven Industrial Deployments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Trusted by India&apos;s Leading Manufacturing Giants
          </h2>
          <p className="text-slate-400 mt-3 text-base">
            From tier-1 automotive suppliers to multinational consumer appliance plants, our solutions power 500+ machines with 99.9% uptime.
          </p>
        </div>

        {/* Dual KPI Callout from catalog */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-14">
          <div className="bg-brand-dark-900 border border-brand-green/30 rounded-2xl p-6 text-center flex items-center justify-center gap-5 shadow-lg shadow-brand-green/5">
            <div className="w-14 h-14 rounded-2xl bg-brand-green/20 border border-brand-green/40 flex items-center justify-center text-brand-green-light">
              <Factory className="w-7 h-7" />
            </div>
            <div className="text-left">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono">500+</div>
              <div className="text-xs sm:text-sm font-semibold text-brand-green-light uppercase tracking-wider">
                Machines Connected
              </div>
            </div>
          </div>

          <div className="bg-brand-dark-900 border border-brand-gold/30 rounded-2xl p-6 text-center flex items-center justify-center gap-5 shadow-lg shadow-brand-gold/5">
            <div className="w-14 h-14 rounded-2xl bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center text-brand-gold">
              <Cpu className="w-7 h-7" />
            </div>
            <div className="text-left">
              <div className="text-3xl sm:text-4xl font-black text-white font-mono">20+</div>
              <div className="text-xs sm:text-sm font-semibold text-brand-gold uppercase tracking-wider">
                Enterprise Deployments
              </div>
            </div>
          </div>
        </div>

        {/* 12 Customer Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CLIENTS.map((client, idx) => (
            <div
              key={idx}
              className="group bg-brand-dark-900/70 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 hover:bg-brand-dark-900 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Client Logo Emulation Badge */}
                <div className="h-14 flex items-center justify-center bg-slate-950/60 rounded-xl border border-slate-800/80 mb-3 px-3">
                  <span
                    className="font-black text-lg tracking-wider text-center"
                    style={{ color: client.accent }}
                  >
                    {client.logoText}
                  </span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-white group-hover:text-brand-green-light transition-colors">
                    {client.name}
                  </h4>
                  <p className="text-[11px] text-brand-gold font-medium">
                    {client.sector}
                  </p>
                  <p className="text-[11px] text-slate-400 leading-snug mt-1">
                    {client.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center gap-1.5 text-[10px] text-slate-400">
                <CheckCircle className="w-3 h-3 text-brand-green-light" />
                <span>Active Production Partner</span>
              </div>
            </div>
          ))}
        </div>

        {/* Client Guarantee Bar */}
        <div className="mt-14 p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-wrap items-center justify-around gap-6 text-xs text-slate-300 text-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-brand-green-light" />
            <span>Strict Confidentiality & NDA Compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-brand-gold" />
            <span>100% Guaranteed OEM Quality Parts</span>
          </div>
          <div className="flex items-center gap-2">
            <Factory className="w-4 h-4 text-cyan-400" />
            <span>On-Site Field Engineers in NCR</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ClientsShowcase;
