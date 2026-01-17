import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

const requiredEnv = ["SENDGRID_API_KEY", "SENDGRID_FROM_EMAIL", "SENDGRID_TO_EMAIL"] as const;

function getMissingEnv() {
  return requiredEnv.filter((key) => !process.env[key]);
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  const missing = getMissingEnv();
  if (missing.length > 0) {
    return NextResponse.json(
      { error: `Missing environment variables: ${missing.join(", ")}` },
      { status: 500 }
    );
  }

  const body = await request.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const { firstName, lastName, email, company, message } = body as {
    firstName?: string;
    lastName?: string;
    email?: string;
    company?: string;
    message?: string;
  };

  if (!firstName || !lastName || !email || !message) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

  const subject = `Strategic inquiry from ${firstName} ${lastName}`;
  const text = [
    `Name: ${firstName} ${lastName}`,
    `Email: ${email}`,
    `Company: ${company || "N/A"}`,
    "",
    message,
  ].join("\n");

  try {
    await sgMail.send({
      to: process.env.SENDGRID_TO_EMAIL as string,
      from: process.env.SENDGRID_FROM_EMAIL as string,
      subject,
      text,
      replyTo: email,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("SendGrid error:", error);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}
