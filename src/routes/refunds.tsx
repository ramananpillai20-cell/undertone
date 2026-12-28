import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policy-page";
import { SUPPORT_EMAIL } from "@/lib/undertone/site";

export const Route = createFileRoute("/refunds")({
  head: () => ({ meta: [{ title: "Refunds | Undertone" }] }),
  component: Page,
});

function Page() {
  return (
    <PolicyPage title="Refunds and cancellations">
      <p>
        If you were charged twice, or paid and your report didn't open, write to {SUPPORT_EMAIL}{" "}
        within 7 days of paying and we'll fix it or refund you in full.
      </p>
      <p>
        Because the report opens immediately, we don't offer refunds or cancellations for a change
        of mind once you've seen it.
      </p>
      <p>
        Approved refunds go back to your original payment method, usually in 5 to 7 working days.
      </p>
    </PolicyPage>
  );
}
