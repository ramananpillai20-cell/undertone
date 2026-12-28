import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const trait = z.enum(["warm", "cool", "light", "dark", "bright", "muted"]);
const Body = z.object({ dominant: trait, secondary: trait, email: z.string().email().max(200) });

export const Route = createFileRoute("/api/order")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const body = Body.safeParse(await request.json().catch(() => null));
        if (!body.success) return Response.json({ error: "invalid_request" }, { status: 400 });
        try {
          const { createOrder } = await import("@/lib/undertone/payments.server");
          return Response.json(await createOrder(body.data));
        } catch (e) {
          console.error("[order]", e);
          return Response.json({ error: "payment_unavailable" }, { status: 502 });
        }
      },
    },
  },
});
