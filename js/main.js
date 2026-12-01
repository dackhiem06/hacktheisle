/* ==========================================================================
   Application Entry Point
   ========================================================================== */

(function (global) {
    "use strict";

    const App = (global.HackTheIsle = global.HackTheIsle || {});

    document.addEventListener("DOMContentLoaded", function () {
        App.renderAll();
        App.initCountdown();
        App.initModals();
        App.initCopyDiscord();
        App.initFeatureToggle();
        App.initVideoThumbnails();
        App.initSnowfall();
        App.initBackgroundMusic();

        // Chỉ tự động mở popup Christmas Sale 2026 trên trang có #christmas-modal
        if (document.getElementById("christmas-modal")) {
            setTimeout(function () {
                App.openChristmasModal();
            }, 180);
        }
    });
})(window);
