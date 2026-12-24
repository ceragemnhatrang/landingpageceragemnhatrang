# Landing page Ceragem Nha Trang

Cấu trúc: `src/app` (trang, API), `src/config` (cấu hình), `src/components`, `src/lib`, `apps-script`.

## 1. Google Sheets và Apps Script
1. Tạo Google Sheet mới (tab `DangKy` và tiêu đề cột được tạo tự động).
2. Tiện ích mở rộng > Apps Script, dán `apps-script/Code.gs`.
3. Project Settings > Script Properties: `SECRET` (chuỗi ngẫu nhiên dài), `WEBHOOK_URL`, `WEBHOOK_HEADERS` (JSON, có thể để trống).
4. Deploy > New deployment > Web app; Execute as: **Me**; Who has access: **Anyone**. Cấp quyền, sao chép URL `/exec`.
5. Triggers > Add trigger > `retryWebhooks`, time-driven, mỗi 10 phút.
Khi sửa script: Manage deployments > Edit > New version (URL giữ nguyên).

## 2. Cấu hình
`cp .env.example .env.local` rồi điền. `GOOGLE_SCRIPT_SECRET` phải trùng `SECRET`. Không đặt secret vào biến `NEXT_PUBLIC_`.

Webhook: đặt `WEBHOOK_URL`, `WEBHOOK_HEADERS={"Authorization":"Bearer ..."}`. Đổi JSON trong `src/config/webhook.ts` hoặc `WEBHOOK_PAYLOAD_TEMPLATE={"name":"{{customer_name}}","phone":"{{phone}}"}`.
Đổi URL webhook thì đổi **cả hai nơi** (Vercel và Script Properties).

Ảnh và logo: chép vào `public/images`, khai báo trong `src/config/site.ts`. Logo chính thức: thay chữ CERAGEM ở footer.

## 3. Chạy local
Node 20+: `npm install && npm run dev` rồi mở http://localhost:3000

## 4. Deploy Vercel
Đưa mã lên GitHub > Vercel > Add New Project > nhập toàn bộ biến trong Environment Variables > Deploy.
Đổi biến xong phải Redeploy.

## 5. Trạng thái và đối soát (cột Webhook)
`OK` đã gửi; `FAILED`/`PENDING` sẽ được gửi lại (tối đa 10 lần); `NOT_CONFIGURED` chưa có URL (muốn gửi bù: đổi thành `PENDING`).
Đủ 10 lần vẫn lỗi: sửa nguyên nhân rồi đặt cột "Số lần gửi lại" về 0.
Webhook có thể nhận lặp một đăng ký: CRM nên loại trùng theo header `Idempotency-Key`.
Giới hạn spam hiện theo từng instance; nếu bị spam, thêm Turnstile hoặc Vercel Firewall.

## 6. Kiểm tra sau khi cấu hình
1. Đăng ký thử trên điện thoại và máy tính, thêm `?utm_source=test`: Sheets có dòng mới, webhook nhận đúng JSON.
2. Đặt `WEBHOOK_URL` sai ở Vercel: khách vẫn thành công, cột ghi `FAILED`; trigger gửi lại bằng URL trong Script Properties.
3. Đặt `GOOGLE_SCRIPT_SECRET` sai: khách thấy lỗi, biểu mẫu giữ nguyên dữ liệu.
4. Bấm nút liên tục: chỉ có một dòng.
