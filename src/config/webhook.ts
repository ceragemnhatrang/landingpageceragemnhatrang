import "server-only";
// Đổi tên, thêm, bớt, lồng trường tùy ý. Biến: customer_name, phone, interest, preferred_time,
// source, landing_page_url, created_at, registration_code, utm_source, utm_medium, utm_campaign, referrer
const DEFAULT_TEMPLATE = {
  send_from_number: "84769992333",
  send_to_number: "{{phone}}",
  message: "Cảm ơn khách hàng {{customer_name}} vừa đăng ký trải nghiệm tại Ceragem."
};
const env = process.env;
export const WEBHOOK = () => ({
  GOOGLE_SCRIPT_URL: env.GOOGLE_SCRIPT_URL || "",
  GOOGLE_SCRIPT_SECRET: env.GOOGLE_SCRIPT_SECRET || "",
  WEBHOOK_URL: env.WEBHOOK_URL || "",
  WEBHOOK_METHOD: env.WEBHOOK_METHOD || "POST",
  WEBHOOK_HEADERS: JSON.parse(env.WEBHOOK_HEADERS || "{}") as Record<string, string>,
  WEBHOOK_PAYLOAD_TEMPLATE: (env.WEBHOOK_PAYLOAD_TEMPLATE ? JSON.parse(env.WEBHOOK_PAYLOAD_TEMPLATE) : DEFAULT_TEMPLATE) as unknown,
});
