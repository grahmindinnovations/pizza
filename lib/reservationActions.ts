import { createHmac, timingSafeEqual } from "node:crypto";

export type ReservationAction = "confirm" | "reject";

export type ReservationActionPayload = {
  v: 1;
  id: string;
  action: ReservationAction;
  exp: number;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  zone: string;
  guests: number;
  preorder: string;
};

const encode = (value: object) =>
  Buffer.from(JSON.stringify(value), "utf8").toString("base64url");

const sign = (encodedPayload: string, secret: string) =>
  createHmac("sha256", secret).update(encodedPayload).digest("base64url");

export function createReservationActionToken(
  payload: Omit<ReservationActionPayload, "v" | "exp">,
  secret: string,
  ttlSeconds = 48 * 60 * 60
) {
  const fullPayload: ReservationActionPayload = {
    v: 1,
    ...payload,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encodedPayload = encode(fullPayload);
  return `${encodedPayload}.${sign(encodedPayload, secret)}`;
}

export function verifyReservationActionToken(
  token: string,
  secret: string
): ReservationActionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encodedPayload, signature] = parts;
  const expected = sign(encodedPayload, secret);

  const signatureBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);
  if (
    signatureBuffer.length !== expectedBuffer.length ||
    !timingSafeEqual(signatureBuffer, expectedBuffer)
  ) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as ReservationActionPayload;

    if (
      payload.v !== 1 ||
      (payload.action !== "confirm" && payload.action !== "reject") ||
      typeof payload.exp !== "number" ||
      payload.exp <= Math.floor(Date.now() / 1000)
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
