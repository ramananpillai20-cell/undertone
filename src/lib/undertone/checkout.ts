import type { SeasonReport } from "./seasons.server";
import type { Trait } from "./types";

export type SavedOrder = {
  orderId: string;
  season: string;
  paymentId?: string;
  signature?: string;
};
export type FullReport = { season: SeasonReport; explanation: string };
export type ReportResult =
  { status: "ok"; report: FullReport } | { status: "not_paid" } | { status: "error" };

// localStorage, not sessionStorage: a buyer must not lose their report by
// closing the tab or coming back from a UPI app.
const KEY = "undertone.order.v1";

export function loadOrder(): SavedOrder | null {
  try {
    return JSON.parse(window.localStorage.getItem(KEY) ?? "null");
  } catch {
    return null;
  }
}

export function saveOrder(order: SavedOrder) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(order));
  } catch {
    // Private mode: the report link still carries the order id.
  }
}

export async function fetchReport(
  order: Pick<SavedOrder, "orderId" | "paymentId" | "signature">,
): Promise<ReportResult> {
  try {
    const res = await fetch("/api/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        orderId: order.orderId,
        paymentId: order.paymentId,
        signature: order.signature,
      }),
    });
    if (res.ok) return { status: "ok", report: (await res.json()) as FullReport };
    return { status: res.status === 402 || res.status === 400 ? "not_paid" : "error" };
  } catch {
    return { status: "error" };
  }
}

type CheckoutSuccess = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};
type RazorpayCtor = new (options: Record<string, unknown>) => { open: () => void };

let scriptPromise: Promise<void> | null = null;
function loadScript(): Promise<void> {
  scriptPromise ??= new Promise<void>((resolve, reject) => {
    const el = document.createElement("script");
    el.src = "https://checkout.razorpay.com/v1/checkout.js";
    el.onload = () => resolve();
    el.onerror = () => {
      scriptPromise = null;
      el.remove();
      reject(new Error("checkout script failed to load"));
    };
    document.head.appendChild(el);
  });
  return scriptPromise;
}

/** Opens Razorpay. Resolves with the paid order, or null if the buyer closed it. */
export async function pay(input: {
  email: string;
  season: string;
  dominant: Trait;
  secondary: Trait;
}): Promise<SavedOrder | null> {
  const [res] = await Promise.all([
    fetch("/api/order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: input.email,
        dominant: input.dominant,
        secondary: input.secondary,
      }),
    }),
    loadScript(),
  ]);
  if (!res.ok) throw new Error("order failed");
  const order = (await res.json()) as {
    orderId: string;
    amount: number;
    currency: string;
    keyId: string;
  };
  const saved: SavedOrder = { orderId: order.orderId, season: input.season };
  // Saved before paying, so a payment whose redirect gets lost can be recovered.
  saveOrder(saved);

  const Razorpay = (window as unknown as { Razorpay: RazorpayCtor }).Razorpay;
  return new Promise((resolve) => {
    new Razorpay({
      key: order.keyId,
      order_id: order.orderId,
      amount: order.amount,
      currency: order.currency,
      name: "Undertone",
      description: "Full colour report",
      prefill: { email: input.email },
      theme: { color: "#b96a3d" },
      handler: (r: CheckoutSuccess) => {
        const done = {
          ...saved,
          paymentId: r.razorpay_payment_id,
          signature: r.razorpay_signature,
        };
        saveOrder(done);
        resolve(done);
      },
      modal: { ondismiss: () => resolve(null) },
    }).open();
  });
}
