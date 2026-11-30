"use client";

import React, { useState } from "react";
import BrandLogo from "./BrandLogo";
import { Phone, MessageSquare, Menu, X, FileText, ChevronRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/catalog";

interface NavbarProps {
  onOpenRFQ: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenRFQ }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Solutions", href: "#solutions" },
    { label: "Products Catalog", href: "#catalog" },
    { label: "IIoT 5.0 Live", href: "#iiot" },
    { label: "Customers", href: "#customers" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-brand-dark-950/90 backdrop-blur-md border-b border-slate-800">
      {/* Top micro-bar */}
      <div className="bg-brand-dark-900 border-b border-slate-800/80 px-4 py-1.5 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center text-brand-green-light font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-green-light animate-ping mr-2"></span>
              One Solution for Modern Industries
            </span>
            <span className="hidden md:inline-block text-slate-500">|</span>
            <span className="text-slate-400">
              Ballabgarh, Faridabad (Haryana) 121004
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`tel:${COMPANY_INFO.phones[0]}`}
              className="flex items-center gap-1.5 text-slate-300 hover:text-brand-green-light transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold" />
              <span>{COMPANY_INFO.phones[0]}</span>
            </a>
            <span className="text-slate-600">/</span>
            <a
              href={`tel:${COMPANY_INFO.phones[1]}`}
              className="hidden sm:flex items-center text-slate-300 hover:text-brand-green-light transition-colors"
            >
              <span>{COMPANY_INFO.phones[1]}</span>
            </a>
            <span className="text-slate-600">|</span>
            <a
              href="https://wa.me/919821039126?text=Hello%20ADS%20Innovation%20Team%2C%20I%20would%20like%20to%20inquire%20about%20your%20industrial%20products%20and%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium"
            >
              <MessageSquare className="w-3.5 h-3.5 fill-emerald-500/20" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <BrandLogo size="md" showTagline={true} />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors hover:border-b-2 hover:border-brand-green py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenRFQ}
              className="flex items-center gap-2 bg-gradient-to-r from-brand-green to-emerald-600 hover:from-brand-green-dark hover:to-emerald-700 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-lg shadow-emerald-950/50 hover:shadow-emerald-900/40 transition-all border border-emerald-500/30"
            >
              <FileText className="w-4 h-4 text-emerald-200" />
              <span>Request Quote (RFQ)</span>
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenRFQ}
              className="text-xs bg-brand-green text-white px-3 py-2 rounded-md font-medium"
            >
              RFQ
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-dark-900/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between text-base font-medium text-slate-200 hover:text-brand-green-light py-2 border-b border-slate-800/60"
            >
              <span>{link.label}</span>
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </a>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRFQ();
              }}
              className="w-full flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-dark text-white py-3 rounded-lg font-semibold text-sm shadow-md"
            >
              <FileText className="w-4 h-4" />
              <span>Request Industrial Quote (RFQ)</span>
            </button>
            <a
              href={`tel:${COMPANY_INFO.phones[0]}`}
              className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 py-3 rounded-lg font-medium text-sm border border-slate-700"
            >
              <Phone className="w-4 h-4 text-brand-gold" />
              <span>Call Us: {COMPANY_INFO.phones[0]}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
