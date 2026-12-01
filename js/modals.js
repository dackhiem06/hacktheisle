/* ==========================================================================
   Modal Management: Christmas Sale Popup & Discord Purchase Popup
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

    App.openDiscordModal = function (packageLabel) {
        const modal = document.getElementById("discord-modal");
        const chip = document.getElementById("discord-selected-chip");
        const packageText = document.getElementById("discord-selected-package");

        if (chip && packageText) {
            if (packageLabel) {
                packageText.textContent = packageLabel;
                chip.hidden = false;
            } else {
                packageText.textContent = "";
                chip.hidden = true;
            }
        }

        openModal(modal);
    };

    App.initModals = function () {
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

            // Mở Discord popup từ nút Mua ngay / Tìm hiểu thêm / Nút gói giá / Header Discord
            const discordTrigger = event.target.closest("[data-open-discord]");
            if (discordTrigger) {
                event.preventDefault();
                const pkgLabel = discordTrigger.getAttribute("data-package") || "";
                App.openDiscordModal(pkgLabel);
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
                event.target.classList.contains("pricing-card")
            ) {
                event.preventDefault();
                const pkgLabel = event.target.getAttribute("data-package") || "";
                App.openDiscordModal(pkgLabel);
            }
        });
    };
})(window);
