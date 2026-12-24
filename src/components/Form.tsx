"use client";
import { FormEvent, useRef, useState } from "react";
import { INTERESTS, TIMES } from "@/config/site";

const field = "mt-1 w-full rounded-lg border border-slate-400 bg-white p-3 text-lg";
export default function Form() {
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string }>();
  const lock = useRef(false);
  const sid = useRef("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    lock.current = true; setBusy(true); setMsg(undefined);
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form));
    const q = new URLSearchParams(location.search);
    sid.current ||= crypto.randomUUID(); // giữ nguyên khi gửi lại
    try {
      const r = await fetch("/api/register", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(58000),
        body: JSON.stringify({ ...d, consent: d.consent === "on", submission_id: sid.current,
          landing_page_url: location.origin + location.pathname, referrer: document.referrer,
          utm_source: q.get("utm_source"), utm_medium: q.get("utm_medium"), utm_campaign: q.get("utm_campaign") }),
      });
      const j = await r.json();
      if (j.ok) { form.reset(); sid.current = ""; setMsg({ ok: true, text: `Đăng ký thành công. Mã của bạn: ${j.code}` }); }
      else setMsg({ ok: false, text: j.message });
    } catch { setMsg({ ok: false, text: "Chưa gửi được. Vui lòng kiểm tra mạng và bấm gửi lại." }); }
    lock.current = false; setBusy(false);
  }
  return (
    <form onSubmit={submit} onChange={() => { if (!lock.current) sid.current = ""; }} className="space-y-4 rounded-2xl bg-white p-5 text-slate-900">
      <label className="block">Họ và tên *<input name="customer_name" required minLength={2} autoComplete="name" className={field} /></label>
      <label className="block">Số điện thoại *<input name="phone" type="tel" required autoComplete="tel" pattern="(\+?84|0)[0-9 .]{9,12}" className={field} /></label>
      {([["interest", "Vấn đề quan tâm", INTERESTS], ["preferred_time", "Thời gian mong muốn", TIMES]] as const).map(([n, label, list]) => (
        <label key={n} className="block">{label}<select name={n} className={field}>{list.map((o) => <option key={o}>{o}</option>)}</select></label>
      ))}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <label className="flex gap-3 text-base"><input type="checkbox" name="consent" required className="size-5 shrink-0" />
        <span>Tôi đồng ý để trung tâm liên hệ theo <a href="/chinh-sach" className="underline">chính sách bảo mật</a>.</span></label>
      <button disabled={busy} className="btn w-full disabled:opacity-60">{busy ? "Đang gửi..." : "Đăng ký trải nghiệm miễn phí"}</button>
      <p role="status" className={msg?.ok ? "font-semibold text-green-800" : "text-red-700"}>{msg?.text}</p>
    </form>
  );
}
