/* ==========================================================================
   Interactive Effects: Full-Page Gentle Snowfall Overlay, Features Toggle & Copy Buttons
   ========================================================================== */

(function (global) {
    "use strict";

    const App = (global.HackTheIsle = global.HackTheIsle || {});
    let toastTimer = null;

    App.showToast = function (message) {
        const toast = document.getElementById("toast");
        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("is-visible");

        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            toast.classList.remove("is-visible");
        }, 2400);
    };

    // Sao chép nội dung từ các nút có [data-copy] (VD: số tài khoản ngân hàng)
    App.initCopyButtons = function () {
        document.addEventListener("click", function (event) {
            const btn = event.target.closest("[data-copy]");
            if (!btn) return;

            const text = btn.getAttribute("data-copy");
            const message = btn.getAttribute("data-copy-message") || "Đã sao chép!";
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(
                    function () {
                        App.showToast(message);
                    },
                    function () {
                        fallbackCopy(text, message);
                    }
                );
            } else {
                fallbackCopy(text, message);
            }
        });
    };

    function fallbackCopy(text, message) {
        const input = document.createElement("input");
        input.value = text;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        App.showToast(message);
    }

    App.initFeatureToggle = function () {
        const toggleBtn = document.getElementById("toggle-features-btn");
        const detailsBox = document.getElementById("features-expandable");
        const toggleLabel = document.getElementById("toggle-features-label");

        if (!toggleBtn || !detailsBox) return;

        toggleBtn.addEventListener("click", function () {
            const isOpen = detailsBox.classList.toggle("is-open");
            toggleBtn.setAttribute("aria-expanded", String(isOpen));
            if (toggleLabel) {
                toggleLabel.textContent = isOpen ? "Thu gọn" : "Xem chi tiết";
            }
        });
    };

    App.initSnowfall = function () {
        const canvas = document.getElementById("snow-canvas");
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let flakes = [];
        let phase = 0;

        function createFlake(startY) {
            return {
                x: Math.random() * width,
                y: typeof startY === "number" ? startY : Math.random() * height,
                r: Math.random() * 2.6 + 1.8,
                vy: Math.random() * 0.5 + 0.35,
                swayAmp: Math.random() * 0.3 + 0.1,
                swaySpeed: Math.random() * 0.01 + 0.005,
                offset: Math.random() * Math.PI * 2,
                alpha: Math.random() * 0.3 + 0.6
            };
        }

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = Math.min(65, Math.max(30, Math.floor(width / 22)));
            flakes = Array.from({ length: count }, function () {
                return createFlake();
            });
        }

        function tick() {
            phase += 1;
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < flakes.length; i += 1) {
                const f = flakes[i];
                f.y += f.vy;
                f.x += Math.sin(phase * f.swaySpeed + f.offset) * f.swayAmp;

                if (f.y > height + 8) {
                    f.y = -8;
                    f.x = Math.random() * width;
                }
                if (f.x > width + 8) f.x = -8;
                if (f.x < -8) f.x = width + 8;

                // Viền xanh băng dịu để hạt tuyết nổi rõ nhẹ nhàng cả trên nền trắng
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r + 1.1, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(59, 130, 246, ${f.alpha * 0.22})`;
                ctx.fill();

                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
                ctx.fill();
            }

            requestAnimationFrame(tick);
        }

        resize();
        window.addEventListener("resize", resize);
        requestAnimationFrame(tick);
    };

    function extractYoutubeId(url) {
        if (!url) return "";
        const match = url.match(
            /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
        );
        return match ? match[1] : "";
    }

    // Tự động lấy ảnh thumbnail từ link YouTube trong mỗi .video-card
    App.initVideoThumbnails = function () {
        document.querySelectorAll(".video-card").forEach(function (card) {
            const thumbLink = card.querySelector(".video-thumb-link");
            const img = card.querySelector(".video-thumb-bg");
            if (!thumbLink || !img) return;

            const videoId = extractYoutubeId(thumbLink.getAttribute("href"));
            if (!videoId) return;

            const fallbackSrc = img.getAttribute("src") || "assets/images/hero-dino.jpg";
            const maxresUrl = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
            const hqUrl = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

            img.dataset.stage = "maxres";
            img.onload = function () {
                // YouTube trả về ảnh placeholder 120x90 nếu video không có maxresdefault
                if (img.dataset.stage === "maxres" && img.naturalWidth <= 120) {
                    img.dataset.stage = "hq";
                    img.src = hqUrl;
                }
            };
            img.onerror = function () {
                if (img.dataset.stage === "maxres") {
                    img.dataset.stage = "hq";
                    img.src = hqUrl;
                } else if (img.dataset.stage === "hq") {
                    img.dataset.stage = "fallback";
                    img.src = fallbackSrc;
                }
            };

            img.src = maxresUrl;
        });
    };

})(window);
