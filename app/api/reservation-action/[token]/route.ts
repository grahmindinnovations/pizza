import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { verifyReservationActionToken } from "@/lib/reservationActions";

export const runtime = "nodejs";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ token: string }> }
) {
  const { token } = await context.params;
  const secret = process.env.RESERVATION_ACTION_SECRET;

  if (!secret) {
    return NextResponse.json(
      { error: "Reservation action configuration is missing" },
      { status: 503 }
    );
  }

  const payload = verifyReservationActionToken(token, secret);
  if (!payload) {
    return NextResponse.redirect(
      new URL("/reservation-action/result?status=invalid", request.url)
    );
  }

  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  if (!smtpUser || !smtpPass) {
    return NextResponse.json(
      { error: "Mail service unavailable" },
      { status: 503 }
    );
  }

  const confirmed = payload.action === "confirm";
  const safeName = escapeHtml(payload.name);
  const safeDate = escapeHtml(payload.date);
  const safeTime = escapeHtml(payload.time);
  const safeZone = escapeHtml(payload.zone);
  const safeCode = escapeHtml(payload.id);
  const subject = confirmed
    ? `Reservation confirmed - Proper Pizza (${payload.id})`
    : `Reservation update - Proper Pizza (${payload.id})`;

  const title = confirmed ? "Your table is confirmed" : "Your reservation could not be confirmed";
  const body = confirmed
    ? `
      <p>Thank you, <strong>${safeName}</strong>. We look forward to welcoming you.</p>
      <div style="margin:20px 0;padding:18px;border-radius:12px;background:#eef7fc">
        <p><strong>Date:</strong> ${safeDate}</p>
        <p><strong>Time:</strong> ${safeTime}</p>
        <p><strong>Guests:</strong> ${payload.guests}</p>
        <p><strong>Zone:</strong> ${safeZone}</p>
      </div>
      <p><strong>Reservation code:</strong> ${safeCode}</p>
      <p>Wilmersdorfer Str. 159, 10585 Berlin</p>
    `
    : `
      <p>Dear <strong>${safeName}</strong>, thank you for your reservation request.</p>
      <p>Unfortunately, we are unable to confirm a table for the selected date and time.</p>
      <p>Please contact us for another available option.</p>
      <p>Wilmersdorfer Str. 159, 10585 Berlin</p>
    `;

  const html = `
    <!doctype html>
    <html>
      <body style="margin:0;padding:24px;background:#eef7fc;font-family:Arial,sans-serif;color:#0d2a3c">
        <div style="max-width:640px;margin:auto;padding:32px;background:#fff;border-radius:20px">
          <h1 style="font-size:28px;margin:0 0 16px">${title}</h1>
          ${body}
        </div>
      </body>
    </html>
  `;

  const transporter = nodemailer.createTransport({
    service: process.env.SMTP_SERVICE || "gmail",
    auth: { user: smtpUser, pass: smtpPass.replace(/\s/g, "") },
  });

  try {
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || smtpUser,
      to: payload.email,
      subject,
      text: confirmed
        ? `Reservation confirmed (${payload.id}). Date: ${payload.date}, time: ${payload.time}, guests: ${payload.guests}, zone: ${payload.zone}.`
        : `Reservation rejected (${payload.id}). Please contact Proper Pizza for another option.`,
      html,
    });

    const accepted = Array.isArray(info.accepted)
      ? info.accepted.map(String)
      : [];
    if (!accepted.includes(payload.email) && accepted.length === 0) {
      console.error("[mail] DELIVERY ERROR: customer recipient was rejected", {
        rejected: info.rejected,
        messageId: info.messageId,
      });
      return NextResponse.redirect(
        new URL("/reservation-action/result?status=error", request.url)
      );
    }

    console.info("[mail] CUSTOMER DELIVERY SUCCESS", {
      action: payload.action,
      from: process.env.MAIL_FROM || smtpUser,
      recipient: payload.email,
      accepted,
      rejected: info.rejected,
      messageId: info.messageId,
      smtpResponse: info.response,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("[mail] Customer reservation response failed", error);
    return NextResponse.redirect(
      new URL("/reservation-action/result?status=error", request.url)
    );
  }

  console.info(
    confirmed
      ? `[mail] Reservation confirmed for ${payload.email}`
      : `[mail] Reservation rejected for ${payload.email}`
  );

  return NextResponse.redirect(
    new URL(
      `/reservation-action/result?status=${confirmed ? "confirmed" : "rejected"}`,
      request.url
    )
  );
}
