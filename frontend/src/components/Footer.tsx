"use client";

import React from "react";
import BrandLogo from "./BrandLogo";
import { Phone, Mail, MapPin, Globe, ChevronRight, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, CATEGORIES } from "@/data/catalog";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark-950 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Brand info (Col 1-4) */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo size="lg" showTagline={true} />
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm pt-2">
              <strong className="text-white">ADS INNOVATION</strong> is your trusted one-stop industrial solution partner. Delivering certified industrial spare parts, machine servicing & overhaul, electronic card repairs, custom plant software, and real-time IIoT 5.0 cloud telemetry.
            </p>
            <div className="pt-2 text-xs text-brand-gold font-medium">
              &ldquo;You Imagine We Deliver&rdquo;
            </div>
            <div className="flex items-center gap-2 pt-2 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-brand-green-light animate-ping" />
              <span>Ballabgarh & Faridabad Industrial Hub</span>
            </div>
          </div>

          {/* Quick links & Divisions (Col 5-7) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Industrial Divisions & Services
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {CATEGORIES.slice(0, 8).map((cat) => (
                <a
                  key={cat.id}
                  href="#catalog"
                  className="hover:text-brand-green-light transition-colors flex items-center gap-1.5 py-0.5"
                >
                  <ChevronRight className="w-3 h-3 text-slate-600" />
                  <span className="line-clamp-1">{cat.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Details (Col 8-12) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
              Contact & Plant Works
            </h4>
            
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-green-light flex-shrink-0 mt-0.5" />
                <span>
                  Mukesh Colony, Ballabgarh, Faridabad, Haryana – 121004 (Regd.)
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-gold flex-shrink-0 mt-0.5" />
                <span>
                  13/2, Malerna Road, Ballabgarh, Faridabad (Works & Plant)
                </span>
              </div>

              <div className="flex items-center gap-2.5 pt-1">
                <Phone className="w-4 h-4 text-brand-green-light flex-shrink-0" />
                <div className="flex items-center gap-2">
                  <a href={`tel:${COMPANY_INFO.phones[0]}`} className="hover:text-white font-mono">
                    {COMPANY_INFO.phones[0]}
                  </a>
                  <span>/</span>
                  <a href={`tel:${COMPANY_INFO.phones[1]}`} className="hover:text-white font-mono">
                    {COMPANY_INFO.phones[1]}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <div className="flex items-center gap-2">
                  <a href={`mailto:${COMPANY_INFO.emails[0]}`} className="hover:text-white">
                    {COMPANY_INFO.emails[0]}
                  </a>
                  <span>|</span>
                  <a href={`mailto:${COMPANY_INFO.emails[1]}`} className="hover:text-white">
                    {COMPANY_INFO.emails[1]}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>{COMPANY_INFO.website}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ADS INNOVATION. All rights reserved. &ldquo;You Imagine We Deliver&rdquo;.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-green-light" />
              <span>ISO 9001:2015 Compliant Industrial Partner</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
