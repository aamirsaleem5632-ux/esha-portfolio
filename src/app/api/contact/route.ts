import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  company?: string; // honeypot field
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactPayload;

    // Honeypot anti-spam check
    if (body.company && body.company.trim().length > 0) {
      return NextResponse.json({ ok: true, message: "Thank you for reaching out." }, { status: 200 });
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const subject = (body.subject || "").trim();
    const message = (body.message || "").trim();

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (2–100 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email) || email.length > 160) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (subject.length < 2 || subject.length > 140) {
      return NextResponse.json(
        { ok: false, error: "Please include a short subject (2–140 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      return NextResponse.json(
        { ok: false, error: "Please write a message between 10 and 2000 characters." },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message: `Thanks, ${name}! Your message has been received and validated. You can also connect via GitHub anytime.`,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please check your inputs and try again." },
      { status: 400 }
    );
  }
}
