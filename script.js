(function () {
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
