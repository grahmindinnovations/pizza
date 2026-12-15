import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { randomUUID } from "node:crypto";
import { createReservationActionToken } from "@/lib/reservationActions";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function GET() {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiver = process.env.CONTACT_RECEIVER;

  if (!smtpUser || !smtpPass || !receiver) {
    return NextResponse.json(
      { ok: false, error: "SMTP environment variables are missing" },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || "gmail",
    auth: { user: smtpUser, pass: smtpPass.replace(/\s/g, "") },
  });

  try {
    await transporter.verify();
    console.info("[mail] SMTP authentication verified");
    return NextResponse.json({ ok: true, status: "SMTP authenticated" });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown SMTP error";
    console.error("[mail] SMTP authentication failed", { reason });
    return NextResponse.json(
      { ok: false, error: "SMTP authentication failed" },
      { status: 502 }
    );
  }
}

export async function POST(request: NextRequest) {
  console.info("[mail] === Contact submission started ===");
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const type = data.type === "reservation" ? "reservation" : "contact";

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiver = process.env.CONTACT_RECEIVER;

  if (!smtpUser || !smtpPass || !receiver) {
    console.error("[mail] CONFIG ERROR", {
      missing: {
        SMTP_USER: !smtpUser,
        SMTP_PASS: !smtpPass,
        CONTACT_RECEIVER: !receiver,
      },
    });
    return NextResponse.json({ error: "Mail service unavailable" }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || "gmail",
    auth: { user: smtpUser, pass: smtpPass.replace(/\s/g, "") },
  });

  try {
    let mailSubject: string;
    let text: string;
    let html: string;
    let replyTo: string | undefined;

    if (type === "reservation") {
      const name = data.name;
      const email = data.email;
      const phone = data.phone;
      const date = data.date;
      const time = data.time;
      const zone = data.zone;
      const guests = data.guests;
      const preorder = data.preorder;

      if (
        typeof name !== "string" || name.trim().length < 1 ||
        typeof email !== "string" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
        typeof phone !== "string" || phone.trim().length < 4 ||
        typeof date !== "string" || date.trim().length < 1 ||
        typeof time !== "string" || time.trim().length < 1 ||
        typeof zone !== "string" || zone.trim().length < 1 ||
        typeof guests !== "number" || guests < 1 || guests > 20
      ) {
        return NextResponse.json({ error: "Invalid reservation data" }, { status: 400 });
      }

      const actionSecret = process.env.RESERVATION_ACTION_SECRET;
      if (!actionSecret) {
        console.error("[mail] Reservation action secret is not configured");
        return NextResponse.json(
          { error: "Reservation action configuration is missing" },
          { status: 503 }
        );
      }

      const safeName = escapeHtml(name.trim());
      const safeEmail = escapeHtml(email.trim());
      const safePhone = escapeHtml(phone.trim());
      const safeDate = escapeHtml(date.trim());
      const safeTime = escapeHtml(time.trim());
      const safeZone = escapeHtml(zone.trim());
      const preorderText = typeof preorder === "string" && preorder.trim()
        ? preorder.trim()
        : "None";

      const reservationId = `PP-${randomUUID().replaceAll("-", "").slice(0, 8).toUpperCase()}`;
      const baseUrl =
        process.env.PUBLIC_SITE_URL?.replace(/\/$/, "") ||
        new URL(request.url).origin;
      const commonPayload = {
        id: reservationId,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        date: date.trim(),
        time: time.trim(),
        zone: zone.trim(),
        guests,
        preorder: preorderText,
      };
      const confirmToken = createReservationActionToken(
        { ...commonPayload, action: "confirm" },
        actionSecret
      );
      const rejectToken = createReservationActionToken(
        { ...commonPayload, action: "reject" },
        actionSecret
      );
      const confirmUrl = `${baseUrl}/api/reservation-action/${confirmToken}`;
      const rejectUrl = `${baseUrl}/api/reservation-action/${rejectToken}`;

      console.info("[mail] Reservation request received");
      mailSubject = `Reservation ${reservationId} - ${date.trim()} ${time.trim()}`;
      text =
        `Table reservation request\n\n` +
        `Code: ${reservationId}\nName: ${name.trim()}\nEmail: ${email.trim()}\nPhone: ${phone.trim()}\nDate: ${date.trim()}\n` +
        `Time: ${time.trim()}\nZone: ${zone.trim()}\nGuests: ${guests}\n` +
        `Pre-order: ${preorderText}\n\nConfirm: ${confirmUrl}\nReject: ${rejectUrl}`;
      html = `
        <!doctype html>
        <html>
          <body style="margin:0;padding:24px;background:#eef7fc;font-family:Arial,sans-serif;color:#0d2a3c">
            <div style="max-width:640px;margin:auto;background:#fff;border-radius:20px;padding:32px">
              <p style="margin:0 0 8px;color:#1784bc;font-size:12px;font-weight:bold;letter-spacing:.12em;text-transform:uppercase">New reservation</p>
              <h1 style="margin:0 0 20px;font-size:28px">Table request ${reservationId}</h1>
              <table role="presentation" style="width:100%;border-collapse:collapse">
                <tr><td style="padding:8px 0;font-weight:bold;width:100px">Name</td><td>${safeName}</td></tr>
                <tr><td style="padding:8px 0;font-weight:bold">Email</td><td>${safeEmail}</td></tr>
                <tr><td style="padding:8px 0;font-weight:bold">Phone</td><td>${safePhone}</td></tr>
                <tr><td style="padding:8px 0;font-weight:bold">Date</td><td>${safeDate}</td></tr>
                <tr><td style="padding:8px 0;font-weight:bold">Time</td><td>${safeTime}</td></tr>
                <tr><td style="padding:8px 0;font-weight:bold">Guests</td><td>${guests}</td></tr>
                <tr><td style="padding:8px 0;font-weight:bold">Zone</td><td>${safeZone}</td></tr>
                <tr><td style="padding:8px 0;font-weight:bold">Pre-order</td><td>${escapeHtml(preorderText)}</td></tr>
              </table>
              <div style="margin-top:28px">
                <a href="${confirmUrl}" style="display:block;width:100%;box-sizing:border-box;margin-bottom:10px;padding:15px 18px;border-radius:999px;background:#1784bc;color:#fff;text-align:center;text-decoration:none;font-weight:bold">Confirm Reservation</a>
                <a href="${rejectUrl}" style="display:block;width:100%;box-sizing:border-box;padding:15px 18px;border-radius:999px;border:2px solid #1784bc;color:#1784bc;text-align:center;text-decoration:none;font-weight:bold">Reject Reservation</a>
              </div>
              <p style="margin-top:24px;color:#5a7380;font-size:12px">These signed links expire after 48 hours. This prototype has no persistent reservation state.</p>
            </div>
          </body>
        </html>
      `;
      replyTo = email.trim();
    } else {
      const name = data.name;
      const email = data.email;
      const subject = data.subject;
      const message = data.message;

      if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof subject !== "string" ||
        typeof message !== "string" ||
        name.trim().length < 1 ||
        email.trim().length > 254 ||
        subject.trim().length < 1 ||
        message.trim().length < 1
      ) {
        return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return NextResponse.json({ error: "Invalid email" }, { status: 400 });
      }

      console.info("[mail] Contact form submission received");
      const safeName = escapeHtml(name.trim());
      const safeEmail = escapeHtml(email.trim());
      const safeSubject = escapeHtml(subject.trim());
      const safeMessage = escapeHtml(message.trim()).replaceAll("\n", "<br>");

      replyTo = email.trim();
      mailSubject = `Website contact: ${subject.trim()}`;
      text =
        `Name: ${name.trim()}\nEmail: ${email.trim()}\n` +
        `Subject: ${subject.trim()}\n\n${message.trim()}`;
      html = `
        <div style="font-family:Arial,sans-serif;color:#0d2a3c;max-width:640px">
          <h2 style="margin-bottom:20px">New Proper Pizza website message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border:0;border-top:1px solid #dceaf1;margin:20px 0">
          <p style="white-space:normal">${safeMessage}</p>
        </div>
      `;
    }

    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || smtpUser,
      to: receiver,
      replyTo,
      subject: mailSubject,
      text,
      html,
    });

    const accepted = Array.isArray(info.accepted)
      ? info.accepted.map(String)
      : [];
    const rejected = Array.isArray(info.rejected)
      ? info.rejected.map(String)
      : [];

    if (!accepted.includes(receiver) && accepted.length === 0) {
      console.error("[mail] DELIVERY ERROR: Gmail accepted no recipients", {
        rejected,
        messageId: info.messageId,
      });
      return NextResponse.json(
        { error: "Mail recipient was rejected" },
        { status: 502 }
      );
    }

    console.info("[mail] DELIVERY SUCCESS", {
      type,
      from: process.env.MAIL_FROM || smtpUser,
      recipient: receiver,
      replyTo: replyTo || null,
      accepted,
      rejected,
      messageId: info.messageId,
      smtpResponse: info.response,
      timestamp: new Date().toISOString(),
    });
    return NextResponse.json({
      ok: true,
      messageId: info.messageId,
      accepted,
    });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown SMTP error";
    console.error(`[mail] Message delivery failed: ${reason}`);
    return NextResponse.json({ error: "Mail service unavailable" }, { status: 502 });
  }
}
