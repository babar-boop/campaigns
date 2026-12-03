import { NextRequest, NextResponse } from "next/server";

const CRM_ENDPOINT = "https://crm.fsadvisory.ae/api/webhooks/leads";

export async function POST(req: NextRequest) {
  try {
    const token = req.nextUrl.searchParams.get("token") || "";
    const body = await req.text();
    const authHeader =
      req.headers.get("authorization") || (token ? `Bearer ${token}` : "");

    const targetUrl = token
      ? `${CRM_ENDPOINT}?token=${encodeURIComponent(token)}`
      : CRM_ENDPOINT;

    const upstream = await fetch(targetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(authHeader ? { Authorization: authHeader } : {}),
      },
      body,
    });

    const text = await upstream.text();
    return new NextResponse(text, {
      status: upstream.status,
      headers: {
        "Content-Type":
          upstream.headers.get("content-type") || "application/json",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Proxy error" },
      { status: 500 }
    );
  }
}
