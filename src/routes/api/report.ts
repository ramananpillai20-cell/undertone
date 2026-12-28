import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const Body = z.object({
  orderId: z.string().regex(/^order_[A-Za-z0-9]{1,40}$/),
  paymentId: z
    .string()
    .regex(/^pay_[A-Za-z0-9]{1,40}$/)
    .optional(),
  signature: z
    .string()
    .regex(/^[a-f0-9]{64}$/)
    .optional(),
});

export const Route = createFileRoute("/api/report")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = Body.safeParse(await request.json().catch(() => null));
        if (!body.success) return Response.json({ error: "invalid_request" }, { status: 400 });
        const { orderId, paymentId, signature } = body.data;
        try {
          const { paidOrder } = await import("@/lib/undertone/payments.server");
          const { SEASONS, traitExplanation } = await import("@/lib/undertone/seasons.server");
          const notes = await paidOrder(
            orderId,
            paymentId && signature ? { paymentId, signature } : undefined,
          );
          const season = notes ? SEASONS[notes.season] : undefined;
          if (!notes || !season) return Response.json({ error: "not_paid" }, { status: 402 });
          return Response.json(
            { season, explanation: traitExplanation(notes.dominant, notes.secondary) },
            { headers: { "Cache-Control": "no-store" } },
          );
        } catch (e) {
          console.error("[report]", e);
          return Response.json({ error: "unavailable" }, { status: 502 });
        }
      },
    },
  },
});
