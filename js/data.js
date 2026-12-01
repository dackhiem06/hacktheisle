/* ==========================================================================
   Data & Configuration (Chỉnh sửa giá, gói, tính năng & link tại đây)
   ========================================================================== */

(function (global) {
    "use strict";

    const App = (global.HackTheIsle = global.HackTheIsle || {});

    App.CONFIG = {
        brandName: "HACK THE ISLE",
        discordUrl: "https://discord.gg/79xX9mZ934",
        // Thời hạn sự kiện Christmas Sale 2026 (GMT+7 - Việt Nam)
        saleDeadlineISO: "2026-12-31T23:59:59+07:00",
        // Nhạc nền Giáng Sinh & âm lượng mặc định (0.0 -> 1.0)
        musicUrl: "assets/audio/Jingle%20Bells.mp3",
        musicVolume: 0.05
    };

    // SVG Icons nội bộ (không cần thư viện icon CDN ngoài)
    App.ICONS = {
        clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><polyline points="12 7 12 12 15 14"></polyline></svg>',
        calendar: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
        infinity: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z"></path></svg>',
        bolt: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>',
        gem: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12l4 6-10 13L2 9z"></path><path d="M11 3 8 9l4 13 4-13-3-6"></path><path d="M2 9h20"></path></svg>',
        check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>',
        sparkle: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10.7l-5.8 1.9L12 18.5l-1.9-5.9L4.3 10.7l5.8-1.9z"></path></svg>'
    };

    // 5 gói Key phần mềm (có giá cũ gạch ngang & giá sale -20%)
    App.KEY_PACKAGES = [
        {
            id: "key-6h",
            name: "Key 6h",
            oldPrice: "20.000đ",
            price: "15.000đ",
            saleTag: "-20%",
            note: "Trải nghiệm 6 giờ",
            icon: "clock",
            popular: false
        },
        {
            id: "key-1d",
            name: "Key 1 ngày",
            oldPrice: "100.000đ",
            price: "79.000đ",
            saleTag: "-20%",
            note: "Video hướng dẫn",
            icon: "calendar",
            popular: false
        },
        {
            id: "key-7d",
            name: "Key 7 ngày",
            oldPrice: "200.000đ",
            price: "159.000đ",
            saleTag: "-20%",
            note: "Video hướng dẫn",
            icon: "calendar",
            popular: false
        },
        {
            id: "key-30d",
            name: "Key 30 ngày",
            oldPrice: "400.000đ",
            price: "319.000đ",
            saleTag: "-20%",
            note: "Hỗ trợ cài A-Z",
            gift: "Tặng Hỗ trợ cơ bản",
            icon: "calendar",
            popular: true
        },
        {
            id: "key-lifetime",
            name: "Key vĩnh viễn",
            oldPrice: "1.000.000đ",
            price: "799.000đ",
            saleTag: "-20%",
            note: "Dùng trọn đời",
            gift: "Tặng Hỗ trợ chuyên sâu",
            icon: "infinity",
            popular: false
        }
    ];

    // 2 gói Hỗ trợ cài đặt qua Ultraview (giữ nguyên giá)
    App.SUPPORT_PACKAGES = [
        {
            id: "support-basic",
            name: "Hỗ trợ cơ bản",
            price: "49.000đ",
            note: "5-10 Phút • Ultraview",
            icon: "bolt",
            popular: false
        },
        {
            id: "support-pro",
            name: "Hỗ trợ chuyên sâu",
            price: "99.000đ",
            note: "15 Phút • Ultraview + Hướng dẫn",
            icon: "gem",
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
