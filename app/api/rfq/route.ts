import { NextResponse } from "next/server";
import {
  ALLOWED_BOQ_TYPES,
  MAX_BOQ_BYTES,
  insertRfqSubmission,
  sanitizeFileName,
  uploadBoqFile,
} from "@/lib/supabase-rfq";

function makeReferenceCode(now: Date): string {
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const rand = crypto.randomUUID().replace(/-/g, "").slice(0, 5).toUpperCase();
  return `NE-${yyyy}${mm}${dd}-${rand}`;
}

function readText(form: FormData, key: string): string {
  const val = form.get(key);
  return typeof val === "string" ? val.trim() : "";
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid form submission." },
      { status: 400 }
    );
  }

  // Honeypot field: silently pretend success for bots.
  if (readText(form, "website")) {
    const now = new Date();
    return NextResponse.json({
      ok: true,
      referenceCode: makeReferenceCode(now),
      submittedAt: now.toISOString(),
      boqAttached: false,
      boqFileName: "",
    });
  }

  const fullName = readText(form, "name");
  const organization = readText(form, "organization");
  const email = readText(form, "email");
  const phone = readText(form, "phone");
  const service = readText(form, "service");
  const urgency = readText(form, "urgency");
  const budget = readText(form, "budget");
  const details = readText(form, "details");

  const fieldErrors: Record<string, string> = {};
  if (!fullName) fieldErrors.name = "Enter your full name.";
  if (!organization) fieldErrors.org = "Enter your organisation name.";
  if (!email) fieldErrors.email = "Enter your business email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    fieldErrors.email = "Enter a valid email address, like name@company.com.";
  }
  if (!phone) fieldErrors.phone = "Enter a direct phone number.";
  else if (!/^[+0-9\s\-()]{8,18}$/.test(phone)) {
    fieldErrors.phone = "Enter a valid phone number with 8 to 15 digits.";
  }
  if (!service) fieldErrors.service = "Select a service requirement.";
  if (!urgency) fieldErrors.urgency = "Select your delivery urgency.";
  if (details.length > 5000) {
    fieldErrors.details = "Keep requirement details under 5,000 characters.";
  }

  const rawFile = form.get("boq");
  const file = rawFile instanceof File && rawFile.size > 0 ? rawFile : null;
  let ext = "";
  let mimeType = "";

  if (file) {
    ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    mimeType = ALLOWED_BOQ_TYPES[ext] ?? "";
    if (!mimeType) {
      fieldErrors.file = "Use a PDF, XLSX or DOCX file.";
    } else if (file.size > MAX_BOQ_BYTES) {
      fieldErrors.file = "File is larger than 15 MB. Send it to our email instead.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Please check the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  const now = new Date();
  const referenceCode = makeReferenceCode(now);
  let boqStoragePath: string | null = null;
  let boqFileName: string | null = null;
  let boqFileSize: number | null = null;
  let boqMimeType: string | null = null;

  try {
    if (file) {
      const monthFolder = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(
        2,
        "0"
      )}`;
      const safeName = sanitizeFileName(file.name);
      const uniqueKey = crypto.randomUUID().slice(0, 8);
      boqStoragePath = `${monthFolder}/${referenceCode}/${uniqueKey}-${safeName}`;
      await uploadBoqFile(boqStoragePath, file, mimeType);
      boqFileName = file.name.slice(0, 255);
      boqFileSize = file.size;
      boqMimeType = mimeType;
    }

    await insertRfqSubmission({
      reference_code: referenceCode,
      full_name: fullName.slice(0, 160),
      organization: organization.slice(0, 200),
      email: email.slice(0, 254),
      phone: phone.slice(0, 30),
      service: service.slice(0, 160),
      urgency: urgency.slice(0, 120),
      budget_range: budget ? budget.slice(0, 120) : null,
      details: details ? details.slice(0, 5000) : null,
      boq_storage_path: boqStoragePath,
      boq_file_name: boqFileName,
      boq_file_size: boqFileSize,
      boq_mime_type: boqMimeType,
      status: "new",
      source: "website_rfq",
    });
  } catch (err) {
    console.error("[api/rfq]", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not submit your RFQ right now. Please try again or email info.narayanaa@gmail.com directly.",
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      referenceCode,
      submittedAt: now.toISOString(),
      boqAttached: Boolean(boqStoragePath),
      boqFileName: boqFileName ?? "",
    },
    { status: 201 }
  );
}
