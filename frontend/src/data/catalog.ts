export interface ProductItem {
  id: string;
  name: string;
  category: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  featured?: boolean;
}

export interface CatalogCategory {
  id: string;
  name: string;
  iconName: string;
  tagline: string;
  description: string;
  bannerImage: string;
  itemCount: number;
}

export interface ClientProfile {
  name: string;
  code: string;
  sector: string;
  description: string;
  logoText: string;
  accent: string;
}

export const COMPANY_INFO = {
  name: "ADS INNOVATION",
  tagline: "You Imagine We Deliver",
  phones: ["+91 9821039126", "+91 7838607624"],
  emails: ["sales@adsinnovation.in", "tech@adsinnovation.in"],
  address: "Mukesh Colony, Ballabgarh, Faridabad, Haryana - 121004",
  plantAddress: "13/2, Malerna Road, Ballabgarh, Faridabad (Haryana), India",
  website: "www.adsinnovation.in",
  stats: {
    machinesConnected: "500+",
    deployments: "20+",
    uptimeRecord: "99.9%",
    yearsExperience: "12+"
  }
};

export const CLIENTS: ClientProfile[] = [
  { name: "Haier", code: "haier", sector: "Consumer Electronics & Appliances", description: "Auxiliary chillers & automated production line support", logoText: "Haier", accent: "#005baa" },
  { name: "Dixon Technologies", code: "dixon", sector: "Electronics Manufacturing Services", description: "SMT line spares, electronic card repair & ESD consumables", logoText: "Dixon", accent: "#1e3a8a" },
  { name: "Motherson Group", code: "motherson", sector: "Automotive Components & Wiring", description: "Robotics, SPM tooling & high-precision pneumatic components", logoText: "motherson", accent: "#dc2626" },
  { name: "Escorts Kubota", code: "escorts", sector: "Agri Machinery & Heavy Engineering", description: "Hydraulic power packs, CNC spares & plant maintenance", logoText: "ESCORTS", accent: "#e11d48" },
  { name: "Titan Company", code: "titan", sector: "Precision Engineering & Lifestyle", description: "High-precision cutting tools, abrasives & cleanroom consumables", logoText: "TITAN Rudrapur", accent: "#0f172a" },
  { name: "Varroc Engineering", code: "varroc", sector: "Automotive Tier-1 Lighting & Polymer", description: "Moulding machine retro fitment & PU foam seat lines", logoText: "varroc", accent: "#0284c7" },
  { name: "PPAP Automotive", code: "ppap", sector: "Automotive Sealing Systems", description: "IIoT 5.0 Machine telemetry & moulding maintenance", logoText: "PPAP", accent: "#f97316" },
  { name: "PTI (PPAP Tokai India)", code: "pti", sector: "Rubber & Extrusion Lines", description: "Descaling pumps, temperature controllers & SS piping", logoText: "PTI Tokai", accent: "#b91c1c" },
  { name: "JBJ Technologies", code: "jbj", sector: "Precision Stamping & Tooling", description: "Auxiliary equipments, motor drives & safety gear", logoText: "JBJ Tech", accent: "#4338ca" },
  { name: "OEL (Omax Autos)", code: "oel", sector: "Automotive Structures & Fabrication", description: "Heavy MS fabrication, AHU ducting & welding wire", logoText: "OEL", accent: "#0891b2" },
  { name: "Elan Tech", code: "elantech", sector: "Industrial Automation", description: "Sensors, limit switches & PID automation controls", logoText: "ELAN TECH", accent: "#2563eb" },
  { name: "Vert Equipment", code: "vert", sector: "Industrial Process Equipment", description: "Conveyor systems, packing lines & civil plant upgrades", logoText: "VERT Equipment", accent: "#15803d" },
];

export const CATEGORIES: CatalogCategory[] = [
  {
    id: "iiot-automation",
    name: "Industrial Automation & IIoT 5.0",
    iconName: "Cpu",
    tagline: "Smart Factory Digitalization & Edge Machine Connectivity",
    description: "End-to-end automation hardware, PLC/VFD programming, electronic PCB card repair, robotic SPM integration, and Industry 5.0 OEE real-time monitoring.",
    bannerImage: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    itemCount: 8
  },
  {
    id: "auxiliary-equipments",
    name: "Auxiliary Equipments",
    iconName: "Cog",
    tagline: "Essential Process Support Units for Moulding & Plant Operations",
    description: "High-performance Hydraulic Power Packs, Descaling Pumps, Mould Temperature Controllers (MTC), Chillers, HRTCs, Hopper Dryers, and Heavy Mixtures.",
    bannerImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    itemCount: 7
  },
  {
    id: "pneumatic-hydraulics",
    name: "Pneumatics & Hydraulics",
    iconName: "Gauge",
    tagline: "Precision Fluid Power, Valves, Actuators & Air Tools",
    description: "Heavy duty connectors, PU braided hose pipes, FRL filter units, pneumatic pistons, DC/Solenoid valves, diaphragm pumps, air sanders, polishers, and hydraulic manifold plates.",
    bannerImage: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80",
    itemCount: 16
  },
  {
    id: "electricals",
    name: "Electricals & Switchgear",
    iconName: "Zap",
    tagline: "Industrial Relays, Cables, Heating Elements, Motors & PID Controls",
    description: "Industrial relays, high-temp thermocouple sensors, mica/ceramic band heaters, MCB/MCCB panels, servo/stepper motors, Omron/Autonics PID controllers, and cable trays.",
    bannerImage: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=1200&q=80",
    itemCount: 12
  },
  {
    id: "cutting-abrasives",
    name: "Cutting Tools & Abrasives",
    iconName: "Wrench",
    tagline: "CNC Carbide Tooling, Diamond Pastes & Finishing Stones",
    description: "Solid carbide end mills, reamers, face milling cutters, drill taps, cutting wheels, diamond polishing compounds, and ceramic stones for mirror finish tool room work.",
    bannerImage: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
    itemCount: 12
  },
  {
    id: "safety-items",
    name: "Industrial Safety & PPE",
    iconName: "ShieldCheck",
    tagline: "Certified Protective Wear, Fire Safety & Flameproof Fittings",
    description: "Heat-resistant leather aprons, welding helmets, safety shoes, flameproof LED high bay lights, chemical respirator masks, fire blankets, extinguishers, and full fire proximity suits.",
    bannerImage: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=1200&q=80",
    itemCount: 12
  },
  {
    id: "general-welding-consumables",
    name: "Consumables & Welding",
    iconName: "Layers",
    tagline: "Conveyor Belts, Industrial Tapes, MIG/TIG Wires & Machines",
    description: "Multi-ply food/industrial grade PVC conveyor belting, heavy floor tapes, stainless wire mesh, 7018 welding rods, MIG wire spools, inverter welding sets, and cutting torches.",
    bannerImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    itemCount: 10
  },
  {
    id: "packing-moving",
    name: "Material Handling & Packing",
    iconName: "Truck",
    tagline: "Heavy Duty Castors, Hydraulic Hand Pallets & Storage Bins",
    description: "Polyurethane trolley castors, 2.5T / 3.0T hydraulic hand pallet trucks, modular ESD/plastic storage bins, stretch film accessories, and industrial sludge packing bags.",
    bannerImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    itemCount: 5
  },
  {
    id: "office-solutions",
    name: "Office & Facility IT",
    iconName: "Monitor",
    tagline: "CCTV Surveillance, Commercial AC, Water Coolers & Workstations",
    description: "IP CCTV camera networks, plant cooling & air conditioning, stainless water coolers, desktop/server workstation spare parts (motherboards, RAM, SMPS), and stationery.",
    bannerImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    itemCount: 5
  },
  {
    id: "civil-fabrication-seats",
    name: "Civil, Fabrication & Seat Lines",
    iconName: "Hammer",
    tagline: "Cleanroom Ducting, Heavy Piping, MS Fabrication & PU Foam Lines",
    description: "Custom material handling trolleys, AHU ventilation ducting, SS plant chemical piping, architectural glass partitions, structural MS fabrication, and turnkey automotive seat assembly lines.",
    bannerImage: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1200&q=80",
    itemCount: 10
  }
];

export const PRODUCTS: ProductItem[] = [
  // 1. Industrial Automation & IIoT 5.0
  {
    id: "auto-01",
    name: "ADS IIoT 5.0 Edge Gateway & Telemetry Hub",
    category: "iiot-automation",
    subtitle: "Real-time Machine Monitoring & OEE Cloud Link",
    description: "Industrial IoT edge device supporting Modbus, OPC-UA, Profinet, and Ethernet/IP protocols with instant cloud sync for OEE, vibration, and temperature analytics.",
    specs: ["Protocol: Modbus TCP/RTU, OPC-UA, MQTT", "Channels: 16 DI / 8 DO / 8 AI", "Power: 24V DC Industrial Grade", "Edge Analytics: Predictive Maintenance AI"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "auto-02",
    name: "Industrial PLC & VFD Automation Suite",
    category: "iiot-automation",
    subtitle: "Delta, Siemens, Mitsubishi & Inovance Integration",
    description: "Complete lineup of programmable logic controllers, Variable Frequency Drives (0.75kW to 315kW), and touch HMIs engineered for plant floor reliability.",
    specs: ["VFD Ratings: 0.75kW - 315kW 3-Phase", "Response Time: < 2ms loop", "HMI Sizes: 7-inch to 15-inch Touchscreen", "Enclosure: IP54 / IP65 front panel"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "auto-03",
    name: "Electronic Card & PCB Repair Services",
    category: "iiot-automation",
    subtitle: "Component-Level Diagnostic & Overhaul Lab",
    description: "Expert bench repair for damaged servo drives, power supply cards, motherboard inverter PCBs, encoder cards, and high-density industrial control cards.",
    specs: ["Turnaround: 24 - 48 Hours Emergency", "Testing: Full Load Simulated Rig", "Components: Original OEM ICs & IGBTs", "Warranty: 6-Month Service Guarantee"],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "auto-04",
    name: "Robotics & Special Purpose Machines (SPM)",
    category: "iiot-automation",
    subtitle: "Turnkey Pick-and-Place, Welding & Assembly SPM",
    description: "Custom designed SPM machines and multi-axis articulated robotic cells tailored for automotive stamping, spot welding, and packaging applications.",
    specs: ["Robotics: KUKA, ABB, Fanuc, Universal Robots", "Cycle Times: Engineered up to 45 parts/min", "Safety: Integrated light curtains & interlocks", "PLC Control: Siemens S7-1500 / Delta"],
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "auto-05",
    name: "Moulding Machine Retro Fitment & Overhaul",
    category: "iiot-automation",
    subtitle: "Servo Energy-Saving Pump & Controller Upgrades",
    description: "Modernize legacy hydraulic injection moulding machines with energy-efficient servo pump retrofits (saving 40-60% electrical power) and new microcomputer controllers.",
    specs: ["Energy Saving: 40% - 60% Power Reduction", "Controller: Techmation / Porcheson HMI", "Hydraulics: High dynamic servo gear pumps", "Compatibility: 50T to 1500T Machines"],
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "auto-06",
    name: "Industrial Automated Conveyor Systems",
    category: "iiot-automation",
    subtitle: "Powered Roller, Modular Chain & Belt Solutions",
    description: "Engineered conveyor belt systems with VFD speed regulation, pneumatic diversion gates, and barcode tracking sensors for assembly and sorting lines.",
    specs: ["Belt Options: Anti-static PVC / Modular / Roller", "Speed: 2 to 35 m/min adjustable", "Structure: Heavy duty MS powder coated / SS304", "Drive: Nord / Bonfiglioli Geared Motors"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
  },

  // 2. Auxiliary Equipments
  {
    id: "aux-01",
    name: "Industrial Hydraulic Power Pack",
    category: "auxiliary-equipments",
    subtitle: "Custom Fabricated High-Pressure Oil Stations",
    description: "Robust hydraulic power packs equipped with high-pressure vane/gear pumps, accumulator tanks, directional control blocks, and oil level-temperature sensors.",
    specs: ["Pressure: Up to 350 Bar Continuous", "Tank Capacity: 50L to 1500L custom", "Cooling: Integrated Air/Water Heat Exchanger", "Filtration: 10 Micron Return Line Filter"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "aux-02",
    name: "Industrial Descaling Pump System",
    category: "auxiliary-equipments",
    subtitle: "High-Pressure Scale & Residue Removal Unit",
    description: "Heavy-duty electric driven descaling pumps designed to clean industrial pipelines, boiler tubes, cooling towers, and heat exchangers efficiently.",
    specs: ["Flow Rate: 40L to 200L/min", "Pump Body: SS316 Anti-Corrosive Acid Resistant", "Motor: 5HP - 25HP High Efficiency IE3", "Mounting: Skid Mounted Portable Wheel Base"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "aux-03",
    name: "MTC - Mould Temperature Controller",
    category: "auxiliary-equipments",
    subtitle: "High Precision Water & Oil Medium MTC",
    description: "Precise thermal control for injection moulds, die-casting, and extrusion dies. Maintains uniform surface temperature for flawless plastic molding.",
    specs: ["Temperature Range: Water up to 120°C / Oil up to 300°C", "Accuracy: ±0.5°C Microprocessor PID", "Pump: Stainless steel magnetic drive pump", "Safety: Low water / over-temp cutoff"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "aux-04",
    name: "Industrial Water-Cooled & Air Chillers",
    category: "auxiliary-equipments",
    subtitle: "3 TR to 50 TR Heavy Industrial Plant Cooling",
    description: "Compact and central industrial chillers featuring Copeland/Danfoss scroll compressors, shell-and-tube evaporators, and eco-friendly R407c/R410a refrigerants.",
    specs: ["Cooling Capacity: 3 TR to 50 TR", "Temp Range: 5°C to 25°C chilled water", "Compressor: Scroll / Semi-Hermetic", "Condenser: High efficiency copper-finned"],
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "aux-05",
    name: "HRTC - Hot Runner Temperature Controller",
    category: "auxiliary-equipments",
    subtitle: "Multi-Zone Modular Digital Hot Runner Control",
    description: "Advanced hot runner control cabinets with soft-start heating curve, auto-tuning PID algorithms, and instant short-circuit detection for precision multi-cavity moulds.",
    specs: ["Zones: 2, 4, 8, 12, 24 Zones Configurable", "Sensor Support: J & K Type Thermocouples", "Load Capacity: 15A per Zone", "Display: Dual digital LED status per module"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "aux-06",
    name: "Hopper Dryer & Vacuum Auto-Loader",
    category: "auxiliary-equipments",
    subtitle: "Consistent Moisture Extraction for Engineering Plastics",
    description: "Stainless steel hopper dryers designed for uniform hot-air blowdown, preventing bubbles and silver streaks in PET, PC, ABS, and Nylon molding materials.",
    specs: ["Capacity: 25 kg to 500 kg Hopper", "Air Temperature: 50°C to 180°C", "Blower: Low noise high static pressure", "Material: All stainless steel contact surfaces"],
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "aux-07",
    name: "Industrial Color & Raw Material Mixture",
    category: "auxiliary-equipments",
    subtitle: "Vertical High-Speed Granule & Masterbatch Mixer",
    description: "Vertical screw/paddle industrial mixing machines ensuring rapid, homogeneous blending of plastic resins, masterbatch pigments, and additives in minutes.",
    specs: ["Batch Volume: 50 kg to 1000 kg", "Mixing Time: 3 to 5 minutes complete cycle", "Drive: 3-Phase Geared Motor", "Chamber: High-polish Stainless Steel 304"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  },

  // 3. Pneumatic & Hydraulics
  {
    id: "pneu-01",
    name: "Pneumatic FRL Units & Filter Regulators",
    category: "pneumatic-hydraulics",
    subtitle: "Clean, Dry & Lubricated Air Supply Units",
    description: "Filter-Regulator-Lubricator (FRL) assemblies with auto-drain moisture bowls, brass filter elements (5-micron), and precision pressure gauge controls.",
    specs: ["Port Sizes: 1/8\" to 1\" BSP/NPT", "Operating Pressure: 0.5 to 10 Bar", "Bowl Guard: Heavy duty metal safety guard", "Drain: Manual / Semi-Auto / Auto-Drain"],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pneu-02",
    name: "Pneumatic Cylinders & Pistons",
    category: "pneumatic-hydraulics",
    subtitle: "ISO 15552 / Standard Tie-Rod & Compact Cylinders",
    description: "High durability pneumatic cylinders in standard tie-rod, compact CQ2 style, and guided rod configurations with magnetic piston rings for reed switches.",
    specs: ["Bore Sizes: 16mm to 200mm", "Stroke: 10mm to 1500mm custom", "Body: Anodized Aluminum Barrel", "Seals: NBR / Viton high temp options"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pneu-03",
    name: "Directional Control (D.C.) & Solenoid Valves",
    category: "pneumatic-hydraulics",
    subtitle: "3/2, 5/2 & 5/3 Way Spool Valves & Manifolds",
    description: "Fast-switching solenoid valves for pneumatic automation and heavy proportional hydraulic control valves for injection moulding and hydraulic presses.",
    specs: ["Voltages: 24V DC, 110V AC, 220V AC", "Types: Single/Double Solenoid, Spring Return", "Response Time: < 15ms", "Manifold: 2 to 10 Station Base Blocks"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pneu-04",
    name: "Industrial Air-Operated Diaphragm Pumps",
    category: "pneumatic-hydraulics",
    subtitle: "AODD Chemical, Oil & Paint Transfer Pumps",
    description: "Self-priming positive displacement diaphragm pumps running entirely on compressed air, safe for flammable chemicals, paints, oils, and viscous slurries.",
    specs: ["Inlet/Outlet: 1/2\", 1\", 1.5\", 2\"", "Body Materials: Aluminum, PP, SS316", "Diaphragms: PTFE (Teflon) / Santoprene", "Max Flow: Up to 550 L/min"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pneu-05",
    name: "Industrial Air Sanders, Polishers & Grinders",
    category: "pneumatic-hydraulics",
    subtitle: "High RPM Pneumatic Workshop Finishing Tools",
    description: "Heavy pneumatic random orbital sanders, high-speed angle grinders, and air polishers engineered for continuous industrial body shop and mold finishing.",
    specs: ["Free Speed: 10,000 - 12,000 RPM", "Air Inlet: 1/4\" NPT", "Ergonomics: Low vibration composite body", "Dust Collection: Self-vacuum / Central vac ready"],
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "pneu-06",
    name: "High-Pressure Hydraulic Fittings & Hose Pipes",
    category: "pneumatic-hydraulics",
    subtitle: "R1, R2, 4SP Multi-Spiral Wire Reinforced Lines",
    description: "Hydraulic quick release couplings (QRC), ferrule fittings, adaptors, and factory crimped hydraulic flexible hoses tested to 700 Bar burst pressure.",
    specs: ["Ratings: 1SN, 2SN, 4SP, 4SH", "Operating Temp: -40°C to +125°C", "End Connectors: BSP, JIC, Metric ORFS", "Safety Factor: 4:1 Proof Tested"],
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
  },

  // 4. Electricals & Automation Components
  {
    id: "elec-01",
    name: "Industrial Relays & Solid State Relays (SSR)",
    category: "electricals",
    subtitle: "Schneider, Omron & ADS Industrial Grade Relays",
    description: "Electromechanical 8-pin / 14-pin plug-in relays with LED indication, DIN rail bases, and high-amperage SSR relays with aluminum heat sinks.",
    specs: ["Coil: 24V DC, 110V AC, 230V AC", "Contact Rating: 5A, 10A, 16A, 40A SSR", "Mounting: 35mm Standard DIN Rail", "Indicator: Built-in Mechanical & LED flags"],
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "elec-02",
    name: "Industrial Multicore Flexible Electrical Cables",
    category: "electricals",
    subtitle: "FR / FRLS Shielded Instrumentation & Power Cables",
    description: "High-temperature copper flexible wires, shielded twisted pair RS485 communication cables, and oil-resistant drag chain continuous flex cables.",
    specs: ["Conductor: Electrolytic Grade Bright Annealed Copper", "Insulation: PVC, XLPE, Silicon Rubber", "Standards: IS 694 / IEC 60227", "Sizes: 0.5 sq mm to 120 sq mm"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "elec-03",
    name: "Industrial Band Heaters & Cartridge Heaters",
    category: "electricals",
    subtitle: "Mica & Ceramic Insulated Barrel Heaters",
    description: "Energy-efficient insulated ceramic and mica band heaters for plastic extruder barrels, nozzle heaters, and stainless steel high watt density cartridge rods.",
    specs: ["Watt Density: Up to 6.5 W/cm²", "Max Temp: 500°C Ceramic / 350°C Mica", "Terminals: High temp braided fiberglass leads", "Custom Clamp: Barrel quick-clamp design"],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "elec-04",
    name: "Thermocouples & RTD PT100 Temperature Sensors",
    category: "electricals",
    subtitle: "Mineral Insulated J, K, T Types & PT100 Probes",
    description: "Precision temperature sensing probes with stainless steel sheaths, bayonet caps, spring fittings, and head-mounted temperature transmitters.",
    specs: ["Sensor Type: J, K Type Thermocouple / PT100 RTD 3-Wire", "Sheath: SS316 Mineral Insulated", "Temp Limits: -50°C to 1200°C", "Connection: Bayonet / Threaded 1/2\" BSP"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "elec-05",
    name: "Industrial Proximity Sensors & Limit Switches",
    category: "electricals",
    subtitle: "Inductive, Capacitive, Photoelectric & Rotary Encoders",
    description: "Rugged M8, M12, M18, M30 inductive proximity switches and heavy roller-lever limit switches for mechanical position sensing in harsh oily factory environments.",
    specs: ["Sensing Distance: 2mm to 40mm inductive", "Output: NPN / PNP, NO / NC configurable", "Ingress Protection: IP67 / IP68 sealed body", "Frequency: Up to 1000 Hz high speed"],
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "elec-06",
    name: "Intelligent PID Temperature Controllers",
    category: "electricals",
    subtitle: "Dual Display Fuzzy Logic Microprocessor Regulators",
    description: "High accuracy panel-mount PID controllers with self-tuning algorithms, SSR/Relay output options, and RS-485 Modbus telemetry connection for IIoT logging.",
    specs: ["Sizes: 48x48, 72x72, 96x96 DIN standard", "Sampling Cycle: 100ms rapid response", "Output: Relay 3A / SSR 12V DC / 4-20mA", "Communication: Modbus RTU RS485 optional"],
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80"
  },

  // 5. Cutting Tools & Abrasives
  {
    id: "cut-01",
    name: "Solid Carbide End Mill Cutters",
    category: "cutting-abrasives",
    subtitle: "2/4 Flute TiAlN / AlCrN Coated CNC Tooling",
    description: "Micro-grain solid carbide flat, ball nose, and corner radius end mills engineered for high-speed machining of hardened tool steels (up to 65 HRC) and stainless.",
    specs: ["Hardness: Suitable up to 55 - 65 HRC", "Coating: TiAlN / Blue Nano / Diamond", "Flutes: 2, 3, 4 Flute High Helix", "Sizes: 1mm to 25mm diameter"],
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "cut-02",
    name: "High Precision CNC Face Mill Cutters & Inserts",
    category: "cutting-abrasives",
    subtitle: "Indexable Milling Cutters (APKT, SEKT, RPMT)",
    description: "Rigid heavy face mill bodies from 40mm to 160mm arbor size, accompanied by genuine carbide inserts for heavy roughing and mirror-smooth surface finishing.",
    specs: ["Arbor Diameter: 16mm, 22mm, 27mm, 32mm", "Geometry: 45° and 90° shoulder milling", "Inserts: APKT1604, SEET12T3, RPMT1003", "Clamping: High tensile torx screw locking"],
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cut-03",
    name: "Industrial Diamond Polishing Paste & Compound",
    category: "cutting-abrasives",
    subtitle: "Oil-Soluble Syringe Graded Precision Lapping",
    description: "High-concentration synthetic diamond micro-abrasive syringes from W0.5 (micron fine finish) to W40 (rapid stock removal) for injection mould polishing.",
    specs: ["Grading: W0.5, W1, W1.5, W2.5, W5, W10, W20, W40", "Base: Water / Oil Soluble High Lubricity", "Container: 5g / 10g Precision Dispenser Syringes", "Application: Tungsten carbide, moulds, dies, optical glass"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cut-04",
    name: "Ceramic Polishing Stones & Mounted Stones",
    category: "cutting-abrasives",
    subtitle: "EDM Scale Removal & Rib Groove Polishing Stones",
    description: "Super-fine ceramic fiber stones and mounted vitrified abrasive points designed for ultrasonic lapping machines and air profile grinders without breaking.",
    specs: ["Grain: 120# to 3000# grit", "Dimensions: 1x4x100mm, 1x6x100mm, 1x10x100mm", "Strength: Highly elastic, bend-resistant", "Shapes: Cylindrical, conical, ball mounted points"],
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80"
  },

  // 6. Safety Items & PPE
  {
    id: "safe-01",
    name: "Heavy-Duty Leather Welding Gloves & Aprons",
    category: "safety-items",
    subtitle: "Split Cowhide Heat & Spark Protection",
    description: "Premium heavy split leather welding aprons, gauntlet gloves, and arm wrist covers with Kevlar stitching for protection against metal spatter and extreme heat.",
    specs: ["Material: Grade-A Split Cowhide Leather", "Stitching: Kevlar 3-ply fire-resistant thread", "Lining: Soft insulated cotton palm", "Length: 14\" and 16\" safety gauntlet"],
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "safe-02",
    name: "Certified Safety Shoes & PVC Gumboots",
    category: "safety-items",
    subtitle: "Steel Toe Cap 200J Anti-Piercing Oil Resistant",
    description: "ISI certified safety footwear featuring 200-Joule impact steel toe caps, slip-resistant dual-density PU soles, and chemical-resistant waterproof gumboots.",
    specs: ["Protection: 200 Joules Steel Toe Cap", "Sole: Oil, Acid & Anti-Static PU", "Standards: IS 15298 / CE EN 20345", "Sizes: UK 5 to UK 12"],
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "safe-03",
    name: "Complete Proximity Fire Suit & Fire Blankets",
    category: "safety-items",
    subtitle: "Multi-Layer Aluminized Radiant Heat Protection",
    description: "Certified aluminized fire entry/proximity suits, woven fiberglass fire blankets, and complete industrial ABC/CO2 fire extinguisher stations.",
    specs: ["Temperature: Withstands up to 1000°C radiant heat", "Layers: Aluminized Glass Outer, Wool / Nomex Insulation", "Suit Set: Coat, Pant, Hood with Gold Visor, Gloves, Booties", "Blanket: High density E-glass fiber fabric"],
    image: "https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "safe-04",
    name: "Flameproof LED High Bay Plant Lights",
    category: "safety-items",
    subtitle: "Ex d IIC T6 Certified Hazardous Area Lighting",
    description: "Die-cast copper-free aluminum alloy explosion-proof LED luminaires designed for spray paint booths, chemical plants, and oil storage sheds.",
    specs: ["Wattage: 50W, 100W, 150W, 200W", "Certification: Zone 1 & 2, Gas Group IIA, IIB, IIC", "IP Rating: IP66 Weatherproof", "Lumen Output: 140 lm/Watt High Efficiency"],
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80"
  },

  // 7. Consumables & Welding
  {
    id: "cons-01",
    name: "Industrial PVC Conveyor Belting & Tape",
    category: "general-welding-consumables",
    subtitle: "Oil-Resistant, Food-Grade & Anti-Static Belts",
    description: "High tensile PVC/PU conveyor belts with diamond, rough top, or smooth surface, customized with endless vulcanized or mechanical clipper joints.",
    specs: ["Thickness: 1.5mm to 6.0mm", "Ply: 2-Ply / 3-Ply High Tensile Polyester", "Surface: Smooth Gloss, Matt, Diamond Grip", "Color: Industrial Green / White / Blue"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "cons-02",
    name: "Welding Inverter Machines, Rods & MIG Wire",
    category: "general-welding-consumables",
    subtitle: "IGBT ARC/MIG/TIG Machines & ER70S-6 Spools",
    description: "Commercial IGBT inverter welding machines, E6013 / E7018 low hydrogen welding electrodes, and copper-coated solid MIG wire spools.",
    specs: ["Wire Spools: 15kg ER70S-6 (0.8mm, 1.0mm, 1.2mm)", "Electrode Sizes: 2.5mm, 3.15mm, 4.0mm", "Machine Output: 200A to 500A Duty Cycle 60%", "Torches: Euro-Style MIG & WP-26 TIG Torches"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
  },

  // 8. Material Handling & Moving
  {
    id: "mat-01",
    name: "Hydraulic Hand Pallet Truck (2.5T / 3.0T)",
    category: "packing-moving",
    subtitle: "Heavy Duty Cast Steel Pump Pallet Mover",
    description: "Industrial workhorse hydraulic hand pallet truck featuring high-capacity integrated leak-proof hydraulic pump and tandem nylon/PU load wheels.",
    specs: ["Capacity: 2500 kg / 3000 kg", "Fork Length: 1150mm / 1220mm", "Fork Width: 550mm / 685mm standard", "Wheels: Dual Polyurethane on Cast Iron"],
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "mat-02",
    name: "Heavy-Duty Castor & Trolley Wheels",
    category: "packing-moving",
    subtitle: "Polyurethane & Cast Iron Swivel Braked Castors",
    description: "Shock-absorbing PU on cast iron castor wheels from 100mm to 250mm diameter with precision double ball bearings and dual foot-brake locking.",
    specs: ["Load Capacity: 250kg to 1200kg per castor", "Mounting: Swivel, Fixed & Swivel with Total Brake", "Wheel Material: Red PU bonded to Cast Iron Core", "Plate: 6mm thick pressed steel zinc plated"],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
  },

  // 9. Office & Facility IT
  {
    id: "off-01",
    name: "Industrial Plant CCTV Surveillance Systems",
    category: "office-solutions",
    subtitle: "4K AI IP Cameras, NVR & Plant-Wide Monitoring",
    description: "Complete security camera installations with motorized PTZ dome cameras, night color vision, ANPR vehicle plate recognition, and centralized NVR recording.",
    specs: ["Resolution: 4MP to 8MP (4K) Ultra HD", "Night Vision: Smart Dual Light / IR up to 80m", "Storage: 16 / 32 / 64 Channel NVR with RAID", "Casing: IP67 Vandal-proof Metal Dome / Bullet"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "off-02",
    name: "Plant Air Conditioning & Commercial Water Coolers",
    category: "office-solutions",
    subtitle: "Stainless Steel Storage Dispensers & Ductable ACs",
    description: "Heavy-duty full stainless steel SS304 drinking water coolers with multi-stage RO filtration, and factory control room cassette and ductable air conditioning.",
    specs: ["Cooler Capacity: 50L to 300L cooling storage", "Cooling Media: Eco-friendly R134a compressor", "Body: 100% Food-Grade SS304 sheet", "Taps: Solid brass chrome-plated push taps"],
    image: "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=800&q=80"
  },

  // 10. Civil, Fabrication & Seat Manufacturing Lines
  {
    id: "civ-01",
    name: "Turnkey Automotive Seat Manufacturing PU Lines",
    category: "civil-fabrication-seats",
    subtitle: "High-Pressure Polyurethane Dispensing & Carousel Lines",
    description: "Complete turnkey plant installations for automotive seat foam molding: high-pressure metering units, robotic mixing heads, mold temperature control, and curing ovens.",
    specs: ["Dispensing Output: 100g to 2000g/sec high pressure", "Mold Carriers: Automated Oval / Carousel Conveyor", "Temperature: Multi-zone curing oven automation", "Applications: Car, bus, tractor & two-wheeler seating"],
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "civ-02",
    name: "Automotive Seat Assembly Line & Testing Jigs",
    category: "civil-fabrication-seats",
    subtitle: "Ergonomic Jigs, Torque Tools & End-of-Line Audit",
    description: "Integrated assembly conveyors equipped with electronic torque-controlled DC screwdrivers, height-adjustable rotating fixtures, and 100% seat sensor test rigs.",
    specs: ["Fixtures: Pneumatic clamping with safety interlocks", "Traceability: Barcode / RFID tracking per seat", "Conveyor: Heavy duty friction roller or slat conveyor", "Cycle: Balanced for 45 - 90 seconds per seat unit"],
    image: "https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80",
    featured: true
  },
  {
    id: "civ-03",
    name: "Plant SS Piping, AHU Ducting & MS Fabrication",
    category: "civil-fabrication-seats",
    subtitle: "Sanitary SS304/SS316 Piping & Cleanroom Ducting",
    description: "Industrial facility mechanical engineering: orbital TIG welded stainless steel process piping, GI sheet HVAC/AHU ducting, structural MS platforms, and partition walls.",
    specs: ["Piping: Schedule 10/40 SS304 & SS316, TIG welded", "Ducting: Galvanized Iron (GI) 20 to 26 gauge", "Flooring & Civil: Anti-static epoxy & heavy industrial tile", "Partitions: Powder-coated aluminum & 10mm toughened glass"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
  }
];
