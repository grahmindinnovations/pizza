export const PHONE_QUERY = "(max-width: 760px)";

export function isPhone() {
  return typeof window !== "undefined" && window.matchMedia(PHONE_QUERY).matches;
}
