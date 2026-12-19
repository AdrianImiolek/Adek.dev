import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Zamienia dowolną wartość na tekst (inne typy dają pusty string)
const str = (v: unknown) => (typeof v === "string" ? v : "");

export async function POST(req: Request) {
  // Limit prób na IP (usuń cały blok, jeśli bez limitu)
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (await isRateLimited(`contact:${ip}`)) {
    return NextResponse.json(
      { error: "Zbyt wiele prób. Spróbuj ponownie później." },
      { status: 429 },
    );
  }

  const raw: unknown = await req.json().catch(() => null);
  if (!raw || typeof raw !== "object") {
    return NextResponse.json({ error: "Nieprawidłowe dane." }, { status: 400 });
  }
  const b = raw as Record<string, unknown>;

  // 1. Honeypot wypełniony = bot. Udajemy sukces.
  if (str(b.fax_number)) {
    console.warn("Contact: honeypot");
    return NextResponse.json({ ok: true });
  }

  // 2. Pułapka czasowa. Brak pola = wysyłka z pominięciem formularza (bot).
  const elapsed = b.elapsed;
  if (typeof elapsed !== "number") {
    return NextResponse.json({ ok: true });
  }
  if (elapsed < 3000) {
    return NextResponse.json({ error: "Spróbuj ponownie za chwilę." }, { status: 429 });
  }

  // 3. Zgoda (checkbox wysyłany przez FormData jako "on")
  if (!b.consent) {
    return NextResponse.json(
      { error: "Wymagana zgoda na przetwarzanie danych osobowych." },
      { status: 400 },
    );
  }

  // 4. Walidacja pól (każde pole musi być tekstem)
  const name = str(b.name).trim();
  const email = str(b.email).trim();
  const phone = str(b.phone).trim();
  const message = str(b.message).trim();

  if (
    !name || name.length > 100 ||
    !EMAIL_RE.test(email) || email.length > 200 ||
    message.length < 10 || message.length > 5000 ||
    phone.length > 30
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