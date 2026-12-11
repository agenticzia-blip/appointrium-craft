import {
  STUDENT_ENROLLMENT_SHEET_COLUMNS,
  toStudentEnrollmentSheetRow,
  type StudentEnrollmentPayload,
} from "../_shared/studentEnrollment.ts";

const SPREADSHEET_ID = "1OhhxT3zr90hVLnhOy_YR0qqKpEncFB23qqbC7V9sfX8";
const WEBHOOK_URL = "https://ziauddin121233.app.n8n.cloud/webhook/ziaishave$12000before8sep";
const SHEET_APPEND_URL = `https://connector-gateway.lovable.dev/google_sheets/v4/spreadsheets/${SPREADSHEET_ID}/values/Sheet1!A:N:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
const ALLOWED_ORIGINS = new Set([
  "https://appointrium-craft.lovable.app",
  "https://id-preview--ecfd72b7-27be-4672-b16b-84466ab2da34.lovable.app",
  "http://localhost:8080",
  "http://localhost:5173",
]);

const isStudentEnrollmentPayload = (value: unknown): value is StudentEnrollmentPayload => {
  if (!value || typeof value !== "object") return false;
  const payload = value as Record<string, unknown>;
  const stringFields = [
    "student_id",
    "username",
    "full_name",
    "phone_number",
    "email",
    "education",
    "current_city",
    "past_skills",
    "current_monthly_income",
    "goals",
    "income_goal",
    "free_hours",
    "plan",
    "submitted_at",
    "source",
  ] as const;

  if (!stringFields.every((field) => typeof payload[field] === "string")) return false;
  if (payload.source !== "student_enrollment_form" || payload.username !== payload.student_id) return false;
  if (!(payload.email as string).includes("@")) return false;

  return stringFields.every((field) => {
    const text = payload[field] as string;
    return text.trim().length > 0 && text.length <= (field === "goals" || field === "past_skills" ? 1000 : 255);
  });
};

const jsonResponse = (body: unknown, status: number, origin: string | null) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "Access-Control-Allow-Origin": origin ?? "*",
      "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Content-Type": "application/json",
      Vary: "Origin",
    },
  });

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("origin");
  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse({ error: "Origin is not allowed." }, 403, null);
  }

  if (request.method === "OPTIONS") return jsonResponse({}, 200, origin);
  if (request.method !== "POST") return jsonResponse({ error: "Method not allowed." }, 405, origin);

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "Request body must be valid JSON." }, 400, origin);
  }

  if (!isStudentEnrollmentPayload(payload)) {
    return jsonResponse({ error: "Student enrollment data is incomplete or invalid." }, 400, origin);
  }

  const lovableApiKey = Deno.env.get("LOVABLE_API_KEY");
  const googleSheetsApiKey = Deno.env.get("GOOGLE_SHEETS_API_KEY");
  if (!lovableApiKey || !googleSheetsApiKey) {
    console.error("Google Sheets connection credentials are not configured.");
    return jsonResponse({ error: "Google Sheets is not configured for enrollment submissions." }, 500, origin);
  }

  const columns = [...STUDENT_ENROLLMENT_SHEET_COLUMNS];
  const row = toStudentEnrollmentSheetRow(payload);
  if (columns.length !== row.length) {
    return jsonResponse({ error: "Student enrollment sheet columns do not match the submission." }, 500, origin);
  }

  try {
    const sheetResponse = await fetch(SHEET_APPEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${lovableApiKey}`,
        "X-Connection-Api-Key": googleSheetsApiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ majorDimension: "ROWS", values: [row] }),
    });

    if (!sheetResponse.ok) {
      const errorBody = await sheetResponse.text();
      console.error(`Google Sheets append failed [${sheetResponse.status}]: ${errorBody}`);
      return jsonResponse(
        { error: "Google Sheets could not save the enrollment.", status: sheetResponse.status, details: errorBody },
        sheetResponse.status,
        origin,
      );
    }

    let webhookDelivered = false;
    try {
      const webhookResponse = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      webhookDelivered = webhookResponse.ok;
      if (!webhookResponse.ok) {
        const errorBody = await webhookResponse.text();
        console.error(`Enrollment notification webhook failed [${webhookResponse.status}]: ${errorBody}`);
      }
    } catch (error) {
      console.error("Enrollment notification webhook could not be reached:", error);
    }

    return jsonResponse({ success: true, webhookDelivered }, 200, origin);
  } catch (error) {
    console.error("Student enrollment delivery failed:", error);
    return jsonResponse({ error: "Student enrollment delivery failed." }, 502, origin);
  }
});