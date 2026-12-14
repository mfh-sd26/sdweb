import "server-only";
import { mkdir, appendFile } from "node:fs/promises";
import { join } from "node:path";
import type { Inquiry } from "./inquiry";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export type SendResult =
  | { ok: true; mode: "email" | "dev-file" }
  | { ok: false; status: number; error: string };

export const emailConfigured = () =>
  Boolean(process.env.RESEND_API_KEY && process.env.INQUIRY_TO_EMAIL && process.env.INQUIRY_FROM_EMAIL);

const rows = (d: Inquiry): [string, string][] => [
  ["Name", d.name], ["Email", d.email], ["Company", d.company], ["Website", d.website || "-"],
  ["Country", d.country], ["Services", d.services.join(", ")], ["Project", d.details],
  ["Objectives", d.objectives], ["Existing assets", d.assets], ["Budget", d.budget], ["Timeline", d.timeline],
];

export async function sendInquiry(d: Inquiry): Promise<SendResult> {
  if (emailConfigured()) {
    const html = `<h2>New project inquiry</h2><table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">${rows(d)
      .map(([k, v]) => `<tr><td style="vertical-align:top"><b>${k}</b></td><td style="white-space:pre-wrap">${esc(v)}</td></tr>`)
      .join("")}</table>`;
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.INQUIRY_FROM_EMAIL,
        to: [process.env.INQUIRY_TO_EMAIL],
        reply_to: d.email,
        subject: `New inquiry: ${d.company} - ${d.services.join(", ")}`,
        html,
        text: rows(d).map(([k, v]) => `${k}: ${v}`).join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return { ok: false, status: 502, error: "We couldn't send your inquiry. Please try again or contact us directly." };
    }
    return { ok: true, mode: "email" };
  }

  // Development fallback: store locally, never in production.
  if (process.env.NODE_ENV !== "production") {
    const dir = join(process.cwd(), ".inquiries");
    await mkdir(dir, { recursive: true });
    await appendFile(join(dir, "inquiries.jsonl"), JSON.stringify({ at: new Date().toISOString(), ...d, hp: undefined }) + "\n");
    return { ok: true, mode: "dev-file" };
  }
  return { ok: false, status: 503, error: "The inquiry form isn't connected yet. Please contact the studio directly." };
}
