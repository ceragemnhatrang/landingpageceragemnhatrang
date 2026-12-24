import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { INTERESTS, TIMES, SITE } from "@/config/site";
import { WEBHOOK } from "@/config/webhook";
import { render } from "@/lib/template";

export const runtime = "nodejs";
export const maxDuration = 60;

// Giới hạn trong bộ nhớ: theo từng instance. Muốn chặt hơn: Vercel Firewall / Upstash.
const hits = new Map<string, number[]>();
const limited = (ip: string) => {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const list = (hits.get(ip) || []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
};
const fail = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });
const str = (v: unknown, max = 100) => String(v ?? "").trim().slice(0, max);

async function send(url: string, init: RequestInit, check?: (r: Response) => Promise<boolean>, tries = 2) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { ...init, cache: "no-store", signal: AbortSignal.timeout(8000) });
      if (check ? await check(r) : r.ok) return true;
      if (!check && r.status < 500 && r.status !== 429) return false; // 4xx: không thử lại ngay
    } catch {}
    if (i < tries - 1) await new Promise((s) => setTimeout(s, 800));
  }
  return false;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== host) return fail("Yêu cầu không hợp lệ.", 403);
  if (limited(req.headers.get("x-forwarded-for")?.split(",")[0] || "?")) return fail("Bạn gửi quá nhiều lần. Vui lòng thử lại sau ít phút.", 429);

  const raw = await req.text();
  let b: Record<string, unknown>;
  try {
    if (raw.length > 5000) throw 0;
    b = JSON.parse(raw);
    if (!b || typeof b !== "object") throw 0;
  } catch { return fail("Dữ liệu không hợp lệ.", 400); }

  const name = str(b.customer_name, 80);
  const phone = str(b.phone, 20).replace(/[\s.()-]/g, "").replace(/^\+?84/, "0");
  const interest = str(b.interest);
  const time = str(b.preferred_time);
  const id = str(b.submission_id, 64);
  if (b.website) return fail("Yêu cầu không hợp lệ.", 400); // honeypot
  if (name.length < 2 || !/^0\d{9}$/.test(phone)) return fail("Vui lòng nhập họ tên và số điện thoại 10 số.", 400);
  if (!INTERESTS.includes(interest) || !TIMES.includes(time) || !/^[\w-]{16,64}$/.test(id) || b.consent !== true) return fail("Vui lòng điền đầy đủ biểu mẫu.", 400);

  const code = "CRG-" + createHash("sha256").update(id).digest("hex").slice(0, 10).toUpperCase();
  const data: Record<string, string> = {
    registration_code: code, customer_name: name, phone, interest, preferred_time: time,
    source: SITE.SOURCE,
    landing_page_url: str(b.landing_page_url, 500),
    created_at: new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 19) + "+07:00",
    utm_source: str(b.utm_source), utm_medium: str(b.utm_medium), utm_campaign: str(b.utm_campaign),
    referrer: str(b.referrer, 500),
  };

  let cfg: ReturnType<typeof WEBHOOK>;
  try { cfg = WEBHOOK(); } catch {
    console.error("[register] WEBHOOK_HEADERS/TEMPLATE không phải JSON hợp lệ");
    return fail("Hệ thống đang được cấu hình. Vui lòng gọi hotline.", 503);
  }
  if (!cfg.GOOGLE_SCRIPT_URL || !cfg.GOOGLE_SCRIPT_SECRET) {
    console.error("[register] thiếu GOOGLE_SCRIPT_URL/SECRET");
    return fail("Hệ thống đăng ký chưa được cấu hình. Vui lòng gọi hotline.", 503);
  }
  const payload = JSON.stringify(render(cfg.WEBHOOK_PAYLOAD_TEMPLATE, data));
  let duplicate = false, previous = "", rowCode = code;
  const script = (body: object, tries = 2) => send(cfg.GOOGLE_SCRIPT_URL,
    { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ secret: cfg.GOOGLE_SCRIPT_SECRET, ...body }) },
    async (r) => {
      const j = await r.json();
      if (j.ok) { duplicate ||= !!j.duplicate; previous = j.webhook || previous; rowCode = j.code || rowCode; }
      return j.ok === true;
    }, tries);

  // 1. Google Sheets là nơi lưu chính: thất bại thì không báo thành công
  const saved = await script({ action: "save", data, payload });
  console.log(`[register] ${code} sheets=${saved ? "ok" : "fail"}`);
  if (!saved) return fail("Chưa lưu được đăng ký. Thông tin vẫn còn trên biểu mẫu, vui lòng bấm gửi lại.", 502);

  // 2. Webhook: lỗi không ảnh hưởng khách; Apps Script sẽ gửi lại
  if (!(duplicate && previous === "OK")) {
    let status = "NOT_CONFIGURED";
    if (cfg.WEBHOOK_URL) {
      const ok = await send(cfg.WEBHOOK_URL, {
        method: cfg.WEBHOOK_METHOD,
        headers: { "Content-Type": "application/json", "Idempotency-Key": rowCode, ...cfg.WEBHOOK_HEADERS },
        body: payload,
      });
      status = ok ? "OK" : "FAILED";
    }
    console.log(`[register] ${rowCode} webhook=${status}`);
    await script({ action: "status", code: rowCode, webhook: status }, 1);
  }
  return NextResponse.json({ ok: true, code: rowCode });
}
