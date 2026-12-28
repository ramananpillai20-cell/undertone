import { createHmac, timingSafeEqual } from "node:crypto";
import { PRICE_PAISE, PRODUCT_ID } from "./pricing";
import { seasonFor } from "./scoring";
import type { Trait } from "./types";

const API = "https://api.razorpay.com/v1";

export type RazorpayOrder = {
  id: string;
  amount: number;
  currency: string;
  status: "created" | "attempted" | "paid";
  notes: Record<string, string> | [];
};

function keys() {
  const id = process.env.RAZORPAY_KEY_ID?.trim();
  const secret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!id || !secret) {
    throw new Error("RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET must be set");
  }
  return { id, secret };
}

async function call<T>(path: string, init?: RequestInit): Promise<T> {
  const { id, secret } = keys();
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    // Razorpay's error text never contains the secret, so it is safe to log.
    throw new Error(`Razorpay ${path} failed: ${res.status} ${(await res.text()).slice(0, 300)}`);
  }
  return (await res.json()) as T;
}

export async function createOrder(input: { dominant: Trait; secondary: Trait; email: string }) {
  const { id: keyId } = keys();
  const order = await call<RazorpayOrder>("/orders", {
    method: "POST",
    body: JSON.stringify({
      amount: PRICE_PAISE,
      currency: "INR",
      receipt: `ut_${Date.now()}`,
      payment: {
        capture: "automatic",
        capture_options: { automatic_expiry_period: 12, refund_speed: "normal" },
      },
      notes: {
        product: PRODUCT_ID,
        season: seasonFor(input.dominant, input.secondary),
        dominant: input.dominant,
        secondary: input.secondary,
        email: input.email,
      },
    }),
  });
  return { orderId: order.id, amount: order.amount, currency: order.currency, keyId };
}

export function signatureIsValid(orderId: string, paymentId: string, signature: string) {
  const expected = createHmac("sha256", keys().secret).update(`${orderId}|${paymentId}`).digest();
  const given = Buffer.from(signature, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** The order, if it was paid for this product. Otherwise null. */
export async function paidOrder(
  orderId: string,
  proof?: { paymentId: string; signature: string },
): Promise<Record<string, string> | null> {
  const order = await call<RazorpayOrder>(`/orders/${orderId}`);
  const notes = Array.isArray(order.notes) ? {} : order.notes;
  if (notes.product !== PRODUCT_ID) return null;
  // A valid signature proves payment a moment before Razorpay flips the order
  // to "paid". Without one (lost redirect, saved link), the status decides.
  const signed = !!proof && signatureIsValid(orderId, proof.paymentId, proof.signature);
  return signed || order.status === "paid" ? notes : null;
}
