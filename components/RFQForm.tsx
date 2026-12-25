"use client";

import { useId, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  MessageCircle,
  Paperclip,
  Phone,
  Upload,
} from "lucide-react";
import { budgetOptions, serviceOptions, site, urgencyOptions } from "@/lib/site";

type Values = {
  name: string;
  org: string;
  email: string;
  phone: string;
  service: string;
  urgency: string;
  budget: string;
  details: string;
};

type Errors = Partial<Record<keyof Values | "file", string>>;

const initialValues: Values = {
  name: "",
  org: "",
  email: "",
  phone: "",
  service: "",
  urgency: "",
  budget: "",
  details: "",
};

const ALLOWED = ["pdf", "xlsx", "docx"];
const MAX_BYTES = 15 * 1024 * 1024;

function formatBytes(bytes: number) {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function RFQForm({ defaultService = "" }: { defaultService?: string }) {
  const uid = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<Values>({
    ...initialValues,
    service: serviceOptions.includes(defaultService) ? defaultService : "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState<{
    ref: string;
    time: string;
    mailto: string;
    fileName: string;
    boqAttached: boolean;
    email: string;
  } | null>(null);

  const update =
    (field: keyof Values) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const onFile = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setFileError("");
    if (!f) {
      setFile(null);
      return;
    }
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
    if (!ALLOWED.includes(ext)) {
      setFile(null);
      setFileError("Use a PDF, XLSX or DOCX file.");
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    if (f.size > MAX_BYTES) {
      setFile(null);
      setFileError("File is larger than 15 MB. Send it to our email instead.");
      if (fileRef.current) fileRef.current.value = "";
      return;
    }
    setFile(f);
    // Reserved for analytics event: boq_upload
  };

  const validate = (): Errors => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Enter your full name.";
    if (!values.org.trim()) next.org = "Enter your organisation name.";
    if (!values.email.trim()) next.email = "Enter your business email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
      next.email = "Enter a valid email address, like name@company.com.";
    if (!values.phone.trim()) next.phone = "Enter a direct phone number.";
    else if (!/^[+0-9\s\-()]{8,18}$/.test(values.phone.trim()))
      next.phone = "Enter a valid phone number with 8 to 15 digits.";
    if (!values.service) next.service = "Select a service requirement.";
    if (!values.urgency) next.urgency = "Select your delivery urgency.";
    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    const next = validate();
    if (fileError) next.file = fileError;
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = document.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", values.name.trim());
      formData.append("organization", values.org.trim());
      formData.append("email", values.email.trim());
      formData.append("phone", values.phone.trim());
      formData.append("service", values.service);
      formData.append("urgency", values.urgency);
      formData.append("budget", values.budget);
      formData.append("details", values.details.trim());
      formData.append("website", honeypot);
      if (file) {
        formData.append("boq", file);
      }

      const res = await fetch("/api/rfq", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        referenceCode?: string;
        submittedAt?: string;
        boqAttached?: boolean;
        boqFileName?: string;
        error?: string;
        fieldErrors?: Errors;
      };

      if (!res.ok || !data.ok || !data.referenceCode) {
        if (data.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          setErrors(data.fieldErrors);
        }
        setSubmitError(
          data.error ||
            `We could not submit your RFQ right now. Please try again or email ${site.email}.`
        );
        return;
      }

      const submittedDate = data.submittedAt ? new Date(data.submittedAt) : new Date();
      const time = submittedDate.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
        timeZone: "Asia/Kolkata",
      });

      const mailBody = [
        `RFQ Reference: ${data.referenceCode}`,
        `Submitted: ${time} (IST)`,
        "",
        `Name: ${values.name.trim()}`,
        `Organisation: ${values.org.trim()}`,
        `Email: ${values.email.trim()}`,
        `Phone: ${values.phone.trim()}`,
        `Service: ${values.service}`,
        `Urgency: ${values.urgency}`,
        `Budget / Quantity: ${values.budget || "Not specified"}`,
        `BOQ / Guidelines file: ${
          data.boqAttached ? `${data.boqFileName} (uploaded to portal)` : "Not attached"
        }`,
        "",
        "Requirement details:",
        values.details.trim() || "Not specified",
      ].join("\n");

      const mailto = `${site.emailHref}?subject=${encodeURIComponent(
        `RFQ ${data.referenceCode} — ${values.service} — ${values.org.trim()}`
      )}&body=${encodeURIComponent(mailBody)}`;

      setSubmitted({
        ref: data.referenceCode,
        time,
        mailto,
        fileName: data.boqFileName ?? "",
        boqAttached: Boolean(data.boqAttached),
        email: values.email.trim(),
      });
    } catch {
      setSubmitError(
        `Network error while submitting your RFQ. Please check your connection or email ${site.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setSubmitted(null);
    setValues(initialValues);
    setFile(null);
    setErrors({});
    setFileError("");
    setSubmitError("");
    setHoneypot("");
    if (fileRef.current) fileRef.current.value = "";
  };

  if (submitted) {
    return (
      <div className="rounded-[28px] border border-line bg-white p-6 shadow-card sm:p-8 lg:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold text-ink sm:text-3xl">
          Your RFQ has been received
        </h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
          Thank you. Your quotation request is saved with our team under reference{" "}
          <span className="font-mono font-bold text-ink">{submitted.ref}</span>. We will
          reply to <span className="font-semibold text-ink">{submitted.email}</span> with
          an itemised quote and delivery plan.
        </p>

        <dl className="mt-6 grid gap-3 rounded-2xl bg-canvas p-5 sm:grid-cols-2">
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              Reference
            </dt>
            <dd className="mt-1 font-display text-lg font-extrabold text-ink">
              {submitted.ref}
            </dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              Submitted (IST)
            </dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{submitted.time}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
              Reply to
            </dt>
            <dd className="mt-1 text-sm font-semibold text-ink">{submitted.email}</dd>
          </div>
          {submitted.boqAttached && submitted.fileName ? (
            <div className="sm:col-span-2">
              <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                BOQ file uploaded
              </dt>
              <dd className="mt-1 flex items-center gap-2 text-sm font-semibold text-emerald-800">
                <Paperclip className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                {submitted.fileName}
              </dd>
              <p className="mt-1 text-xs text-muted">
                Stored securely with your RFQ — no need to re-attach it.
              </p>
            </div>
          ) : null}
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp for urgent deadlines
          </a>
          <a href={submitted.mailto} className="btn-secondary">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Send a copy via email
          </a>
          <a href={site.phoneHref} className="btn-secondary">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {site.phone}
          </a>
        </div>

        <button
          type="button"
          onClick={reset}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark underline-offset-4 hover:underline"
        >
          Submit another request
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    );
  }

  const err = (field: keyof Values) => errors[field];
  const describedBy = (field: keyof Values, extra?: string) =>
    [err(field) ? `${uid}-${field}-err` : "", extra ?? ""].filter(Boolean).join(" ") ||
    undefined;

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-label="Request for quotation form"
      className="rounded-[28px] border border-line bg-white p-6 shadow-card sm:p-8 lg:p-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Enterprise RFQ Portal</p>
          <h3 className="mt-3 text-2xl font-extrabold text-ink sm:text-[1.75rem]">
            Request a Custom B2B Quotation
          </h3>
        </div>
        <p className="text-xs text-muted">
          Fields marked <span className="font-bold text-brand-dark">*</span> are required
        </p>
      </div>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted">
        Tell us what you need. Our team will send a structured, itemised proposal with
        material specs and delivery timelines.
      </p>

      {(Object.keys(errors).length > 0 || submitError) && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-brand-dark/30 bg-brand-soft px-4 py-3 text-sm font-semibold text-brand-dark"
        >
          {submitError || "Check the highlighted fields and try again."}
        </div>
      )}

      {/* Hidden honeypot field for spam protection */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="sr-only"
      />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className="field-label">
            Full Name <span className="text-brand-dark">*</span>
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={update("name")}
            aria-invalid={err("name") ? "true" : undefined}
            aria-describedby={describedBy("name")}
            className="field-input"
            placeholder="Your full name"
          />
          {err("name") && (
            <p id={`${uid}-name-err`} className="mt-1.5 text-xs font-semibold text-brand-dark">
              {err("name")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-org`} className="field-label">
            Organisation / Company <span className="text-brand-dark">*</span>
          </label>
          <input
            id={`${uid}-org`}
            name="organization"
            type="text"
            autoComplete="organization"
            required
            value={values.org}
            onChange={update("org")}
            aria-invalid={err("org") ? "true" : undefined}
            aria-describedby={describedBy("org")}
            className="field-input"
            placeholder="Company or institution name"
          />
          {err("org") && (
            <p id={`${uid}-org-err`} className="mt-1.5 text-xs font-semibold text-brand-dark">
              {err("org")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className="field-label">
            Business Email <span className="text-brand-dark">*</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={values.email}
            onChange={update("email")}
            aria-invalid={err("email") ? "true" : undefined}
            aria-describedby={describedBy("email")}
            className="field-input"
            placeholder="name@company.com"
          />
          {err("email") && (
            <p id={`${uid}-email-err`} className="mt-1.5 text-xs font-semibold text-brand-dark">
              {err("email")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className="field-label">
            Direct Phone Number <span className="text-brand-dark">*</span>
          </label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            value={values.phone}
            onChange={update("phone")}
            aria-invalid={err("phone") ? "true" : undefined}
            aria-describedby={describedBy("phone")}
            className="field-input"
            placeholder="+91 98XXX XXXXX"
          />
          {err("phone") && (
            <p id={`${uid}-phone-err`} className="mt-1.5 text-xs font-semibold text-brand-dark">
              {err("phone")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-service`} className="field-label">
            Service Requirement <span className="text-brand-dark">*</span>
          </label>
          <select
            id={`${uid}-service`}
            name="service"
            required
            value={values.service}
            onChange={update("service")}
            aria-invalid={err("service") ? "true" : undefined}
            aria-describedby={describedBy("service")}
            className="field-input"
          >
            <option value="">Select a service</option>
            {serviceOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {err("service") && (
            <p id={`${uid}-service-err`} className="mt-1.5 text-xs font-semibold text-brand-dark">
              {err("service")}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${uid}-urgency`} className="field-label">
            Delivery Date / Urgency <span className="text-brand-dark">*</span>
          </label>
          <select
            id={`${uid}-urgency`}
            name="urgency"
            required
            value={values.urgency}
            onChange={update("urgency")}
            aria-invalid={err("urgency") ? "true" : undefined}
            aria-describedby={describedBy("urgency")}
            className="field-input"
          >
            <option value="">Select urgency</option>
            {urgencyOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          {err("urgency") && (
            <p id={`${uid}-urgency-err`} className="mt-1.5 text-xs font-semibold text-brand-dark">
              {err("urgency")}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-budget`} className="field-label">
            Estimated Quantity / Budget Range
          </label>
          <select
            id={`${uid}-budget`}
            name="budget"
            value={values.budget}
            onChange={update("budget")}
            className="field-input"
          >
            <option value="">Select a range (optional)</option>
            {budgetOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-file`} className="field-label">
            Attach BOQ / Brand Guidelines{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            ref={fileRef}
            id={`${uid}-file`}
            name="boq"
            type="file"
            accept=".pdf,.xlsx,.docx,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={onFile}
            aria-invalid={fileError ? "true" : undefined}
            aria-describedby={`${uid}-file-help${fileError ? ` ${uid}-file-err` : ""}`}
            className="sr-only"
          />
          <label
            htmlFor={`${uid}-file`}
            className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-4 py-6 text-center transition hover:border-brand-dark hover:bg-canvas ${
              fileError ? "border-brand-dark bg-brand-soft/50" : "border-ink/15 bg-canvas"
            }`}
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-dark shadow-sm">
              {file ? <FileText className="h-5 w-5" /> : <Upload className="h-5 w-5" />}
            </span>
            {file ? (
              <>
                <span className="text-sm font-bold text-ink">{file.name}</span>
                <span className="text-xs text-muted">
                  {formatBytes(file.size)} · Click to change file
                </span>
              </>
            ) : (
              <>
                <span className="text-sm font-bold text-ink">
                  Click to upload your BOQ or guidelines
                </span>
                <span className="text-xs text-muted">PDF, XLSX or DOCX · up to 15 MB</span>
              </>
            )}
          </label>
          {fileError ? (
            <p id={`${uid}-file-err`} className="mt-1.5 text-xs font-semibold text-brand-dark">
              {fileError}
            </p>
          ) : (
            <p id={`${uid}-file-help`} className="mt-1.5 text-xs text-muted">
              Uploaded securely to our RFQ portal with your quotation request.
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={`${uid}-details`} className="field-label">
            Project / Requirement Details{" "}
            <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id={`${uid}-details`}
            name="details"
            rows={4}
            value={values.details}
            onChange={update("details")}
            className="field-input resize-y"
            placeholder="Items, quantities, delivery location, deadline, artwork status..."
          />
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-75 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting RFQ...
            </>
          ) : (
            <>
              Submit RFQ &amp; Request Pricing
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-xs leading-relaxed text-muted sm:max-w-xs sm:text-right">
          Your details stay private. See our{" "}
          <Link href="/privacy-policy" className="font-semibold text-brand-dark underline-offset-2 hover:underline">
            privacy policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
