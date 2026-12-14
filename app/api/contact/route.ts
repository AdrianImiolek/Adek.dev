import { NextResponse } from "next/server";
import nodemailer from "nodemailer";


const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) {
    return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  }

  const { name, email, phone, message, website, consent } = body as Record<string, string>;

  // Honeypot filled in = bot. Pretend success.
  if (website) return NextResponse.json({ ok: true });

  // Checkbox zgody wysyłany jest przez FormData jako "on"
  if (!consent) {
    return NextResponse.json(
      { error: "Wymagana zgoda na przetwarzanie danych osobowych." },
      { status: 400 },
    );
  }

  if (
    !name?.trim() || name.length > 100 ||
    !EMAIL_RE.test(email ?? "") || email.length > 200 ||
    !message?.trim() || message.trim().length < 10 || message.length > 5000 ||
    (phone && phone.length > 30)
  ) {
    return NextResponse.json(
      { error: "Sprawdź poprawność wypełnionych pól." },
      { status: 400 },
    );
  }

  const port = Number(process.env.SMTP_PORT ?? 465);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Formularz ze strony Adek.dev" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO ?? process.env.SMTP_USER,
      replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`,
      subject: `Nowe zapytanie od ${name.replace(/[\r\n]/g, " ")}`,
      text: [
        `Imię i nazwisko: ${name}`,
        `E-mail: ${email}`,
        `Telefon: ${phone || "—"}`,
        "",
        message,
      ].join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json(
      { error: "Nie udało się wysłać wiadomości. Spróbuj ponownie lub napisz na contact@adek.dev." },
      { status: 500 },
    );
  }
}