import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "online",
    company: "ADS INNOVATION",
    tagline: "You Imagine We Deliver",
    domain: "adsinnovation.in",
    environment: process.env.NODE_ENV || "production",
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
}
