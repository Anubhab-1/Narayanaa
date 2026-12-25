export const BOQ_BUCKET = "rfq-boq-uploads";
export const MAX_BOQ_BYTES = 15 * 1024 * 1024;

export const ALLOWED_BOQ_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

type SupabaseConfig = {
  url: string;
  key: string;
};

export function getSupabaseConfig(): SupabaseConfig {
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? "").replace(
    /\/+$/,
    ""
  );
  // Prefer a server-only secret key when configured; otherwise use the publishable key
  // backed by strict INSERT-only RLS policies on rfq_submissions & rfq-boq-uploads.
  const key =
    process.env.SUPABASE_SECRET_KEY ??
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    "";

  if (!url || !key) {
    throw new Error("Supabase environment variables are not configured.");
  }

  return { url, key };
}

function authHeaders(key: string): Record<string, string> {
  // Supabase publishable keys (sb_publishable_*) and secret keys (sb_secret_*) use `apikey`.
  // Legacy JWT keys also work with `Authorization: Bearer`.
  const headers: Record<string, string> = { apikey: key };
  if (!key.startsWith("sb_")) {
    headers.Authorization = `Bearer ${key}`;
  }
  return headers;
}

export function sanitizeFileName(name: string): string {
  const trimmed = name.trim().replace(/[^a-zA-Z0-9._-]+/g, "_");
  return trimmed.slice(0, 180) || "boq-file";
}

export async function uploadBoqFile(
  storagePath: string,
  file: File,
  mimeType: string
): Promise<void> {
  const { url, key } = getSupabaseConfig();
  const encodedPath = storagePath
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");

  const bytes = await file.arrayBuffer();
  const res = await fetch(`${url}/storage/v1/object/${BOQ_BUCKET}/${encodedPath}`, {
    method: "POST",
    headers: {
      ...authHeaders(key),
      "Content-Type": mimeType,
      "x-upsert": "false",
    },
    body: bytes,
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`BOQ upload failed (${res.status}): ${detail.slice(0, 240)}`);
  }
}

export type RfqInsertPayload = {
  reference_code: string;
  full_name: string;
  organization: string;
  email: string;
  phone: string;
  service: string;
  urgency: string;
  budget_range: string | null;
  details: string | null;
  boq_storage_path: string | null;
  boq_file_name: string | null;
  boq_file_size: number | null;
  boq_mime_type: string | null;
  status: "new";
  source: "website_rfq";
};

export async function insertRfqSubmission(payload: RfqInsertPayload): Promise<void> {
  const { url, key } = getSupabaseConfig();

  const res = await fetch(`${url}/rest/v1/rfq_submissions`, {
    method: "POST",
    headers: {
      ...authHeaders(key),
      "Content-Type": "application/json",
      // Strict INSERT-only RLS means anon cannot SELECT back the inserted row.
      Prefer: "return=minimal",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`RFQ save failed (${res.status}): ${detail.slice(0, 240)}`);
  }
}
