import { NextResponse } from "next/server";
import { sendInquiry } from "@/lib/email";
import { validateAll, type Inquiry } from "@/lib/inquiry";

export const runtime = "nodejs";

const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: Partial<Inquiry>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (body.hp) return NextResponse.json({ ok: true, mode: "email" }); // bot: pretend success silently

  const d: Inquiry = {
    name: String(body.name ?? "").slice(0, 200),
    email: String(body.email ?? "").slice(0, 200),
    company: String(body.company ?? "").slice(0, 200),
    website: String(body.website ?? "").slice(0, 300),
    country: String(body.country ?? "").slice(0, 100),
    services: Array.isArray(body.services) ? body.services.map(String).slice(0, 12) : [],
    details: String(body.details ?? "").slice(0, 5000),
    objectives: String(body.objectives ?? "").slice(0, 3000),
    assets: String(body.assets ?? "").slice(0, 200),
    budget: String(body.budget ?? "").slice(0, 100),
    timeline: String(body.timeline ?? "").slice(0, 100),
  };
  const errors = validateAll(d);
  if (Object.keys(errors).length) return NextResponse.json({ error: "Please check the highlighted fields.", errors }, { status: 422 });

  const result = await sendInquiry(d);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: result.status });
  return NextResponse.json({ ok: true, mode: result.mode });
}
