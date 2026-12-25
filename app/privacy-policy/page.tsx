import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LegalContainer from "@/components/LegalContainer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Narayanaa Enterprise collects, uses and protects the business contact details and documents you share through the RFQ portal and email.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Trust & Governance"
        title="Privacy Policy"
        description="This policy explains how Narayanaa Enterprise handles the information you share for quotations and vendor onboarding."
      />
      <LegalContainer>
        <p>
          This policy applies to enquiries, quotations and business communication handled by
          Narayanaa Enterprise, Rajpur, Sonarpur, South 24 Parganas, West Bengal 700149,
          India. Last updated: December 2026.
        </p>

        <h2>1. Information we collect</h2>
        <ul>
          <li>Contact details you submit: full name, organisation, business email and phone number.</li>
          <li>Requirement details: service type, urgency, budget range and written project notes.</li>
          <li>Documents you choose to share, such as BOQ files, artwork or brand guidelines.</li>
        </ul>

        <h2>2. How your RFQ form works</h2>
        <p>
          The RFQ form on this website runs in your browser. When you submit it, we prepare
          an email draft addressed to {site.email} with your details. The information is
          sent only when you press send in your own email application. The website does not
          store your form data on a server.
        </p>

        <h2>3. How we use information</h2>
        <ul>
          <li>To prepare itemised quotes, samples and delivery timelines.</li>
          <li>To complete vendor onboarding, billing and GST invoicing.</li>
          <li>To provide post-delivery support and replenishment updates.</li>
          <li>To meet legal, tax and accounting obligations.</li>
        </ul>

        <h2>4. Sharing of information</h2>
        <p>
          We do not sell your information. We share only the details needed to fulfil your
          order with production partners, courier or freight providers, and our accounting
          advisors. We may also share information where law requires it.
        </p>

        <h2>5. Document confidentiality</h2>
        <p>
          BOQ files, artwork, brand guidelines and pricing receive are treated as
          confidential business information. We use them only for your requirement and do
          not publish client names, logos or project details without written approval.
        </p>

        <h2>6. Data retention</h2>
        <p>
          Business records, invoices and tax documents are kept for the period required under
          Indian tax law. Enquiry correspondence is kept only as long as needed to support
          current and recurring business.
        </p>

        <h2>7. Your choices</h2>
        <p>
          You can request a copy, correction or removal of your business contact details by
          emailing {site.email}. You can also call {site.phone}.
        </p>

        <h2>8. Contact</h2>
        <p>
          Narayanaa Enterprise, {site.address.full}. Email: {site.email}. Phone:{" "}
          {site.phone}. GSTIN: {site.gstin}.
        </p>
      </LegalContainer>
    </>
  );
}
