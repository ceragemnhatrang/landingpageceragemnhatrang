import type { Metadata } from "next";
import { SITE } from "@/config/site";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.SITE_URL),
  title: "Ceragem Nha Trang | Trải nghiệm Ceragem miễn phí tại Nha Trang",
  description: "Đau lưng, đau cổ vai gáy? Tìm hiểu cách chăm sóc cột sống và đăng ký trải nghiệm giường massage Ceragem miễn phí tại Ceragem Nha Trang.",
  keywords: ["đau lưng", "đau cổ vai gáy", "chăm sóc cột sống", "giường massage Ceragem", "Ceragem Nha Trang", "trải nghiệm Ceragem miễn phí Nha Trang"],
  openGraph: {
    locale: "vi_VN",
    type: "website",
    siteName: SITE.SITE_NAME,
    images: ["/images/2-giuong-ceragem.png"],
  },
  robots: { index: false, follow: false },
  metadataBase: new URL(SITE.SITE_URL),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="vi"><body>{children}</body></html>;
}
