import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reservation action · Proper Pizza",
  robots: { index: false, follow: false },
};

export default async function ReservationActionResult({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const confirmed = status === "confirmed";
  const rejected = status === "rejected";
  const title = confirmed
    ? "Reservation confirmed"
    : rejected
      ? "Reservation rejected"
      : "Reservation action";
  const copy = confirmed
    ? "The customer has been sent a confirmation email."
    : rejected
      ? "The customer has been sent a polite rejection email."
      : "This reservation action could not be completed.";

  return (
    <main className="reservation-result">
      <div className={`reservation-result-card ${confirmed ? "confirmed" : rejected ? "rejected" : ""}`}>
        <img src="/images/brand/logo.svg" alt="Proper Pizza" width={72} height={72} />
        <p className="reservation-result-kicker">Proper Pizza · Berlin</p>
        <h1>{title}</h1>
        <p>{copy}</p>
        <p className="reservation-result-note">
          This prototype does not store reservation state. Reopening the original email button can repeat the action.
        </p>
      </div>
    </main>
  );
}
