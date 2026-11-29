import { NextResponse } from "next/server";
import { Resend } from "resend";

const TO_EMAIL = "hajrapattan000999@gmail.com";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (
      typeof name !== "string" || typeof email !== "string" || typeof message !== "string" ||
      !name.trim() || !email.includes("@") || !message.trim()
    ) {
      return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
    }

    // Created here (not at the top) so the build doesn't fail if the key is missing
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { error } = await resend.emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: TO_EMAIL,
      replyTo: email,
      subject: `New portfolio message from ${name.slice(0, 80)}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message.slice(0, 2000)}`,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}