import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      name,
      school,
      email,
      phone,
      role,
      description,
    }: {
      name?: string;
      school?: string;
      email?: string;
      phone?: string;
      role?: string;
      description?: string;
    } = body ?? {};

    if (
      !name?.trim() ||
      !school?.trim() ||
      !email?.trim() ||
      !phone?.trim() ||
      !role?.trim() ||
      !description?.trim()
    ) {
      return NextResponse.json(
        { ok: false, message: "Missing required fields." },
        { status: 400 },
      );
    }

    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, message: "Invalid email address." },
        { status: 400 },
      );
    }

    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    const to = process.env.CONTACT_TO_EMAIL || user;

    if (!user || !pass || !to) {
      return NextResponse.json(
        { ok: false, message: "Email is not configured on the server." },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user,
        pass,
      },
    });

    const normalizedRole = role.trim().toLowerCase();
    const isDemo = normalizedRole.includes("demo");
    const subject = isDemo
      ? "New Novaelp demo request"
      : "New Novaelp contact request";

    const text = [
      isDemo ? "New demo request from the Novaelp website:" : "New contact request from the Novaelp website:",
      "",
      `Name: ${name}`,
      `School / Institution: ${school}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Role: ${role}`,
      "",
      "Needs / Message:",
      description,
    ].join("\n");

    await transporter.sendMail({
      from: `"Novaelp Website" <${user}>`,
      to,
      replyTo: email,
      subject,
      text,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Error sending contact email", error);
    return NextResponse.json(
      { ok: false, message: "Failed to send email." },
      { status: 500 },
    );
  }
}

