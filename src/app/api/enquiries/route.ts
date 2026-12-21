import { NextRequest, NextResponse } from "next/server";

const services = new Set(["General Consultation", "Dental Implants", "Cosmetic Dentistry", "Root Canal", "Teeth Whitening", "Braces & Aligners"]);
const methods = new Set(["whatsapp", "callback"]);
const doctors = new Set(["Any specialist (recommended)", "Dr. Monish", "Dr. Manu M. Das", "Dr. Aswani Anil", "Dr. Nikhil Julian", "Dr. Fouzia Ismail", "Dr. Mathew Jacob", "Dr. Layana Theodore"]);

function limited(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  const supabaseUrl = process.env.PARK_DENTAL_SUPABASE_URL;
  const serviceKey = process.env.PARK_DENTAL_SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({ error: "Enquiries are temporarily unavailable." }, { status: 503 });
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return NextResponse.json({ error: "Expected JSON." }, { status: 415 });
  }
  if (Number(request.headers.get("content-length") || 0) > 6000) {
    return NextResponse.json({ error: "Request too large." }, { status: 413 });
  }
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.nextUrl.host) {
    return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
  }
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (body.website) return NextResponse.json({ accepted: true });
  const name = limited(body.name, 100);
  const phone = limited(body.phone, 10);
  const service = limited(body.service, 80);
  const doctor = limited(body.doctor, 80);
  const method = limited(body.method, 16);
  const date = limited(body.date, 10);
  const time = limited(body.time, 60);
  const notes = limited(body.notes, 1000);
  if (name.length < 2 || !/^[0-9]{10}$/.test(phone) || !services.has(service) || !doctors.has(doctor) || !methods.has(method) || body.consent !== true || (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))) {
    return NextResponse.json({ error: "Please check the enquiry details and consent." }, { status: 400 });
  }
  const source = body.attribution && typeof body.attribution === "object" ? body.attribution as Record<string, unknown> : {};
  const record = {
    patient_name: name,
    patient_phone: phone,
    service,
    preferred_doctor: doctor,
    preferred_date: date || null,
    preferred_time: time || null,
    patient_notes: notes || null,
    contact_method: method,
    gclid: limited(source.gclid, 150) || null,
    utm_source: limited(source.utm_source, 100) || null,
    utm_medium: limited(source.utm_medium, 100) || null,
    utm_campaign: limited(source.utm_campaign, 100) || null,
  };
  try {
    const result = await fetch(`${supabaseUrl}/rest/v1/enquiries`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(record),
      cache: "no-store",
    });
    if (!result.ok) throw new Error("Storage failed");
    const rows = await result.json() as Array<{ id: string }>;
    return NextResponse.json({ accepted: true, id: rows[0]?.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We could not save your enquiry. Please use WhatsApp or call the clinic." }, { status: 503 });
  }
}
