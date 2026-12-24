// Cấu hình công khai (được phép xuất hiện ở trình duyệt)
export const SITE = {
  SITE_NAME: "Ceragem Nha Trang",
  SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  PHONE_NUMBER: process.env.NEXT_PUBLIC_PHONE_NUMBER || "",
  ZALO_URL: process.env.NEXT_PUBLIC_ZALO_URL || "",
  ADDRESS: process.env.NEXT_PUBLIC_ADDRESS || "",
  GOOGLE_MAPS_URL: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || "",
  SOURCE: "Landing Page Ceragem Nha Trang",
};
// Đặt ảnh thật vào public/images rồi điền đường dẫn, vd "/images/hero.jpg"
export const IMAGES = {
  hero: "/images/1-dau-lung-o-nguoi-gia.jpg", bed: "/images/2-giuong-ceragem.png",
  signs: ["/images/3-dau-vai-gay.jpg", "/images/4-dau-lung.png", "/images/5-kho-van-dong.jpg", "/images/6-mat-ngu.jpg"],
  gallery: ["/images/9-khong-gian-trai-nghiem.jpg", "/images/11-nhan-vien.jpg", "/images/12-khach-hang.jpg", "/images/14-khach-hang.jpg", "/images/15-khach-hang.jpg", "/images/8-hinh-anh-cua-hang.jpg" ],
};
export const INTERESTS = ["Đau lưng, thắt lưng", "Đau cổ, vai gáy", "Mỏi, cứng cột sống", "Thư giãn và chăm sóc sức khỏe"];
export const TIMES = ["Buổi sáng", "Buổi trưa", "Buổi chiều"];
