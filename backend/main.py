import datetime
import os
import random
import sqlite3
import uuid
from typing import List, Optional
from fastapi import FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

# Ensure data directory exists
DB_DIR = os.path.join(os.path.dirname(__file__), "data")
os.makedirs(DB_DIR, exist_ok=True)
DB_PATH = os.path.join(DB_DIR, "adsinnovation.db")

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS inquiries (
            id TEXT PRIMARY KEY,
            created_at TEXT NOT NULL,
            name TEXT NOT NULL,
            company TEXT,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            service TEXT NOT NULL,
            message TEXT NOT NULL,
            status TEXT DEFAULT 'NEW'
        )
    """)
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS rfq_requests (
            id TEXT PRIMARY KEY,
            created_at TEXT NOT NULL,
            name TEXT NOT NULL,
            company TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT NOT NULL,
            category TEXT NOT NULL,
            items TEXT NOT NULL,
            urgency TEXT DEFAULT 'Standard',
            additional_notes TEXT,
            status TEXT DEFAULT 'PENDING'
        )
    """)
    conn.commit()
    conn.close()

init_db()

app = FastAPI(
    title="ADS INNOVATION - Industrial Automation & IIoT 5.0 API",
    description="Backend API for ADS INNOVATION: RFQ, Inquiries, Catalog and Real-time IIoT 5.0 Telemetry",
    version="1.0.0"
)

# CORS setup for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InquiryCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    company: Optional[str] = Field(None, max_length=150)
    email: str = Field(..., min_length=5, max_length=150)
    phone: str = Field(..., min_length=8, max_length=25)
    service: str = Field(..., min_length=2, max_length=100)
    message: str = Field(..., min_length=5, max_length=2000)

class RFQCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    company: str = Field(..., min_length=2, max_length=150)
    email: str = Field(..., min_length=5, max_length=150)
    phone: str = Field(..., min_length=8, max_length=25)
    category: str = Field(..., min_length=2, max_length=100)
    items: str = Field(..., min_length=2, max_length=2000)
    urgency: Optional[str] = "Standard"
    additional_notes: Optional[str] = None

@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "company": "ADS INNOVATION",
        "tagline": "You Imagine We Deliver",
        "timestamp": datetime.datetime.now().isoformat(),
        "version": "1.0.0"
    }

@app.post("/api/inquiries", status_code=status.HTTP_201_CREATED)
def submit_inquiry(inquiry: InquiryCreate):
    ref_id = f"ADS-INQ-{uuid.uuid4().hex[:8].upper()}"
    created_at = datetime.datetime.now().isoformat()
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO inquiries (id, created_at, name, company, email, phone, service, message, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'NEW')
        """, (ref_id, created_at, inquiry.name, inquiry.company or "", inquiry.email, inquiry.phone, inquiry.service, inquiry.message))
        conn.commit()
        conn.close()
        return {
            "success": True,
            "reference_id": ref_id,
            "message": "Thank you! Our engineering team will contact you within 2 hours.",
            "data": inquiry.model_dump()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/inquiries")
def get_inquiries(limit: int = 50):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM inquiries ORDER BY created_at DESC LIMIT ?", (limit,))
    rows = [dict(r) for r in cursor.fetchall()]
    conn.close()
    return {"count": len(rows), "inquiries": rows}

@app.post("/api/rfq", status_code=status.HTTP_201_CREATED)
def submit_rfq(rfq: RFQCreate):
    rfq_id = f"ADS-RFQ-{uuid.uuid4().hex[:8].upper()}"
    created_at = datetime.datetime.now().isoformat()
    try:
        conn = sqlite3.connect(DB_PATH)
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO rfq_requests (id, created_at, name, company, email, phone, category, items, urgency, additional_notes, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING')
        """, (rfq_id, created_at, rfq.name, rfq.company, rfq.email, rfq.phone, rfq.category, rfq.items, rfq.urgency, rfq.additional_notes or ""))
        conn.commit()
        conn.close()
        return {
            "success": True,
            "rfq_id": rfq_id,
            "message": "Your Request for Quotation (RFQ) has been logged. Our sales engineer will review part availability and send a commercial quote.",
            "data": rfq.model_dump()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/rfq")
def get_rfq_list(limit: int = 50):
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM rfq_requests ORDER BY created_at DESC LIMIT ?", (limit,))
    rows = [dict(r) for r in cursor.fetchall()]
    conn.close()
    return {"count": len(rows), "rfq_requests": rows}

@app.get("/api/iot-metrics")
def get_iot_telemetry():
    """
    Simulated live Industrial IoT 5.0 edge telemetry
    Representing connected client machines (Haier, Dixon, Motherson, PPAP, Titan, Escorts)
    """
    machines = [
        {
            "id": "MCH-501",
            "name": "Moulding Machine Cell #04",
            "client": "PPAP Automotive",
            "location": "Sector 58, Ballabgarh",
            "type": "Hydraulic Injection Moulding",
            "status": "RUNNING",
            "oee": round(random.uniform(88.5, 96.2), 1),
            "temp_c": round(random.uniform(195.0, 215.0), 1),
            "pressure_bar": round(random.uniform(135.0, 155.0), 1),
            "vibration_mms": round(random.uniform(1.2, 2.8), 2),
            "cycle_time_sec": 24.5,
            "parts_today": random.randint(1420, 1490),
            "connected_via": "ADS IIoT 5.0 Edge Gateway v4",
            "health": "Optimal"
        },
        {
            "id": "MCH-502",
            "name": "Robotic Welding & SPM Unit",
            "client": "Motherson Group",
            "location": "Noida Plant 2",
            "type": "6-Axis KUKA SPM",
            "status": "RUNNING",
            "oee": round(random.uniform(91.0, 97.8), 1),
            "temp_c": round(random.uniform(42.0, 48.5), 1),
            "pressure_bar": round(random.uniform(6.0, 7.2), 1),
            "vibration_mms": round(random.uniform(0.8, 1.9), 2),
            "cycle_time_sec": 18.2,
            "parts_today": random.randint(3100, 3250),
            "connected_via": "ADS IIoT 5.0 MQTT Protocol",
            "health": "Optimal"
        },
        {
            "id": "MCH-503",
            "name": "Automotive Seat Assembly Line",
            "client": "Varroc Engineering",
            "location": "Greater Noida",
            "type": "PU Foam High-Pressure Line",
            "status": "RUNNING",
            "oee": round(random.uniform(86.0, 93.4), 1),
            "temp_c": round(random.uniform(55.0, 62.0), 1),
            "pressure_bar": round(random.uniform(160.0, 185.0), 1),
            "vibration_mms": round(random.uniform(1.5, 3.1), 2),
            "cycle_time_sec": 45.0,
            "parts_today": random.randint(620, 680),
            "connected_via": "ADS Industrial OPC-UA Hub",
            "health": "Optimal"
        },
        {
            "id": "MCH-504",
            "name": "CNC Precision Machining Center",
            "client": "Escorts Agri Machinery",
            "location": "Faridabad Unit 1",
            "type": "5-Axis CNC Milling",
            "status": "OPTIMIZING",
            "oee": round(random.uniform(84.0, 89.5), 1),
            "temp_c": round(random.uniform(38.0, 45.0), 1),
            "pressure_bar": round(random.uniform(40.0, 52.0), 1),
            "vibration_mms": round(random.uniform(2.1, 3.4), 2),
            "cycle_time_sec": 78.0,
            "parts_today": random.randint(280, 310),
            "connected_via": "ADS Edge Sensor Mesh",
            "health": "Attention Needed"
        },
        {
            "id": "MCH-505",
            "name": "Electronics SMT Pick & Place",
            "client": "Dixon Technologies",
            "location": "Dehradun / Noida",
            "type": "High-Speed SMT Line",
            "status": "RUNNING",
            "oee": round(random.uniform(94.2, 98.9), 1),
            "temp_c": round(random.uniform(24.0, 27.5), 1),
            "pressure_bar": round(random.uniform(5.5, 6.2), 1),
            "vibration_mms": round(random.uniform(0.4, 0.9), 2),
            "cycle_time_sec": 8.4,
            "parts_today": random.randint(8400, 8900),
            "connected_via": "ADS Smart Factory API",
            "health": "Optimal"
        },
        {
            "id": "MCH-506",
            "name": "Central Chiller & Auxiliary Unit",
            "client": "Haier Appliances",
            "location": "Greater Noida Plant",
            "type": "Industrial Water-Cooled Chiller",
            "status": "RUNNING",
            "oee": round(random.uniform(92.0, 96.5), 1),
            "temp_c": round(random.uniform(7.2, 8.5), 1),
            "pressure_bar": round(random.uniform(12.0, 14.5), 1),
            "vibration_mms": round(random.uniform(1.1, 1.8), 2),
            "cycle_time_sec": 0,
            "parts_today": 0,
            "connected_via": "ADS Modbus TCP Gateway",
            "health": "Optimal"
        }
    ]

    avg_oee = round(sum(m["oee"] for m in machines) / len(machines), 1)

    return {
        "timestamp": datetime.datetime.now().isoformat(),
        "overall_stats": {
            "total_connected_machines": 542,
            "active_now": 531,
            "deployments": 24,
            "average_fleet_oee": avg_oee,
            "uptime_pct": 99.85,
            "energy_saved_mwh": 142.8
        },
        "fleet": machines
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
