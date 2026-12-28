import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policy-page";
import { PRICE_INR } from "@/lib/undertone/pricing";
import { BUSINESS_NAME, SUPPORT_EMAIL } from "@/lib/undertone/site";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [{ title: "Terms | Undertone" }] }),
  component: Page,
});

function Page() {
  return (
    <PolicyPage title="Terms of use">
      <p>Undertone is run by {BUSINESS_NAME}. By using it, you agree to these terms.</p>
      <p>
        The quiz is free. The full report is a digital product that costs ₹{PRICE_INR}, paid once.
        It opens in your browser right after payment. Nothing is shipped.
      </p>
      <p>
        Your result is style guidance based only on the answers you give. It is not a professional
        in-person color analysis, and we can't promise a particular outcome.
      </p>
      <p>Your report is for your own use. Please don't resell or republish it.</p>
      <p>Questions? Write to {SUPPORT_EMAIL}.</p>
    </PolicyPage>
  );
}
