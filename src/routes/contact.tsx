import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policy-page";
import { BUSINESS_NAME, SUPPORT_EMAIL } from "@/lib/undertone/site";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact | Undertone" }] }),
  component: Page,
});

function Page() {
  return (
    <PolicyPage title="Contact">
      <p>Undertone is run by {BUSINESS_NAME}.</p>
      <p>
        Questions, payment trouble or a report that won't open? Write to{" "}
        <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>
          {SUPPORT_EMAIL}
        </a>{" "}
        from the email you used at checkout.
      </p>
    </PolicyPage>
  );
}
