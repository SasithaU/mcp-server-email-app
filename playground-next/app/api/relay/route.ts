import { NextResponse } from "next/server";

export async function GET() {
    const base = process.env.SERVER_BASE_URL!;
    const r = await fetch(`${base}/health`);
    const json = await r.json();
    return NextResponse.json(json, { status: r.status });
}

export async function POST(req: Request) {
    const base = process.env.SERVER_BASE_URL!;
    const body = await req.json();
    const path = body.path === "send-email" ? "/send-email" : "/chat";
    const r = await fetch(`${base}${path}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body.payload)
    });
    const json = await r.json();
    return NextResponse.json(json, { status: r.status });
}
