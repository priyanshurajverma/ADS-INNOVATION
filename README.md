# ADS INNOVATION - Industrial Automation, Machine Services & IIoT 5.0 Platform

> **"You Imagine We Deliver"**  
> Complete Industrial Engineering & Sourcing Platform for Tier-1 and Tier-2 Manufacturing Plants.

---

## 🏢 Company Profile & Credentials

- **Company Name**: ADS INNOVATION
- **Tagline**: *You Imagine We Deliver*
- **Registered Office**: Mukesh Colony, Ballabgarh, Faridabad, Haryana – 121004, India
- **Works & Plant Facility**: 13/2, Malerna Road, Ballabgarh, Faridabad (Haryana), India
- **Direct Phone Numbers**: [+91 9821039126](tel:+919821039126) / [+91 7838607624](tel:+917838607624)
- **Official Emails**: `sales@adsinnovation.in` | `tech@adsinnovation.in`
- **Official Website**: `www.adsinnovation.in`
- **Key Statistics**:
  - **500+** Machines Connected to IIoT Edge
  - **20+** Large Enterprise Plant Deployments
  - **99.9%** Plant Uptime Track Record
  - **12+** Tier-1 Industrial Clients (Haier, Dixon, Motherson, Escorts, Titan, Varroc, PPAP, PTI, JBJ, OEL, Elan Tech, Vert Equipment)

---

## 🛠️ Tech Stack

This platform is built with a modern full-stack industrial architecture:

1. **Frontend**:
   - **Framework**: Next.js 14+ (App Router, React 18, TypeScript)
   - **Styling**: Tailwind CSS with custom industrial color palette (Forest Emerald `#16a34a` & Gold `#eab308` from the ADS Innovation logo)
   - **UI / Icons**: Lucide React, Glassmorphism, Responsive Mobile Navigation
   - **Features**:
     - Live **IIoT 5.0 Machine Telemetry Dashboard** (OEE %, Process Temperature, Hydraulic Pressure, Vibration RMS, Cycle Time)
     - Interactive **10-Division Catalog Browser** (70+ products, real-time search, category filtering)
     - Interactive **Request for Quotation (RFQ) Modal** with direct WhatsApp quote integration
     - **Marquee Clients Showcase** with real client profiles and deployment highlights
     - Interactive **Inquiry Desk** with 2-hour response SLA and SQLite storage

2. **Backend (Python)**:
   - **Framework**: FastAPI (Asynchronous Python 3.12)
   - **Server**: Uvicorn
   - **Database**: SQLite3 with auto-initialization (`backend/data/adsinnovation.db`)
   - **Endpoints**:
     - `GET  /api/health` — Service health & company metadata
     - `POST /api/inquiries` — Store sales & engineering inquiries
     - `GET  /api/inquiries` — List logged inquiries
     - `POST /api/rfq` — Commercial RFQ quotation logging
     - `GET  /api/rfq` — List logged RFQs
     - `GET  /api/iot-metrics` — Simulated real-time IIoT 5.0 edge telemetry for connected plant fleet

---

## ⚡ Quick Start Instructions

### Option 1: One-Click Launch (Windows)
Double-click `start.bat` in this folder. It will automatically launch both the Python backend and Next.js frontend!

### Option 2: Command Line (Cross-Platform)

```bash
# Run both servers with the included runner script:
python run_project.py
```

### Option 3: Run Separately

#### 1. Backend (FastAPI Python)
```bash
cd backend
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```
API Documentation & Interactive Swagger UI: `http://localhost:8000/docs`

#### 2. Frontend (Next.js)
```bash
cd frontend
npm run dev
```
Website will open at: `http://localhost:3000`

---

## 📦 Industrial Divisions & Catalog Summary

1. **Industrial Automation & IIoT 5.0**:
   - ADS IIoT 5.0 Edge Gateway & Telemetry Hub
   - Industrial PLC & VFD Automation (Delta, Siemens, Inovance)
   - Component-level Electronic Card & PCB Repair Lab (24-48h turnaround)
   - Robotics & Special Purpose Machines (SPM)
   - Servo Pump Retrofitment for Injection Moulding (40-60% energy savings)
   - Automated Conveyor Belt Systems
2. **Auxiliary Equipments**:
   - Hydraulic Power Packs (up to 350 Bar)
   - Descaling Pump Units (SS316 Acid Resistant)
   - MTC - Mould Temperature Controllers (Water up to 120°C / Oil up to 300°C)
   - Industrial Water-Cooled & Air Chillers (3 TR to 50 TR)
   - HRTC - Modular Hot Runner Temperature Controllers
   - Stainless Steel Hopper Dryers & Vacuum Auto-Loaders
   - High-Speed Plastic Granule & Color Mixture Units
3. **Pneumatic & Hydraulics**:
   - Connectors, Hose Pipes, FRL Filter Units, Cylinders & Pistons, D.C. Valves, Solenoid Valves, Diaphragm Pumps, Air Sanders, Polishers, Hydraulic Manifolds & Fittings.
4. **Electricals & Switchgear**:
   - Relays & Bases, Industrial Multicore Cables, Band & Cartridge Heaters, Thermocouples (J/K/PT100), MCB/MCCB Panels, Motors, Proximity Sensors, PID Controllers, Cable Trays.
5. **Cutting Tools & Abrasives**:
   - Solid Carbide End Mills, Indexable Face Mill Inserts, Diamond Polishing Compounds, Ceramic Finishing Stones, Cutting Wheels, Sanding Rolls.
6. **Industrial Safety & PPE**:
   - Split Leather Welding Gloves & Aprons, 200J Steel Toe Safety Shoes, Fire Proximity Suits, Fire Blankets, Fire Extinguishers, Ex d Flameproof High Bay Lights.
7. **Consumables & Welding**:
   - PVC Conveyor Belts, Industrial Floor Tapes, Wire Mesh, Welding Rods (E6013/E7018), MIG Wire Spools, Inverter Welding Sets.
8. **Material Handling & Packing**:
   - Hydraulic Hand Pallet Trucks (2.5T / 3.0T), Heavy-Duty PU Castors, Storage Bins, Sludge Packing Bags.
9. **Office & Plant IT Infrastructure**:
   - IP CCTV Surveillance Networks, Commercial ACs, Stainless Water Coolers, Computer Workstation Spare Parts, Stationery.
10. **Civil, Fabrication & Turnkey Automotive Seat Lines**:
    - High-Pressure Polyurethane (PU) Foam Dispensing Lines, Automotive Seat Assembly Lines & Torque Inspection Jigs, Cleanroom AHU Ducting, SS304/SS316 Piping, Structural MS Fabrication.

---

## 🎯 Marquee Customers Served

- **Haier** — Consumer Appliances
- **Dixon Technologies** — Electronics Manufacturing Services
- **Motherson Group** — Automotive Wiring & Components
- **Escorts Kubota** — Heavy Agri Machinery & Tractors
- **Titan Company (Rudrapur)** — Precision Tooling & Lifestyle
- **Varroc Engineering** — Automotive Polymer & Lighting
- **PPAP Automotive** — Sealing Systems & Moulding
- **PTI (PPAP Tokai India)** — Rubber Extrusion
- **JBJ Technologies** — Precision Stamping
- **OEL (Omax Autos)** — Automotive Structures
- **Elan Tech** — Industrial Automation
- **Vert Equipment** — Plant Equipment
"# ADS-INNOVATION" 
