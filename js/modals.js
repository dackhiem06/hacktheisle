/* ==========================================================================
   Modal Management: Christmas Sale Popup & QR Payment Popup
   ========================================================================== */

(function (global) {
    "use strict";

    const App = (global.HackTheIsle = global.HackTheIsle || {});

    function syncBodyLock() {
        const hasOpenModal = document.querySelector(".modal-overlay.is-open") !== null;
        document.body.classList.toggle("modal-open", hasOpenModal);
    }

    function openModal(modalEl) {
        if (!modalEl) return;
        // Đóng các modal khác trước để tránh chồng chéo
        document.querySelectorAll(".modal-overlay.is-open").forEach(function (other) {
            if (other !== modalEl) {
                other.classList.remove("is-open");
                other.setAttribute("aria-hidden", "true");
            }
        });

        modalEl.classList.add("is-open");
        modalEl.setAttribute("aria-hidden", "false");
        syncBodyLock();
    }

    function closeModal(modalEl) {
        if (!modalEl) return;
        modalEl.classList.remove("is-open");
        modalEl.setAttribute("aria-hidden", "true");
        syncBodyLock();
    }

    App.openChristmasModal = function () {
        openModal(document.getElementById("christmas-modal"));
    };

    function findPackage(packageId) {
        return (App.KEY_PACKAGES || []).find(function (pkg) {
            return pkg.id === packageId;
        });
    }

    // Tạo link ảnh QR vietqr.app - chỉ thay đổi "amount" theo từng gói
    App.buildQrUrl = function (amount) {
        const pay = App.CONFIG.payment;
        const params = [
            "bank=" + encodeURIComponent(pay.bank),
            "acc=" + encodeURIComponent(pay.account),
            "template=qronly",
            "amount=" + encodeURIComponent(amount),
            "des=" + encodeURIComponent(pay.description).replace(/%20/g, "+"),
            "showinfo=false",
            "holder=" + encodeURIComponent(pay.holder)
        ];
        return pay.qrBaseUrl + "?" + params.join("&");
    };

    // Chuẩn hóa & kiểm tra SĐT Việt Nam (10 số, bắt đầu 03/05/07/08/09, chấp nhận +84/84)
    function normalizePhone(raw) {
        let digits = String(raw || "").replace(/[^\d+]/g, "");
        if (digits.startsWith("+84")) digits = "0" + digits.slice(3);
        else if (digits.startsWith("84") && digits.length === 11) digits = "0" + digits.slice(2);
        return /^0[35789]\d{8}$/.test(digits) ? digits : "";
    }

    let currentPackage = null;

    App.openPaymentModal = function (packageId) {
        const pkg = findPackage(packageId);
        if (!pkg || pkg.soldOut) return;
        currentPackage = pkg;

        const pay = App.CONFIG.payment;
        const modal = document.getElementById("payment-modal");
        const nameEl = document.getElementById("payment-package-name");
        const amountEl = document.getElementById("payment-amount");
        const qrImg = document.getElementById("payment-qr");
        const form = document.getElementById("payment-zalo-form");
        const errorEl = document.getElementById("payment-zalo-error");
        const input = document.getElementById("payment-zalo-input");

        if (nameEl) nameEl.textContent = pkg.name;
        if (amountEl) amountEl.textContent = pkg.price;
        if (qrImg) {
            qrImg.src = App.buildQrUrl(pkg.amount);
            qrImg.alt = `QR thanh toán ${pkg.price} - ${pay.bankName} - ${pay.account} - ${pay.holder}`;
        }
        if (form) form.classList.remove("is-submitted");
        if (input) input.classList.remove("is-invalid");
        if (errorEl) errorEl.textContent = "";

        openModal(modal);
    };

    function initPaymentForm() {
        const form = document.getElementById("payment-zalo-form");
        const input = document.getElementById("payment-zalo-input");
        const errorEl = document.getElementById("payment-zalo-error");
        if (!form || !input) return;

        input.addEventListener("input", function () {
            input.classList.remove("is-invalid");
            if (errorEl) errorEl.textContent = "";
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const phone = normalizePhone(input.value);
            if (!phone) {
                input.classList.add("is-invalid");
                if (errorEl) errorEl.textContent = "Số điện thoại Zalo không hợp lệ (VD: 0912345678).";
                input.focus();
                return;
            }

            input.value = phone;
            form.classList.add("is-submitted");
            if (App.showToast) {
                App.showToast(
                    `Đã ghi nhận Zalo ${phone}` + (currentPackage ? ` cho ${currentPackage.name}` : "") + "!"
                );
            }
        });
    }

    App.initModals = function () {
        initPaymentForm();

        // Đóng khi bấm nút đóng hoặc phần tử có [data-close-modal]
        document.addEventListener("click", function (event) {
            const closeTrigger = event.target.closest("[data-close-modal]");
            if (closeTrigger) {
                const modal = closeTrigger.closest(".modal-overlay");
                closeModal(modal);
                return;
            }

            // Đóng khi click ra vùng nền mờ bên ngoài modal-card
            if (event.target.classList && event.target.classList.contains("modal-overlay")) {
                closeModal(event.target);
                return;
            }

            // Mở popup thanh toán QR khi bấm vào thẻ gói Key
            const paymentTrigger = event.target.closest("[data-open-payment]");
            if (paymentTrigger) {
                event.preventDefault();
                App.openPaymentModal(paymentTrigger.getAttribute("data-open-payment"));
                return;
            }

            // Mở lại thông báo Christmas Sale khi bấm badge Mừng Giáng Sinh
            const christmasTrigger = event.target.closest("[data-open-christmas]");
            if (christmasTrigger) {
                event.preventDefault();
                App.openChristmasModal();
            }
        });

        // Đóng modal bằng phím Escape & hỗ trợ Enter/Space trên thẻ gói giá
        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                document.querySelectorAll(".modal-overlay.is-open").forEach(closeModal);
                return;
            }

            if (
                (event.key === "Enter" || event.key === " ") &&
                event.target.classList &&
                event.target.hasAttribute("data-open-payment")
            ) {
                event.preventDefault();
                App.openPaymentModal(event.target.getAttribute("data-open-payment"));
            }
        });
    };
})(window);
