import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "crypto";
export const key = "avior-session";
export const secret = process.env.ADMIN_PASSWORD || "";
export const sign = (expiry: string) =>
  createHmac("sha256", secret)
    .update("avior/" + expiry)
    .digest("hex");
export function authorized() {
  const [expiry, mac] = (cookies().get(key)?.value || "").split(".");
  return Boolean(
    secret &&
    Number(expiry) > Date.now() &&
    /^[0-9a-f]{64}$/.test(mac) &&
    timingSafeEqual(Buffer.from(mac), Buffer.from(sign(expiry))),
  );
}
export const failure = (
  message = "Connect the store database to save changes.",
  status = 503,
) => Response.json({ ok: false, message }, { status });
