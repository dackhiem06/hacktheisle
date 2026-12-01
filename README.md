# Hack The Isle - Static Landing Page (Christmas Sale 2026)

Trang web tĩnh thuần **HTML + CSS + JavaScript** (không phụ thuộc CDN hay bước build), sẵn sàng chạy trực tiếp hoặc deploy lên **GitHub Pages**.

## Cấu trúc thư mục

```text
.
├── index.html              # Giao diện chính & các modal
├── .nojekyll               # Tắt Jekyll để GitHub Pages phục vụ file tĩnh trực tiếp
├── assets/
│   └── images/
│       ├── hero-dino.jpg   # Ảnh nền khủng long Giáng Sinh ở Hero Banner
│       └── README.txt      # Hướng dẫn thay ảnh
├── css/
│   ├── variables.css       # Biến màu sắc, font chữ, bo góc, bóng đổ
│   ├── base.css            # Reset CSS, nền mùa đông, canvas tuyết rơi
│   ├── layout.css          # Navbar, Hero, Grid bảng giá, Trust bar, Responsive
│   ├── components.css      # Nút bấm, badge, thẻ gói giá, chi tiết tính năng
│   └── modals.css          # Popup Christmas Sale 2026 & Popup Discord
└── js/
    ├── data.js             # Dữ liệu gói Key, Hỗ trợ, Tính năng, Link Discord, Deadline
    ├── render.js           # Tự động render danh sách gói & tính năng ra HTML
    ├── countdown.js        # Đếm ngược thời gian tới 23:59 ngày 31/12/2026
    ├── modals.js           # Xử lý mở/đóng popup Christmas Sale & Discord
    ├── effects.js          # Tuyết rơi, copy link Discord, menu mobile, xem chi tiết
    └── main.js             # Điểm khởi chạy khi trang tải xong
```

## Tùy chỉnh nhanh

- **Sửa giá, tên gói, tính năng, link Discord hoặc thời hạn sale**: chỉnh trong `js/data.js`.
- **Thay hình ảnh khủng long / banner**: ghi đè file `assets/images/hero-dino.jpg`.

## Hướng dẫn Deploy lên GitHub Pages

1. Tạo một repository mới trên GitHub (ví dụ `hack-the-isle`).
2. Push toàn bộ thư mục này lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Deploy Hack The Isle Christmas 2026"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
3. Vào **Settings → Pages** trên GitHub repository:
   - **Source**: chọn `Deploy from a branch`
   - **Branch**: chọn `main` và thư mục `/ (root)` → nhấn **Save**.
4. Chờ 1–2 phút, trang web sẽ hoạt động tại `https://<username>.github.io/<repo>/`.
