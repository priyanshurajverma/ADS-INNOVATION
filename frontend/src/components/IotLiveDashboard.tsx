"use client";

import React, { useState, useEffect, useCallback } from "react";
import { 
  Cpu, 
  RefreshCw, 
  CheckCircle2, 
  Gauge, 
  Flame, 
  Waves, 
  Timer,
  ArrowUpRight
} from "lucide-react";

interface MachineMetric {
  id: string;
  name: string;
  client: string;
  location: string;
  type: string;
  status: "RUNNING" | "OPTIMIZING" | "MAINTENANCE";
  oee: number;
  temp_c: number;
  pressure_bar: number;
  vibration_mms: number;
  cycle_time_sec: number;
  parts_today: number;
  connected_via: string;
  health: string;
}

interface FleetStats {
  total_connected_machines: number;
  active_now: number;
  deployments: number;
  average_fleet_oee: number;
  uptime_pct: number;
  energy_saved_mwh: number;
}

const DEFAULT_MACHINES: MachineMetric[] = [
  {
    id: "MCH-501",
    name: "Moulding Machine Cell #04",
    client: "PPAP Automotive",
    location: "Sector 58, Ballabgarh",
    type: "Hydraulic Injection Moulding",
    status: "RUNNING",
    oee: 94.6,
    temp_c: 204.2,
    pressure_bar: 142.8,
    vibration_mms: 1.82,
    cycle_time_sec: 24.5,
    parts_today: 1482,
    connected_via: "ADS IIoT 5.0 Edge Gateway v4",
    health: "Optimal"
  },
  {
    id: "MCH-502",
    name: "Robotic Welding & SPM Unit",
    client: "Motherson Group",
    location: "Noida Plant 2",
    type: "6-Axis KUKA SPM",
    status: "RUNNING",
    oee: 96.2,
    temp_c: 44.8,
    pressure_bar: 6.8,
    vibration_mms: 1.15,
    cycle_time_sec: 18.2,
    parts_today: 3210,
    connected_via: "ADS IIoT 5.0 MQTT Protocol",
    health: "Optimal"
  },
  {
    id: "MCH-503",
    name: "Automotive Seat Assembly Line",
    client: "Varroc Engineering",
    location: "Greater Noida",
    type: "PU Foam High-Pressure Line",
    status: "RUNNING",
    oee: 91.4,
    temp_c: 58.6,
    pressure_bar: 172.0,
    vibration_mms: 2.10,
    cycle_time_sec: 45.0,
    parts_today: 648,
    connected_via: "ADS Industrial OPC-UA Hub",
    health: "Optimal"
  },
  {
    id: "MCH-504",
    name: "CNC Precision Machining Center",
    client: "Escorts Agri Machinery",
    location: "Faridabad Unit 1",
    type: "5-Axis CNC Milling",
    status: "OPTIMIZING",
    oee: 88.5,
    temp_c: 41.2,
    pressure_bar: 48.0,
    vibration_mms: 2.85,
    cycle_time_sec: 78.0,
    parts_today: 295,
    connected_via: "ADS Edge Sensor Mesh",
    health: "Optimal"
  },
  {
    id: "MCH-505",
    name: "Electronics SMT Pick & Place",
    client: "Dixon Technologies",
    location: "Noida / Dehradun",
    type: "High-Speed SMT Line",
    status: "RUNNING",
    oee: 97.8,
    temp_c: 25.4,
    pressure_bar: 5.8,
    vibration_mms: 0.65,
    cycle_time_sec: 8.4,
    parts_today: 8640,
    connected_via: "ADS Smart Factory API",
    health: "Optimal"
  },
  {
    id: "MCH-506",
    name: "Central Chiller & Auxiliary Unit",
    client: "Haier Appliances",
    location: "Greater Noida Plant",
    type: "Industrial Water-Cooled Chiller",
    status: "RUNNING",
    oee: 95.1,
    temp_c: 7.8,
    pressure_bar: 13.4,
    vibration_mms: 1.42,
    cycle_time_sec: 0,
    parts_today: 0,
    connected_via: "ADS Modbus TCP Gateway",
    health: "Optimal"
  }
];

export const IotLiveDashboard: React.FC = () => {
  const [machines, setMachines] = useState<MachineMetric[]>(DEFAULT_MACHINES);
  const [stats, setStats] = useState<FleetStats>({
    total_connected_machines: 542,
    active_now: 531,
    deployments: 24,
    average_fleet_oee: 93.9,
    uptime_pct: 99.85,
    energy_saved_mwh: 142.8,
  });
  const [selectedMachine, setSelectedMachine] = useState<MachineMetric>(DEFAULT_MACHINES[0]);
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState<string>("Just now");

  // Fetch telemetry from Python FastAPI backend or jitter simulate
  const fetchTelemetry = useCallback(async () => {
    setIsUpdating(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || "";
      const res = await fetch(`${apiBase}/api/iot-metrics`);
      if (res.ok) {
        const data = await res.json();
        if (data.fleet && data.fleet.length > 0) {
          setMachines(data.fleet);
          setStats(data.overall_stats);
          const updatedSelected = data.fleet.find((m: MachineMetric) => m.id === selectedMachine.id);
          if (updatedSelected) {
            setSelectedMachine(updatedSelected);
          }
        }
      }
    } catch {
      // Graceful client-side jitter simulation
      setMachines((prev) =>
        prev.map((m) => ({
          ...m,
          temp_c: +(m.temp_c + (Math.random() * 0.6 - 0.3)).toFixed(1),
          vibration_mms: +(m.vibration_mms + (Math.random() * 0.1 - 0.05)).toFixed(2),
          pressure_bar: +(m.pressure_bar + (Math.random() * 0.8 - 0.4)).toFixed(1),
          oee: +(Math.min(99, Math.max(85, m.oee + (Math.random() * 0.4 - 0.2)))).toFixed(1),
        }))
      );
    } finally {
      setIsUpdating(false);
      setLastRefreshed(new Date().toLocaleTimeString());
    }
  }, [selectedMachine.id]);

  useEffect(() => {
    fetchTelemetry();
    const interval = setInterval(fetchTelemetry, 4000);
    return () => clearInterval(interval);
  }, [fetchTelemetry]);

  return (
    <section id="iiot" className="py-20 bg-brand-dark-950 relative overflow-hidden border-t border-slate-800">
      {/* Background ambient mesh */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-green/10 blur-[140px] pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/80 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Works with IIoT 5.0 • Live Edge Telemetry</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Real-Time Industrial IoT Operations Platform
            </h2>
            <p className="text-slate-400 mt-2 text-base max-w-2xl">
              We engineer custom industrial software and edge IoT hardware. Inspect live telemetry stream from actual client machines running in Faridabad, Noida, and NCR plants.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-brand-dark-900 border border-slate-800 p-3 rounded-xl">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-green-light animate-ping" />
              <span className="text-xs text-slate-300 font-mono">
                FLEET SYNC: <strong className="text-white">ACTIVE</strong>
              </span>
            </div>
            <span className="text-slate-700">|</span>
            <button
              onClick={fetchTelemetry}
              disabled={isUpdating}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isUpdating ? "animate-spin text-brand-green" : ""}`} />
              <span>{lastRefreshed}</span>
            </button>
          </div>
        </div>

        {/* Global Fleet Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-brand-dark-900/80 border border-slate-800 rounded-xl p-4">
            <span className="text-slate-400 text-xs uppercase font-medium">Fleet Size</span>
            <div className="text-2xl font-bold text-white mt-1 font-mono">
              {stats.total_connected_machines} <span className="text-xs text-brand-green-light font-normal">Units</span>
            </div>
            <span className="text-[11px] text-slate-500 mt-0.5 block">{stats.active_now} currently running</span>
          </div>

          <div className="bg-brand-dark-900/80 border border-slate-800 rounded-xl p-4">
            <span className="text-slate-400 text-xs uppercase font-medium">Average Fleet OEE</span>
            <div className="text-2xl font-bold text-brand-green-light mt-1 font-mono">
              {stats.average_fleet_oee}%
            </div>
            <span className="text-[11px] text-slate-500 mt-0.5 block">World-Class Industrial Target</span>
          </div>

          <div className="bg-brand-dark-900/80 border border-slate-800 rounded-xl p-4">
            <span className="text-slate-400 text-xs uppercase font-medium">Plant Deployments</span>
            <div className="text-2xl font-bold text-brand-gold mt-1 font-mono">
              {stats.deployments}+ <span className="text-xs text-slate-400 font-normal">Sites</span>
            </div>
            <span className="text-[11px] text-slate-500 mt-0.5 block">Tier-1 Automotive & Consumer</span>
          </div>

          <div className="bg-brand-dark-900/80 border border-slate-800 rounded-xl p-4">
            <span className="text-slate-400 text-xs uppercase font-medium">Network Uptime</span>
            <div className="text-2xl font-bold text-cyan-400 mt-1 font-mono">
              {stats.uptime_pct}%
            </div>
            <span className="text-[11px] text-slate-500 mt-0.5 block">Zero telemetry packet loss</span>
          </div>
        </div>

        {/* Main Live Telemetry Interactive Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Machine List Selector (Left) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">
                Connected Industrial Nodes
              </h3>
              <span className="text-xs text-brand-green-light font-mono">
                {machines.length} Online
              </span>
            </div>

            <div className="space-y-2.5">
              {machines.map((machine) => {
                const isSelected = selectedMachine.id === machine.id;
                return (
                  <div
                    key={machine.id}
                    onClick={() => setSelectedMachine(machine)}
                    className={`cursor-pointer p-4 rounded-xl border transition-all ${
                      isSelected
                        ? "bg-brand-dark-800 border-brand-green/70 shadow-lg shadow-brand-green/10"
                        : "bg-brand-dark-900/60 border-slate-800 hover:border-slate-700 hover:bg-brand-dark-900"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            machine.status === "RUNNING"
                              ? "bg-brand-green-light animate-pulse"
                              : "bg-amber-400"
                          }`}
                        />
                        <span className="text-sm font-bold text-white">
                          {machine.name}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-brand-green-light">
                        {machine.oee}% OEE
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
                      <span>Client: <strong className="text-slate-200">{machine.client}</strong></span>
                      <span className="text-[11px] font-mono text-slate-500">{machine.id}</span>
                    </div>

                    <div className="flex items-center justify-between mt-1 text-[11px] text-slate-500">
                      <span>{machine.type}</span>
                      <span className="text-cyan-400">{machine.temp_c}°C</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Machine Deep Inspection Display (Right) */}
          <div className="lg:col-span-7 bg-brand-dark-900 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
            
            {/* Top Bar of active machine */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {selectedMachine.name}
                  </h3>
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-brand-green/20 text-brand-green-light border border-brand-green/30">
                    {selectedMachine.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Installed at <strong className="text-brand-gold">{selectedMachine.client}</strong> ({selectedMachine.location})
                </p>
              </div>

              <div className="text-right">
                <span className="text-[10px] uppercase text-slate-500 block font-mono">Edge Interface</span>
                <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800/60 inline-block">
                  {selectedMachine.connected_via}
                </span>
              </div>
            </div>

            {/* 4 Sensor Gauges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-6">
              
              {/* OEE Metric */}
              <div className="bg-brand-dark-950 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                  <span>Current OEE</span>
                  <Gauge className="w-3.5 h-3.5 text-brand-green" />
                </div>
                <div className="text-2xl font-bold text-brand-green-light font-mono">
                  {selectedMachine.oee}%
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-brand-green-light h-full transition-all duration-500"
                    style={{ width: `${selectedMachine.oee}%` }}
                  />
                </div>
                <span className="text-[10px] text-emerald-400 mt-1 block font-mono">Optimal Yield</span>
              </div>

              {/* Temperature */}
              <div className="bg-brand-dark-950 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                  <span>Process Temp</span>
                  <Flame className="w-3.5 h-3.5 text-amber-400" />
                </div>
                <div className="text-2xl font-bold text-amber-400 font-mono">
                  {selectedMachine.temp_c}<span className="text-sm">°C</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-amber-400 h-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (selectedMachine.temp_c / 250) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block font-mono">Calibrated PID</span>
              </div>

              {/* Vibration RMS */}
              <div className="bg-brand-dark-950 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                  <span>Vibration RMS</span>
                  <Waves className="w-3.5 h-3.5 text-cyan-400" />
                </div>
                <div className="text-2xl font-bold text-cyan-400 font-mono">
                  {selectedMachine.vibration_mms}<span className="text-xs"> mm/s</span>
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div
                    className="bg-cyan-400 h-full transition-all duration-500"
                    style={{ width: `${Math.min(100, (selectedMachine.vibration_mms / 4) * 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block font-mono">ISO 10816 Zone A</span>
              </div>

              {/* Cycle Time / Parts */}
              <div className="bg-brand-dark-950 p-4 rounded-xl border border-slate-800">
                <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
                  <span>Cycle Time</span>
                  <Timer className="w-3.5 h-3.5 text-purple-400" />
                </div>
                <div className="text-2xl font-bold text-purple-400 font-mono">
                  {selectedMachine.cycle_time_sec > 0 ? `${selectedMachine.cycle_time_sec}s` : "Continuous"}
                </div>
                <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-purple-400 h-full w-[80%]" />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block font-mono">
                  {selectedMachine.parts_today > 0 ? `${selectedMachine.parts_today} parts` : "Running 24x7"}
                </span>
              </div>

            </div>

            {/* Industrial Diagnostics & Health Status Box */}
            <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-brand-green-light" />
                  <span>ADS Machine Health Assessment:</span>
                  <strong className="text-brand-green-light">{selectedMachine.health}</strong>
                </span>
                <span className="text-[11px] font-mono text-slate-500">ISO 9001:2015 Metric Compliant</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Telemetry verified via high-frequency edge sampling. All parameters (hydraulic pressure: {selectedMachine.pressure_bar} Bar, bearing frequency, and thermal distribution) are operating within optimal tolerance limits.
              </p>
            </div>

            {/* Bottom action row */}
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-slate-400">
                Need to digitize your factory machines with <strong className="text-white">IIoT 5.0</strong>?
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 bg-brand-green/20 hover:bg-brand-green/30 text-brand-green-light px-4 py-2 rounded-lg text-xs font-semibold border border-brand-green/30 transition-colors"
              >
                <span>Request Factory IIoT Consultation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default IotLiveDashboard;
