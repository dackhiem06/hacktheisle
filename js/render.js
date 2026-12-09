/* ==========================================================================
   Render UI Lists: Key Packages & Feature Details
   ========================================================================== */

(function (global) {
    "use strict";

    const App = (global.HackTheIsle = global.HackTheIsle || {});

    function createPricingCard(pkg) {
        const card = document.createElement("article");
        const classes = ["pricing-card"];
        if (pkg.popular) classes.push("is-popular");
        if (pkg.soldOut) classes.push("is-sold-out");
        card.className = classes.join(" ");
        card.setAttribute("data-package-id", pkg.id);

        if (pkg.soldOut) {
            // Gói tạm hết: không cho bấm mua
            card.setAttribute("aria-disabled", "true");
            card.setAttribute("title", "Gói này tạm hết");
        } else {
            card.setAttribute("role", "button");
            card.setAttribute("tabindex", "0");
            card.setAttribute("data-open-payment", pkg.id);
            card.setAttribute("aria-label", `Mua ${pkg.name} - ${pkg.price}`);
        }

        if (pkg.soldOut) {
            const soldTag = document.createElement("span");
            soldTag.className = "pricing-soldout-tag";
            soldTag.textContent = "Tạm hết";
            card.appendChild(soldTag);
        } else if (pkg.popular) {
            const tag = document.createElement("span");
            tag.className = "pricing-popular-tag";
            tag.textContent = "Phổ biến nhất";
            card.appendChild(tag);
        }

        if (pkg.saleTag) {
            const saleBadge = document.createElement("span");
            saleBadge.className = "pricing-sale-corner";
            saleBadge.textContent = pkg.saleTag;
            card.appendChild(saleBadge);
        }

        const iconWrap = document.createElement("div");
        iconWrap.className = "pricing-card-icon";
        iconWrap.setAttribute("aria-hidden", "true");
        iconWrap.innerHTML = App.ICONS[pkg.icon] || App.ICONS.calendar;

        const nameEl = document.createElement("h3");
        nameEl.className = "pricing-card-name";
        nameEl.textContent = pkg.name;

        const noteEl = document.createElement("p");
        noteEl.className = "pricing-card-note";
        noteEl.textContent = pkg.note || "";

        const priceBlock = document.createElement("div");
        priceBlock.className = "pricing-price-block";

        if (pkg.oldPrice) {
            const oldPriceEl = document.createElement("span");
            oldPriceEl.className = "pricing-old-price";
            oldPriceEl.textContent = pkg.oldPrice;
            priceBlock.appendChild(oldPriceEl);
        }

        const priceEl = document.createElement("div");
        priceEl.className = "pricing-card-price";
        priceEl.textContent = pkg.price;
        priceBlock.appendChild(priceEl);

        card.append(iconWrap, nameEl, noteEl, priceBlock);

        if (pkg.gift) {
            const giftEl = document.createElement("div");
            giftEl.className = "pricing-gift-badge";
            giftEl.textContent = `🎁 ${pkg.gift}`;
            card.appendChild(giftEl);
        }

        return card;
    }

    function renderPricingGrid(containerId, packages) {
        const container = document.getElementById(containerId);
        if (!container) return;

        container.innerHTML = "";
        const fragment = document.createDocumentFragment();
        packages.forEach(function (pkg) {
            fragment.appendChild(createPricingCard(pkg));
        });
        container.appendChild(fragment);
    }

    function renderFeatureDetails(currentId, upcomingId) {
        const currentEl = document.getElementById(currentId);
        const upcomingEl = document.getElementById(upcomingId);

        if (currentEl) {
            currentEl.innerHTML = "";
            const frag = document.createDocumentFragment();
            App.CURRENT_FEATURES.forEach(function (feat) {
                const card = document.createElement("div");
                card.className = "feature-detail-card";

                const title = document.createElement("div");
                title.className = "feature-detail-title";
                title.innerHTML = `<span style="color: var(--emerald)">${App.ICONS.check}</span>`;

                const label = document.createElement("span");
                label.textContent = feat.title;
                title.appendChild(label);

                if (feat.badge) {
                    const badge = document.createElement("span");
                    badge.className = "badge-vip";
                    badge.textContent = feat.badge;
                    title.appendChild(badge);
                }

                const desc = document.createElement("p");
                desc.className = "feature-detail-desc";
                desc.textContent = feat.desc;

                card.append(title, desc);
                frag.appendChild(card);
            });
            currentEl.appendChild(frag);
        }

        if (upcomingEl) {
            upcomingEl.innerHTML = "";
            const frag = document.createDocumentFragment();
            App.UPCOMING_FEATURES.forEach(function (name) {
                const card = document.createElement("div");
                card.className = "feature-detail-card";

                const title = document.createElement("div");
                title.className = "feature-detail-title";
                title.innerHTML = `<span style="color: var(--primary)">${App.ICONS.sparkle}</span>`;

                const label = document.createElement("span");
                label.textContent = name;
                title.appendChild(label);

                const badge = document.createElement("span");
                badge.className = "badge-upcoming";
                badge.textContent = "Sắp có";
                title.appendChild(badge);

                card.appendChild(title);
                frag.appendChild(card);
            });
            upcomingEl.appendChild(frag);
        }
    }

    App.renderAll = function () {
        renderPricingGrid("key-packages-grid", App.KEY_PACKAGES);
        renderFeatureDetails("current-features-list", "upcoming-features-list");
    };
})(window);
