import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LegalContainer from "@/components/LegalContainer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Quotation terms, delivery timelines, payment and vendor terms for orders placed with Narayanaa Enterprise.",
  alternates: { canonical: "/terms-of-service" },
};

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero
        eyebrow="Trust & Governance"
        title="Terms of Service"
        description="Standard business terms for quotations, orders, delivery and vendor engagement with Narayanaa Enterprise."
      />
      <LegalContainer>
        <p>
          These terms apply to quotations and supply orders handled by Narayanaa Enterprise,
          Rajpur, Sonarpur, South 24 Parganas, West Bengal 700149, India. Last updated:
          December 2026. Specific orders may carry written terms in the quotation or
          purchase order that take priority over this page.
        </p>

        <h2>1. Quotations</h2>
        <ul>
          <li>Quotations are itemised and valid for the period stated on the quote.</li>
          <li>Prices depend on quantity, material specification, artwork readiness and delivery location.</li>
          <li>Taxes are shown as applicable under GSTIN {site.gstin}.</li>
          <li>Quotes for custom merchandise or fabrication are subject to sample or mockup approval.</li>
        </ul>

        <h2>2. Order confirmation</h2>
        <p>
          An order is confirmed when we receive a written purchase order or email
          confirmation, approved artwork or sample sign-off, and the advance payment agreed
          in the quotation.
        </p>

        <h2>3. Delivery timelines</h2>
        <ul>
          <li>Standard custom merchandise is usually delivered in 7 to 14 business days, based on specification.</li>
          <li>Fast-track delivery is offered for urgent onboarding or event setups, based on stock and artwork sign-off.</li>
          <li>Timelines start from the date of artwork approval and advance payment, whichever is later.</li>
          <li>Delays caused by weather, transport disruption or events outside our control are communicated promptly.</li>
        </ul>

        <h2>4. Proofs, samples and approval</h2>
        <p>
          We share digital mockups or physical samples before full production. Once you
          approve a proof or sample, production follows that approved version. Minor colour
          variation can occur between screen displays and printed or manufactured items.
        </p>

        <h2>5. Recurring supply contracts</h2>
        <p>
          Monthly or scheduled supply contracts list items, agreed rates, delivery points and
          replenishment frequency. Consumption beyond the agreed scope is quoted separately.
        </p>

        <h2>6. Payment and invoicing</h2>
        <p>
          We issue formal GST tax invoices. Payment terms are stated in the quotation.
          Statutory tax and e-way bill documents are shared with dispatch where applicable.
        </p>

        <h2>7. Returns and claims</h2>
        <p>
          Report shortages, transit damage or specification mismatch within 48 hours of
          delivery with photos. Verified issues are replaced or credited. Customised items
          are not returnable once approved and produced unless they do not match the
          approved sample.
        </p>

        <h2>8. Vendor onboarding</h2>
        <p>
          Corporate clients can request our GST certificate, PAN, bank details and other
          onboarding documents by emailing {site.email}.
        </p>

        <h2>9. Governing law</h2>
        <p>
          These terms are governed by the laws of India. Courts in West Bengal have
          jurisdiction over disputes.
        </p>

        <h2>10. Contact</h2>
        <p>
          Email: {site.email}. Phone: {site.phone}. Address: {site.address.full}.
        </p>
      </LegalContainer>
    </>
  );
}
