import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const pythonBackendUrl = process.env.PYTHON_BACKEND_URL;
  if (pythonBackendUrl) {
    try {
      const pyRes = await fetch(`${pythonBackendUrl.replace(/\/$/, "")}/api/iot-metrics`, {
        cache: "no-store",
      });
      if (pyRes.ok) {
        const pyData = await pyRes.json();
        return NextResponse.json(pyData);
      }
    } catch {
      // Fallback to internal generation below
    }
  }

  // Simulated live Industrial IoT 5.0 edge telemetry matching deployed fleet
  const jitter = (val: number, delta: number, decimals: number = 1) =>
    +(val + (Math.random() * (delta * 2) - delta)).toFixed(decimals);

  const machines = [
    {
      id: "MCH-501",
      name: "Moulding Machine Cell #04",
      client: "PPAP Automotive",
      location: "Sector 58, Ballabgarh",
      type: "Hydraulic Injection Moulding",
      status: "RUNNING",
      oee: jitter(94.6, 1.2),
      temp_c: jitter(204.2, 2.5),
      pressure_bar: jitter(142.8, 3.5),
      vibration_mms: jitter(1.82, 0.25, 2),
      cycle_time_sec: 24.5,
      parts_today: Math.floor(1450 + Math.random() * 50),
      connected_via: "ADS IIoT 5.0 Edge Gateway v4",
      health: "Optimal",
    },
    {
      id: "MCH-502",
      name: "Robotic Welding & SPM Unit",
      client: "Motherson Group",
      location: "Noida Plant 2",
      type: "6-Axis KUKA SPM",
      status: "RUNNING",
      oee: jitter(96.2, 0.8),
      temp_c: jitter(44.8, 1.5),
      pressure_bar: jitter(6.8, 0.3),
      vibration_mms: jitter(1.15, 0.15, 2),
      cycle_time_sec: 18.2,
      parts_today: Math.floor(3200 + Math.random() * 80),
      connected_via: "ADS IIoT 5.0 MQTT Protocol",
      health: "Optimal",
    },
    {
      id: "MCH-503",
      name: "Automotive Seat Assembly Line",
      client: "Varroc Engineering",
      location: "Greater Noida",
      type: "PU Foam High-Pressure Line",
      status: "RUNNING",
      oee: jitter(91.4, 1.5),
      temp_c: jitter(58.6, 2.0),
      pressure_bar: jitter(172.0, 4.0),
      vibration_mms: jitter(2.1, 0.3, 2),
      cycle_time_sec: 45.0,
      parts_today: Math.floor(640 + Math.random() * 30),
      connected_via: "ADS Industrial OPC-UA Hub",
      health: "Optimal",
    },
    {
      id: "MCH-504",
      name: "CNC Precision Machining Center",
      client: "Escorts Agri Machinery",
      location: "Faridabad Unit 1",
      type: "5-Axis CNC Milling",
      status: "OPTIMIZING",
      oee: jitter(88.5, 1.8),
      temp_c: jitter(41.2, 1.8),
      pressure_bar: jitter(48.0, 2.5),
      vibration_mms: jitter(2.85, 0.4, 2),
      cycle_time_sec: 78.0,
      parts_today: Math.floor(290 + Math.random() * 20),
      connected_via: "ADS Edge Sensor Mesh",
      health: "Attention Needed",
    },
    {
      id: "MCH-505",
      name: "Electronics SMT Pick & Place",
      client: "Dixon Technologies",
      location: "Noida / Dehradun",
      type: "High-Speed SMT Line",
      status: "RUNNING",
      oee: jitter(97.8, 0.6),
      temp_c: jitter(25.4, 0.8),
      pressure_bar: jitter(5.8, 0.2),
      vibration_mms: jitter(0.65, 0.08, 2),
      cycle_time_sec: 8.4,
      parts_today: Math.floor(8600 + Math.random() * 150),
      connected_via: "ADS Smart Factory API",
      health: "Optimal",
    },
    {
      id: "MCH-506",
      name: "Central Chiller & Auxiliary Unit",
      client: "Haier Appliances",
      location: "Greater Noida Plant",
      type: "Industrial Water-Cooled Chiller",
      status: "RUNNING",
      oee: jitter(95.1, 0.9),
      temp_c: jitter(7.8, 0.4),
      pressure_bar: jitter(13.4, 0.6),
      vibration_mms: jitter(1.42, 0.12, 2),
      cycle_time_sec: 0,
      parts_today: 0,
      connected_via: "ADS Modbus TCP Gateway",
      health: "Optimal",
    },
  ];

  const avgOee = +(machines.reduce((sum, m) => sum + m.oee, 0) / machines.length).toFixed(1);

  return NextResponse.json({
    timestamp: new Date().toISOString(),
    overall_stats: {
      total_connected_machines: 542,
      active_now: 531,
      deployments: 24,
      average_fleet_oee: avgOee,
      uptime_pct: 99.85,
      energy_saved_mwh: 142.8,
    },
    fleet: machines,
  });
}
