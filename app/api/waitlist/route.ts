import { NextResponse } from "next/server";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const email = typeof body === "object" && body !== null && "email" in body ? String(body.email).trim().toLowerCase() : "";
    if (!emailPattern.test(email) || email.length > 254) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    // Integration point: persist `email` with your chosen waitlist provider here.
    return NextResponse.json({ success: true });
  } catch { return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 400 }); }
}
