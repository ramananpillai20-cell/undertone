import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policy-page";
import { PRICE_INR } from "@/lib/undertone/pricing";
import { BUSINESS_NAME } from "@/lib/undertone/site";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "About | Undertone" }] }),
  component: Page,
});

function Page() {
  return (
    <PolicyPage title="About Undertone">
      <p>
        Undertone is an online color analysis quiz built for Indian skin tones, run by{" "}
        {BUSINESS_NAME}.
      </p>
      <p>
        Answer a few questions about your skin, hair, eyes and the colors you wear, and we match you
        to one of 12 color seasons.
      </p>
      <p>
        The quiz is free. The full report costs ₹{PRICE_INR}, paid once, and covers your palette,
        best neutral, statement color, best metal, colors to avoid and a styling note.
      </p>
    </PolicyPage>
  );
}
