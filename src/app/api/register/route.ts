import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { firstName, lastName, email, phone, plan, message } = body;

    if (!firstName || !lastName || !email || !plan) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const planLabel = plan === "multi" ? "Multi-Location ($199/mo)" : "Single Location ($49/mo)";

    const emailBody = `
New Membership Registration

Name: ${firstName} ${lastName}
Email: ${email}
Phone: ${phone || "Not provided"}
Plan: ${planLabel}
Additional Notes: ${message || "None"}

Submitted on: ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })}
    `.trim();

    // Send email using Resend (free tier: 100 emails/day)
    // Set RESEND_API_KEY in your Vercel environment variables
    const resendKey = process.env.RESEND_API_KEY;

    if (resendKey) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "MyGym Registration <onboarding@resend.dev>",
          to: "m.sanchez@bringer.com",
          subject: `New Membership Registration: ${firstName} ${lastName}`,
          text: emailBody,
        }),
      });
    } else {
      // Log to console when no email service is configured
      console.log("=== NEW REGISTRATION (email service not configured) ===");
      console.log(emailBody);
      console.log("=== END REGISTRATION ===");
      console.log(
        "To enable email, set RESEND_API_KEY in your environment variables."
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
