import { NextResponse } from "next/server";

type ContactDetails = {
  name: string;
  email: string;
  company: string;
  type: string;
  budget: string;
  details: string;
  website: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const text = value.trim();
  return text.length > 0 && text.length <= maxLength ? text : null;
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).origin !== new URL(request.url).origin) {
        return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: "Request could not be verified." }, { status: 403 });
    }
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) {
    return NextResponse.json({ error: "Enquiry is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Please submit a valid enquiry." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return NextResponse.json({ error: "Please submit a valid enquiry." }, { status: 400 });
  }

  const details: ContactDetails = {
    name: readText(payload.name, 150) ?? "",
    email: readText(payload.email, 254) ?? "",
    company: typeof payload.company === "string" ? payload.company.trim().slice(0, 150) : "",
    type: readText(payload.type, 80) ?? "",
    budget: readText(payload.budget, 80) ?? "",
    details: readText(payload.details, 5000) ?? "",
    website: typeof payload.website === "string" ? payload.website.trim() : "",
  };

  if (details.website) {
    return NextResponse.json({ success: true });
  }

  if (
    !details.name ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email) ||
    !details.type ||
    !details.budget ||
    details.details.length < 20
  ) {
    return NextResponse.json(
      { error: "Please check the required enquiry fields." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to) {
    console.error("Contact form delivery is not configured.");
    return NextResponse.json(
      { error: "Enquiry delivery is temporarily unavailable. Please email hello@nishtratech.com." },
      { status: 503 },
    );
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: details.email,
        subject: "New project enquiry — Nishtra Tech",
        text: [
          `Name: ${details.name}`,
          `Email: ${details.email}`,
          `Company: ${details.company || "Not provided"}`,
          `Project type: ${details.type}`,
          `Budget range: ${details.budget}`,
          "",
          "Project details:",
          details.details,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Contact form delivery request failed.", error);
    return NextResponse.json(
      { error: "We could not deliver your enquiry. Please email hello@nishtratech.com." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error("Resend rejected a contact enquiry.", { status: response.status });
    return NextResponse.json(
      { error: "We could not deliver your enquiry. Please email hello@nishtratech.com." },
      { status: 502 },
    );
  }

  return NextResponse.json({ success: true });
}
