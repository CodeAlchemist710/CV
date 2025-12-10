import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    // Option 1: Send email via a service (e.g., Resend, SendGrid, Nodemailer)
    // For now, we'll log and return success - replace with your email service
    console.log("Contact form submission:", { name, email, message });

    // Example with Resend (uncomment and install: npm install resend)
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "onboarding@resend.dev",
    //   to: "your-email@example.com",
    //   subject: `Contact from ${name}`,
    //   text: `From: ${name} (${email})\n\n${message}`,
    // });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
