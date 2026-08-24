import { NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation/contact";

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 60 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  entry.count++;
  return entry.count > RATE_LIMIT;
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
      request.headers.get("x-real-ip") ??
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { message: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await request.json();

    if (body.website) {
      return NextResponse.json({ success: true });
    }

    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      const errors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string") {
          errors[field] = issue.message;
        }
      }
      return NextResponse.json({ errors }, { status: 400 });
    }

    const data = result.data;

    if (process.env.NODE_ENV === "development") {
      console.info("[Contact Form Submission]", {
        name: data.name,
        email: data.email,
        company: data.company,
        budget: data.budget,
        timeline: data.timeline,
      });
    }

    // Integrate with email service (Resend, SendGrid, etc.) via environment variables
    // Example: await sendEmail({ to: process.env.CONTACT_EMAIL, ...data });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { message: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
