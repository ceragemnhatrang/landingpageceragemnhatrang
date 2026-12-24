import { Activity, Armchair, BedDouble, Briefcase, CalendarHeart, Check, Dumbbell, Footprints, Moon, MapPin, Phone, MessageCircle, Scale, Smile, Stethoscope, RefreshCw, PersonStanding, Sofa, type LucideIcon } from "lucide-react";
import Form from "@/components/Form";
import { IMAGES, SITE } from "@/config/site";

type Item = [LucideIcon, string, string?];
const signs: Item[] = [
  [PersonStanding, "Đau cổ, vai gáy", "Cổ khó xoay, vai nặng sau nhiều giờ cúi hoặc ngồi."],
  [Activity, "Đau vùng thắt lưng", "Ê mỏi khi ngồi lâu, cúi người hoặc đứng dậy."],
  [Armchair, "Cứng lưng, khó vận động", "Sáng ngủ dậy thấy lưng cứng, cử động kém linh hoạt."],
  [Moon, "Mệt mỏi, khó ngủ", "Cơ thể khó thư giãn, ngủ không sâu."],
];
const causes: Item[] = [[Armchair, "Ngồi quá lâu"], [PersonStanding, "Sai tư thế"], [Sofa, "Ít vận động"], [Dumbbell, "Lao động quá sức"], [CalendarHeart, "Tuổi tác"], [Scale, "Thừa cân và căng thẳng"]];
const effects: Item[] = [[Armchair, "Sinh hoạt hằng ngày kém thoải mái"], [BedDouble, "Giấc ngủ bị ảnh hưởng"], [Briefcase, "Giảm hiệu suất công việc"], [Activity, "Hạn chế khả năng vận động"], [Smile, "Tinh thần và chất lượng cuộc sống đi xuống"]];
const habits: Item[] = [[Footprints, "Đi bộ và vận động mỗi ngày"], [RefreshCw, "Thay đổi tư thế thường xuyên"], [Dumbbell, "Tập luyện phù hợp"], [Scale, "Duy trì cân nặng hợp lý"], [Moon, "Ngủ đủ giấc"], [Stethoscope, "Đi khám khi có dấu hiệu bất thường"]];

const Photo = ({ src, alt, className = "aspect-[4/3]" }: { src: string; alt: string; className?: string }) =>
  src ? <img src={src} alt={alt} loading="lazy" className={`w-full rounded-xl object-cover ${className}`} />
    : <div className={`grid w-full place-items-center rounded-xl border-2 border-dashed border-sky-300 bg-sky-50 p-3 text-center text-base text-sky-900 ${className}`}>Ảnh: {alt}</div>;
const List = ({ items }: { items: Item[] }) => (
  <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">{items.map(([I, t]) => (
    <li key={t} className="flex items-center gap-4 border-t border-sky-200 py-5 font-semibold"><I className="size-8 shrink-0 text-sky-700" aria-hidden />{t}</li>))}</ul>
);
const CTA = ({ children = "Đăng ký trải nghiệm miễn phí" }) => <a href="#dang-ky" className="btn mt-6">{children}</a>;
const tel = SITE.PHONE_NUMBER && `tel:${SITE.PHONE_NUMBER}`;

export default function Page() {
  return (
    <main className="pb-20 md:pb-0">
      <header className="bg-gradient-to-b from-sky-100 to-green-50">
        <div className="wrap grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xl font-bold text-sky-800">CERAGEM NHA TRANG</p>
            <h1 className="text-3xl md:text-4xl">ĐAU LƯNG, MỎI CỔ VAI GÁY – ĐỪNG ĐỂ CỘT SỐNG BỊ BỎ QUÊN!</h1>
            <p className="mt-4">Ngồi lâu, ít vận động, sai tư thế và áp lực cuộc sống có thể khiến cột sống phải chịu đựng mỗi ngày.</p>
            <p className="mt-2">Hãy dành thời gian quan tâm và chăm sóc cơ thể của bạn.</p>
            <CTA />
          </div>
          <div className="grid gap-3">
            <Photo src={IMAGES.hero} alt="người trung niên đau lưng, mỏi vai gáy" />
            <Photo src={IMAGES.bed} alt="giường Ceragem Master V4" className="aspect-[16/7]" />
          </div>
        </div>
      </header>
      <section className="wrap">
        <h2>Bạn có đang gặp những dấu hiệu này?</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{signs.map(([I, t, d], i) => (
          <article key={t}><Photo src={IMAGES.signs[i]} alt={t} /><h3 className="mt-3 flex gap-2 font-bold"><I className="mt-1 size-6 shrink-0 text-sky-700" aria-hidden />{t}</h3><p className="text-base">{d}</p></article>))}</div>
      </section>
      <section className="bg-sky-50"><div className="wrap"><h2>Vì sao ngày càng nhiều người bị đau cột sống?</h2><List items={causes} /></div></section>
      <section className="wrap">
        <h2>Điều gì có thể xảy ra nếu bạn bỏ qua việc chăm sóc cột sống?</h2><List items={effects} />
        <p className="mt-6 rounded-xl bg-green-100 p-5 font-semibold">Đừng xem những cơn đau lặp đi lặp lại là chuyện bình thường. Hãy chủ động quan tâm đến sức khỏe cột sống mỗi ngày.</p>
      </section>
      <section className="bg-green-50"><div className="wrap"><h2>Bắt đầu chăm sóc cột sống từ những thói quen nhỏ</h2><List items={habits} /></div></section>
      <section className="wrap grid items-center gap-8 md:grid-cols-2">
        <div>
          <h2>TRẢI NGHIỆM CHĂM SÓC SỨC KHỎE HOÀN TOÀN MIỄN PHÍ TẠI CERAGEM NHA TRANG</h2>
          <ul className="space-y-2">{["Trải nghiệm thiết bị Ceragem", "Được nhân viên hướng dẫn sử dụng", "Tìm hiểu phương pháp chăm sóc và thư giãn cơ thể", "Được hướng dẫn thói quen tốt cho cột sống", "Không bắt buộc mua sản phẩm"].map((t) => (
            <li key={t} className="flex gap-3"><Check className="mt-1 size-6 shrink-0 text-green-700" aria-hidden />{t}</li>))}</ul>
          <CTA>Đặt lịch trải nghiệm ngay</CTA>
        </div>
        <Photo src={IMAGES.bed} alt="giường Ceragem Master V4" />
      </section>
      <section className="wrap">
        <h2>Hình ảnh tại trung tâm</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">{["Không gian trung tâm", "Giường Ceragem", "Khách hàng trải nghiệm", "Nhân viên hướng dẫn", "Hoạt động chăm sóc khách hàng"].map((t, i) => <Photo key={t} src={IMAGES.gallery[i]} alt={t} />)}</div>
      </section>
      <section id="dang-ky" className="bg-sky-900 text-white">
        <div className="wrap !max-w-2xl"><h2>ĐĂNG KÝ TRẢI NGHIỆM CHĂM SÓC SỨC KHỎE MIỄN PHÍ</h2><Form /></div>
      </section>
      <section className="wrap">
        <h2>Trung tâm Ceragem Nha Trang</h2>
        <p className="flex gap-3"><MapPin aria-hidden />{SITE.ADDRESS || "Địa chỉ đang cập nhật"}</p>
        <p className="flex gap-3"><Phone aria-hidden />{tel ? <a href={tel}>{SITE.PHONE_NUMBER}</a> : "Hotline đang cập nhật"}</p>
        {SITE.ZALO_URL && <p className="flex gap-3"><MessageCircle aria-hidden /><a href={SITE.ZALO_URL}>Nhắn Zalo</a></p>}
        {SITE.GOOGLE_MAPS_URL && <iframe src={SITE.GOOGLE_MAPS_URL} title="Bản đồ Ceragem Nha Trang" loading="lazy" className="mt-4 h-80 w-full rounded-xl border-0" />}
        <div><CTA /></div>
      </section>
      <footer className="bg-slate-100 text-base">
        <div className="wrap">
          <p className="text-2xl font-bold text-sky-800">CERAGEM</p>
          <p>Ceragem Nha Trang. {SITE.ADDRESS} {SITE.PHONE_NUMBER}</p>
          <p><a href="/chinh-sach" className="underline">Chính sách bảo mật</a> | <a href="/dieu-khoan" className="underline">Điều khoản sử dụng</a></p>
          <p className="mt-3 font-semibold">Lưu ý: Trải nghiệm thiết bị không thay thế khám và điều trị y khoa.</p>
        </div>
      </footer>
      <nav aria-label="Liên hệ nhanh" className="fixed inset-x-0 bottom-0 flex gap-2 border-t bg-white p-2 pb-[max(.5rem,env(safe-area-inset-bottom))] md:hidden">
        {tel && <a href={tel} className="btn !bg-sky-800 !px-4">Gọi</a>}
        {SITE.ZALO_URL && <a href={SITE.ZALO_URL} className="btn !bg-sky-600 !px-4">Zalo</a>}
        <a href="#dang-ky" className="btn flex-1">Đăng ký miễn phí</a>
      </nav>
    </main>
  );
}
