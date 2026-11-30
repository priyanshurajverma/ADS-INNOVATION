"use client";

import React from "react";
import { 
  Cpu, 
  Wrench, 
  ShoppingCart, 
  Activity, 
  Settings, 
  Layers, 
  ArrowRight, 
  Check 
} from "lucide-react";

interface ServicesOverviewProps {
  onOpenRFQ: () => void;
  onSelectCategory?: (categoryName: string) => void;
}

export const ServicesOverview: React.FC<ServicesOverviewProps> = ({ onOpenRFQ }) => {
  const pillars = [
    {
      icon: ShoppingCart,
      title: "Trading Parts & Consumables",
      tagline: "One-Stop Industrial Sourcing",
      badge: "Fast Dispatch",
      description: "Direct sourcing and trading of certified industrial components: pneumatics, high-pressure hydraulics, cables, carbide cutting tools, abrasives, and certified PPE safety items.",
      highlights: [
        "ISO & CE certified genuine components",
        "Vast inventory in Ballabgarh ready for dispatch",
        "Competitive bulk rates for Tier-1 & Tier-2 factories"
      ],
      accent: "from-brand-green to-emerald-600",
      cta: "Browse Parts Catalog",
      href: "#catalog"
    },
    {
      icon: Wrench,
      title: "Services & Overhaul of Machines",
      tagline: "Precision Maintenance & Retrofitment",
      badge: "Expert Engineers",
      description: "Full lifecycle support for production machinery: servo pump energy-saving retrofits for injection moulding, electronic card/PCB component lab repairs, SPM overhauls, and conveyor systems.",
      highlights: [
        "40-60% energy saving servo pump retrofits",
        "In-house component-level PCB diagnostic lab",
        "Emergency breakdown field engineers 24/7"
      ],
      accent: "from-brand-gold to-amber-600",
      cta: "Explore Overhaul Services",
      href: "#catalog"
    },
    {
      icon: Cpu,
      title: "IoT Operations & Software Building",
      tagline: "Custom Enterprise Industrial Platforms",
      badge: "Industry 5.0",
      description: "Custom software engineering for modern factories: machine edge connectivity, custom shopfloor dashboards, automated quality inspection software, and ERP/MES data bridges.",
      highlights: [
        "Tailored web & mobile factory monitoring apps",
        "Legacy machine integration via Modbus / OPC-UA",
        "Custom Python / Next.js enterprise architecture"
      ],
      accent: "from-cyan-500 to-blue-600",
      cta: "View Software Solutions",
      href: "#iiot"
    },
    {
      icon: Activity,
      title: "Works with IIoT 5.0 Edge Telemetry",
      tagline: "500+ Connected Machines Across North India",
      badge: "Live Telemetry",
      description: "Next-generation Industry 5.0 hardware edge gateways and cloud analytics delivering millisecond sensor telemetry, real-time OEE tracking, and AI predictive maintenance.",
      highlights: [
        "Vibration, temperature, and pressure sensor meshes",
        "Predictive failure alerts before breakdowns occur",
        "Proven deployments at Haier, Dixon, PPAP & Motherson"
      ],
      accent: "from-purple-500 to-indigo-600",
      cta: "Inspect Live IIoT Fleet",
      href: "#iiot"
    },
    {
      icon: Settings,
      title: "Auxiliary Equipments",
      tagline: "Heavy Process Support Systems",
      badge: "High Performance",
      description: "Supplying & integrating heavy plant auxiliary machinery: Hydraulic Power Packs, Descaling Pumps, Mould Temperature Controllers (MTC), Water/Air Chillers, Hopper Dryers, and Mixers.",
      highlights: [
        "High-pressure hydraulic packs up to 350 Bar",
        "Precision MTC thermal control (±0.5°C)",
        "Turnkey installation and testing support"
      ],
      accent: "from-emerald-500 to-teal-600",
      cta: "View Auxiliary Range",
      href: "#catalog"
    },
    {
      icon: Layers,
      title: "Turnkey Seat Lines & Civil Fabrication",
      tagline: "Automotive Foam & Plant Engineering",
      badge: "Turnkey Plant",
      description: "Turnkey engineering solutions: high-pressure PU foam dispensing lines, automotive seat assembly lines, stainless steel plant piping, AHU ducting, and structural MS fabrication.",
      highlights: [
        "Automotive seat assembly line fixtures and conveyors",
        "Cleanroom AHU ducting & SS316 process piping",
        "Civil industrial flooring and epoxy coatings"
      ],
      accent: "from-amber-500 to-orange-600",
      cta: "Inquire Turnkey Project",
      href: "#contact"
    }
  ];

  return (
    <section id="solutions" className="py-20 bg-brand-dark-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-green-light font-semibold text-xs tracking-widest uppercase bg-brand-green/10 px-3 py-1 rounded-full border border-brand-green/20">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
            Complete Industrial Solutions Under One Roof
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            From precision spare parts and PCB diagnostics to turnkey automotive seat lines and IIoT 5.0 cloud telemetry, ADS INNOVATION is your trusted engineering partner.
          </p>
        </div>

        {/* 6 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative bg-brand-dark-950/80 border border-slate-800 rounded-2xl p-7 flex flex-col justify-between hover:border-brand-green/40 transition-all duration-300 hover:shadow-xl hover:shadow-brand-green/5 hover:-translate-y-1"
              >
                <div>
                  {/* Top Bar with Icon & Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pillar.accent} p-0.5 shadow-lg`}>
                      <div className="w-full h-full bg-brand-dark-950 rounded-[10px] flex items-center justify-center text-white group-hover:bg-opacity-0 transition-all">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-slate-700/80">
                      {pillar.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-bold text-white group-hover:text-brand-green-light transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-xs font-medium text-brand-gold mt-1">
                    {pillar.tagline}
                  </p>

                  {/* Description */}
                  <p className="text-slate-400 text-sm mt-3 leading-relaxed">
                    {pillar.description}
                  </p>

                  {/* Key Highlights */}
                  <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                    {pillar.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-brand-green-light flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action Link */}
                <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                  <a
                    href={pillar.href}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-brand-green-light group-hover:translate-x-1 transition-transform" />
                  </a>
                  <button
                    onClick={onOpenRFQ}
                    className="text-[11px] text-brand-gold hover:underline font-medium"
                  >
                    Quick Quote
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default ServicesOverview;
