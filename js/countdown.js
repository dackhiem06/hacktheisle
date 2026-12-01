/* ==========================================================================
   Christmas Sale 2026 Countdown Timer (tới 23:59 ngày 31/12/2026)
   ========================================================================== */

(function (global) {
    "use strict";

    const App = (global.HackTheIsle = global.HackTheIsle || {});

    function padZero(value) {
        return String(Math.max(0, value)).padStart(2, "0");
    }

    App.initCountdown = function () {
        const daysEl = document.getElementById("cd-days");
        const hoursEl = document.getElementById("cd-hours");
        const minsEl = document.getElementById("cd-minutes");
        const secsEl = document.getElementById("cd-seconds");
        const statusEl = document.getElementById("cd-status");

        if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

        const deadlineMs = new Date(App.CONFIG.saleDeadlineISO).getTime();

        function updateTimer() {
            const nowMs = Date.now();
            const diff = deadlineMs - nowMs;

            if (Number.isNaN(deadlineMs) || diff <= 0) {
                daysEl.textContent = "00";
                hoursEl.textContent = "00";
                minsEl.textContent = "00";
                secsEl.textContent = "00";
                if (statusEl) {
                    statusEl.textContent = "Chương trình ưu đãi đã kết thúc.";
                }
                return false;
            }

            const totalSeconds = Math.floor(diff / 1000);
            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            daysEl.textContent = padZero(days);
            hoursEl.textContent = padZero(hours);
            minsEl.textContent = padZero(minutes);
            secsEl.textContent = padZero(seconds);
            return true;
        }

        if (updateTimer()) {
            const intervalId = setInterval(function () {
                if (!updateTimer()) {
                    clearInterval(intervalId);
                }
            }, 1000);
        }
    };
})(window);
