// Chỉ thay chuỗi {{biến}} trong JSON đã parse: không eval, dữ liệu khách không phá được cấu trúc
export function render(t: unknown, data: Record<string, string>): unknown {
  if (typeof t === "string") return t.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, k) => (Object.hasOwn(data, k) ? data[k] : ""));
  if (Array.isArray(t)) return t.map((v) => render(v, data));
  if (t && typeof t === "object") return Object.fromEntries(Object.entries(t).map(([k, v]) => [k, render(v, data)]));
  return t;
}
