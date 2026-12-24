import "server-only";
// Đổi tên, thêm, bớt, lồng trường tùy ý. Biến: customer_name, phone, interest, preferred_time,
// source, landing_page_url, created_at, registration_code, utm_source, utm_medium, utm_campaign, referrer
const DEFAULT_TEMPLATE = {
  event: "new_customer_registration",
  event_type: "ceragem_experience",
  registration_code: "{{registration_code}}",
  customer: { name: "{{customer_name}}", phone: "{{phone}}", interest: "{{interest}}", preferred_time: "{{preferred_time}}" },
  source: { website: "Ceragem Nha Trang", landing_page: "{{landing_page_url}}", utm_source: "{{utm_source}}", utm_medium: "{{utm_medium}}", utm_campaign: "{{utm_campaign}}", referrer: "{{referrer}}" },
  created_at: "{{created_at}}",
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
