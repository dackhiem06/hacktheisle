/* ==========================================================================
   Data & Configuration (Chỉnh sửa giá, gói, tính năng & link tại đây)
   ========================================================================== */

(function (global) {
    "use strict";

    const App = (global.HackTheIsle = global.HackTheIsle || {});

    App.CONFIG = {
        brandName: "HACK THE ISLE",
        // Thời hạn sự kiện Christmas Sale 2026 (GMT+7 - Việt Nam)
        saleDeadlineISO: "2026-12-31T23:59:59+07:00",
        // Thông tin thanh toán QR (vietqr.app) - chỉ "amount" thay đổi theo từng gói
        payment: {
            qrBaseUrl: "https://vietqr.app/img",
            bank: "MBBank",
            bankName: "Ngân hàng TMCP Quân Đội",
            account: "0702403059",
            holder: "DONG DAC KHIEM",
            description: "chuyen tien"
        }
    };

    // SVG Icons nội bộ (không cần thư viện icon CDN ngoài)
    App.ICONS = {
        clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>',
        calendar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
        infinity: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"></path></svg>',
        check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        sparkle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10.7l-5.8 1.9L12 18.5l-1.9-5.9L4.3 10.7l5.8-1.9z"></path></svg>'
    };

    // Quà tặng chung cho tất cả các gói Key
    const DEFAULT_GIFT = "Hỗ trợ Ultraview 1:1";

    // 5 gói Key phần mềm (có giá cũ gạch ngang & giá sale)
    // - amount: số tiền (VNĐ) dùng để tạo mã QR thanh toán
    // - soldOut: true => card bị làm xám & không thể mua
    App.KEY_PACKAGES = [
        {
            id: "key-6h",
            name: "Key 6h",
            oldPrice: "20.000đ",
            price: "15.000đ",
            amount: 15000,
            saleTag: "-20%",
            note: "Trải nghiệm 6 giờ",
            gift: DEFAULT_GIFT,
            icon: "clock",
            popular: false,
            soldOut: true
        },
        {
            id: "key-1d",
            name: "Key 1 ngày",
            oldPrice: "100.000đ",
            price: "79.000đ",
            amount: 79000,
            saleTag: "-20%",
            note: "Video hướng dẫn",
            gift: DEFAULT_GIFT,
            icon: "calendar",
            popular: false
        },
        {
            id: "key-7d",
            name: "Key 7 ngày",
            oldPrice: "200.000đ",
            price: "149.000đ",
            amount: 149000,
            saleTag: "-25%",
            note: "Video hướng dẫn",
            gift: DEFAULT_GIFT,
            icon: "calendar",
            popular: false
        },
        {
            id: "key-30d",
            name: "Key 30 ngày",
            oldPrice: "400.000đ",
            price: "299.000đ",
            amount: 299000,
            saleTag: "-25%",
            note: "Hỗ trợ cài A-Z",
            gift: DEFAULT_GIFT,
            icon: "calendar",
            popular: true
        },
        {
            id: "key-lifetime",
            name: "Key vĩnh viễn",
            oldPrice: "1.000.000đ",
            price: "499.000đ",
            amount: 499000,
            saleTag: "-50%",
            note: "Dùng trọn đời",
            gift: DEFAULT_GIFT,
            icon: "infinity",
            popular: false
        }
    ];

    // 6 tính năng hiện tại
    App.CURRENT_FEATURES = [
        {
            title: "ĐỊNH VỊ TOÀN MAP",
            desc: "Định vị chính xác Người chơi / AI / Xác chết"
        },
        {
            title: "BẢNG CHỈ SỐ",
            desc: "Hiện chỉ số (Máu / Stamina / Chảy máu) cập nhật 0s"
        },
        {
            title: "KIỂM TRA PRIME",
            desc: "Hiển thị trực tiếp trạng thái Prime"
        },
        {
            title: "CẮN XA",
            badge: "VIP",
            desc: "Cắn xa tự chỉnh từ 1m - 15m (mặc định game là 0m)"
        },
        {
            title: "XOAY 360°",
            desc: "Xoay người tức thì 360°"
        },
        {
            title: "AIM BOT",
            desc: "Tự động ghim tâm vào Đầu / Thân / Đuôi"
        }
    ];

    // 5 tính năng sắp ra mắt
    App.UPCOMING_FEATURES = [
        "Chống gãy xương",
        "Vô hạn Stamina",
        "Chống chảy máu",
        "Cắn liên tục 0 delay",
        "Cắn 1 shot"
    ];
})(window);
