import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, phone, service, message } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Missing required fields: name, email, phone, and message are required." },
        { status: 400 }
      );
    }

    const referenceId = `ADS-INQ-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const timestamp = new Date().toISOString();

    // Check if external Python backend is configured
    const pythonBackendUrl = process.env.PYTHON_BACKEND_URL;
    if (pythonBackendUrl) {
      try {
        const pyRes = await fetch(`${pythonBackendUrl.replace(/\/$/, "")}/api/inquiries`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });
        if (pyRes.ok) {
          const pyData = await pyRes.json();
          return NextResponse.json(pyData, { status: 201 });
        }
      } catch (backendErr) {
        console.warn("Python backend forward failed, falling back to Next.js handler:", backendErr);
      }
    }

    // Optional email dispatch via Resend if API key is provided
    const resendApiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.NOTIFICATION_EMAIL || "sales@adsinnovation.in";

    if (resendApiKey) {
      try {
        await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            from: "ADS Innovation Website <noreply@adsinnovation.in>",
            to: [recipientEmail],
            subject: `[New Inquiry ${referenceId}] - ${company || name}`,
            html: `
              <h2>New Website Technical Inquiry</h2>
              <p><strong>Tracking ID:</strong> ${referenceId}</p>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Company:</strong> ${company || "N/A"}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Service / Division:</strong> ${service}</p>
              <p><strong>Message:</strong></p>
              <blockquote>${message.replace(/\n/g, "<br/>")}</blockquote>
              <p><small>Received at ${timestamp} via adsinnovation.in</small></p>
            `,
          }),
        });
      } catch (emailErr) {
        console.warn("Email alert sending failed:", emailErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        reference_id: referenceId,
        message: "Thank you! Our engineering team will review your requirement and respond within 2 hours.",
        data: {
          reference_id: referenceId,
          created_at: timestamp,
          name,
          company,
          email,
          phone,
          service,
        },
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("Error processing inquiry:", err);
    return NextResponse.json(
      { error: "Internal server error processing inquiry." },
      { status: 500 }
    );
  }
}
