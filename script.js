(function () {
    var siteNav = document.querySelector("body > nav.site-nav");
    if (siteNav) {
        var siteNavLogoImg_1 = siteNav.querySelector("a img");
        var defaultLogoSrc_1 = siteNavLogoImg_1 ? siteNavLogoImg_1.getAttribute("src") : null;
        var scrolledLogoSrc_1 = "./assets/logo.svg";

        var ticking_1 = false;
        var applyNavState_1 = function () {
            ticking_1 = false;
            var threshold = window.innerHeight * 0.2;
            var scrolled = window.scrollY >= threshold;
            siteNav.classList.toggle("is-scrolled", scrolled);
            siteNav.classList.toggle("bg-black", scrolled);
            siteNav.classList.toggle("bg-transparent", !scrolled);

            if (siteNavLogoImg_1) {
                if (scrolled) {
                    if (siteNavLogoImg_1.getAttribute("src") !== scrolledLogoSrc_1) {
                        siteNavLogoImg_1.setAttribute("src", scrolledLogoSrc_1);
                    }
                }
                else if (defaultLogoSrc_1 && siteNavLogoImg_1.getAttribute("src") !== defaultLogoSrc_1) {
                    siteNavLogoImg_1.setAttribute("src", defaultLogoSrc_1);
                }
            }
        };
        var onScrollOrResize_1 = function () {
            if (ticking_1)
                return;
            ticking_1 = true;
            window.requestAnimationFrame(applyNavState_1);
        };
        window.addEventListener("scroll", onScrollOrResize_1, { passive: true });
        window.addEventListener("resize", onScrollOrResize_1);
        applyNavState_1();
    }

    var heroEl = document.querySelector(".heroSwiper");
    if (heroEl) {
        new Swiper(".heroSwiper", {
            effect: "fade",
            loop: true,
            speed: 1200,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false
            },
            navigation: {
                nextEl: ".swiper-button-next-custom",
                prevEl: ".swiper-button-prev-custom"
            }
        });
    }

    var navToggle = document.getElementById("navToggle");
    var mobileMenu = document.getElementById("mobileMenu");
    if (navToggle && mobileMenu) {
        navToggle.addEventListener("click", function () {
            mobileMenu.classList.toggle("hidden");
        });
    }

    var productSwiperEl = document.querySelector(".productSwiper");
    if (productSwiperEl) {
        new Swiper(".productSwiper", {
            slidesPerView: 9.5,
            spaceBetween: 20,
            loop: true,
            breakpoints: {
                320: { slidesPerView: 2 },
                640: { slidesPerView: 3 },
                1024: { slidesPerView: 6 },
                1280: { slidesPerView: 9.5 }
            }
        });
    }

    var limestoneSection = document.getElementById("limestoneSection");
    var productSlides = document.querySelectorAll(".productSwiper .product-slide");
    if (limestoneSection && productSlides.length) {
        productSlides.forEach(function (s) { s.classList.remove("active"); });
        productSlides[0].classList.add("active");
        limestoneSection.classList.remove("hidden");

        productSlides.forEach(function (slide) {
            slide.addEventListener("click", function () {
                productSlides.forEach(function (s) { s.classList.remove("active"); });
                slide.classList.add("active");
                limestoneSection.classList.remove("hidden");
                limestoneSection.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        });
    }
})();
