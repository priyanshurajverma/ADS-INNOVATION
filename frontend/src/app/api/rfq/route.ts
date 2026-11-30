import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, company, email, phone, category, items, urgency, additional_notes } = body;

    if (!name || !company || !email || !phone || !items) {
      return NextResponse.json(
        { error: "Missing required fields: name, company, email, phone, and items are required." },
        { status: 400 }
      );
    }

    const rfqId = `ADS-RFQ-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
    const timestamp = new Date().toISOString();

    // Check if external Python backend is configured
    const pythonBackendUrl = process.env.PYTHON_BACKEND_URL;
    if (pythonBackendUrl) {
      try {
        const pyRes = await fetch(`${pythonBackendUrl.replace(/\/$/, "")}/api/rfq`, {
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
            from: "ADS Innovation RFQ Desk <noreply@adsinnovation.in>",
            to: [recipientEmail],
            subject: `[URGENT RFQ ${rfqId}] ${company} - ${category}`,
            html: `
              <h2>New Request For Quotation (RFQ)</h2>
              <p><strong>RFQ ID:</strong> ${rfqId}</p>
              <p><strong>Company:</strong> ${company}</p>
              <p><strong>Contact Person:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Category:</strong> ${category}</p>
              <p><strong>Urgency:</strong> ${urgency || "Standard"}</p>
              <p><strong>Required Items & Technical Specs:</strong></p>
              <blockquote>${items.replace(/\n/g, "<br/>")}</blockquote>
              ${additional_notes ? `<p><strong>Additional Notes:</strong> ${additional_notes}</p>` : ""}
              <p><small>Submitted at ${timestamp} via adsinnovation.in</small></p>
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
        rfq_id: rfqId,
        message: "Your Request for Quotation (RFQ) has been logged. Our sales engineer will review part availability and send a commercial quote.",
        data: {
          rfq_id: rfqId,
          created_at: timestamp,
          name,
          company,
          email,
          phone,
          category,
          items,
          urgency: urgency || "Standard",
        },
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    console.error("Error processing RFQ:", err);
    return NextResponse.json(
      { error: "Internal server error processing RFQ." },
      { status: 500 }
    );
  }
}
