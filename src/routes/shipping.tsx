import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policy-page";
import { SUPPORT_EMAIL } from "@/lib/undertone/site";

export const Route = createFileRoute("/shipping")({
  head: () => ({ meta: [{ title: "Delivery | Undertone" }] }),
  component: Page,
});

function Page() {
  return (
    <PolicyPage title="Shipping and delivery">
      <p>Undertone reports are digital. Nothing is shipped, and there are no delivery charges.</p>
      <p>
        Your report opens in your browser right after payment. Bookmark that page to come back to
        it.
      </p>
      <p>
        If it doesn't open within a few minutes, write to {SUPPORT_EMAIL} from the email you used at
        checkout.
      </p>
    </PolicyPage>
  );
}
