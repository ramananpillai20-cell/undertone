import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policy-page";
import { SUPPORT_EMAIL } from "@/lib/undertone/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [{ title: "Privacy | Undertone" }] }),
  component: Page,
});

function Page() {
  return (
    <PolicyPage title="Privacy">
      <p>
        When you finish the quiz, we save your result, whether you chose Woman or Man, your browser
        type and the page that sent you here. We don't save your name with it.
      </p>
      <p>
        If you buy a report, your email and result are stored with your order at Razorpay, which
        handles the payment. We never see or store your card or UPI details.
      </p>
      <p>
        Your answers and order number are also kept in your own browser so that your report can
        reopen. We don't sell your information.
      </p>
      <p>To see or delete what we hold about you, write to {SUPPORT_EMAIL}.</p>
    </PolicyPage>
  );
}
