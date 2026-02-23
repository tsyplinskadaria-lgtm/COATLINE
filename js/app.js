(() => {
    "use strict";
    document.addEventListener("DOMContentLoaded", (function() {
        const scrollBtn = document.getElementById("scrollTopBtn");
        if (!scrollBtn) return;
        window.addEventListener("scroll", (function() {
            if (window.scrollY > 300) scrollBtn.classList.add("show"); else scrollBtn.classList.remove("show");
        }));
        scrollBtn.addEventListener("click", (function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }));
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const quoteWrapper = document.querySelector(".quote-wrapper");
        const quoteBtn = document.getElementById("quoteBtn");
        const quoteClose = document.getElementById("quoteClose");
        const modal = document.getElementById("quoteModal");
        const closeBtn = document.querySelector(".modal__close");
        const overlay = document.querySelector(".modal__overlay");
        const modalLinks = document.querySelectorAll(".modal__info-item");
        if (!quoteWrapper) return;
        let isClosed = false;
        window.addEventListener("scroll", (function() {
            if (window.scrollY > 300 && !isClosed) quoteWrapper.classList.add("show"); else quoteWrapper.classList.remove("show");
        }));
        quoteClose.addEventListener("click", (function() {
            quoteWrapper.classList.remove("show");
            isClosed = true;
        }));
        quoteBtn.addEventListener("click", (function() {
            modal.classList.add("active");
        }));
        closeBtn.addEventListener("click", (function() {
            modal.classList.remove("active");
        }));
        overlay.addEventListener("click", (function() {
            modal.classList.remove("active");
        }));
        modalLinks.forEach((function(link) {
            link.addEventListener("click", (function() {
                modal.classList.remove("active");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const items = document.querySelectorAll(".faq__item");
            if (!items.length) return;
            const closeAll = () => {
                items.forEach((item => {
                    item.classList.remove("faq__item--active");
                    const inner = item.querySelector(".faq__inner");
                    if (inner) inner.style.height = "0px";
                }));
            };
            items.forEach((item => {
                const trigger = item.querySelector(".faq__question");
                const inner = item.querySelector(".faq__inner");
                if (!trigger || !inner) return;
                trigger.addEventListener("click", (() => {
                    const isOpen = item.classList.contains("faq__item--active");
                    closeAll();
                    if (!isOpen) {
                        item.classList.add("faq__item--active");
                        inner.style.height = inner.scrollHeight + "px";
                    }
                }));
            }));
        } catch (e) {
            console.warn("FAQ error:", e);
        }
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const burger = document.querySelector(".burger-menu");
        const menuWrap = document.querySelector(".menu-wrap");
        const closeBtn = document.querySelector(".menu-wrap .close");
        const menuLinks = document.querySelectorAll(".menu__list a");
        if (!burger || !menuWrap) return;
        burger.addEventListener("click", (function() {
            menuWrap.classList.add("active");
        }));
        if (closeBtn) closeBtn.addEventListener("click", (function() {
            menuWrap.classList.remove("active");
        }));
        if (menuLinks.length) menuLinks.forEach((function(link) {
            link.addEventListener("click", (function() {
                menuWrap.classList.remove("active");
            }));
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const headers = document.querySelectorAll(".header");
            if (!headers.length) return;
            const handleScroll = () => {
                headers.forEach((header => {
                    if (window.scrollY > 200) header.classList.add("slidedown"); else header.classList.remove("slidedown");
                }));
            };
            window.addEventListener("scroll", handleScroll);
            handleScroll();
        } catch (e) {
            console.warn("");
        }
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        const links = document.querySelectorAll(".menu__list a");
        const currentPath = window.location.pathname.split("/").pop();
        links.forEach((link => {
            const linkPath = link.getAttribute("href").split("/").pop();
            if (linkPath === currentPath) link.classList.add("active");
        }));
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            function animateValue(el, start, end, duration, decimals = 0) {
                let startTime = null;
                function step(timestamp) {
                    if (!startTime) startTime = timestamp;
                    const progress = Math.min((timestamp - startTime) / duration, 1);
                    const value = start + (end - start) * progress;
                    el.textContent = value.toFixed(decimals);
                    if (progress < 1) window.requestAnimationFrame(step);
                }
                window.requestAnimationFrame(step);
            }
            const ratingSection = document.querySelector(".rating");
            if (!ratingSection) return;
            let animated = false;
            const observer = new IntersectionObserver((entries => {
                entries.forEach((entry => {
                    if (entry.isIntersecting && !animated) {
                        animated = true;
                        const numbers = ratingSection.querySelectorAll(".number");
                        if (!numbers.length) return;
                        numbers.forEach((num => {
                            const target = parseFloat(num.dataset.target);
                            if (isNaN(target)) return;
                            const decimals = parseInt(num.dataset.decimals) || 0;
                            animateValue(num, 0, target, 2e3, decimals);
                        }));
                    }
                }));
            }), {
                threshold: .5
            });
            observer.observe(ratingSection);
        } catch (e) {}
    }));
    document.addEventListener("DOMContentLoaded", (function() {
        new Swiper(".result__swiper", {
            loop: true,
            speed: 700,
            navigation: {
                nextEl: ".result__arrow--next",
                prevEl: ".result__arrow--prev"
            },
            slidesPerView: 1,
            spaceBetween: 20,
            effect: "slide"
        });
    }));
    new Swiper(".response__slider", {
        loop: true,
        speed: 700,
        navigation: {
            nextEl: ".response__arrow--next",
            prevEl: ".response__arrow--prev"
        },
        slidesPerView: 3,
        spaceBetween: 20,
        grabCursor: true,
        autoplay: {
            delay: 5e3,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true
        },
        breakpoints: {
            300: {
                slidesPerView: 1,
                spaceBetween: 10
            },
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 15
            },
            1024: {
                slidesPerView: 3,
                spaceBetween: 20
            }
        }
    });
    new Swiper(".team__slider", {
        loop: true,
        speed: 700,
        navigation: {
            nextEl: ".team__arrow--next",
            prevEl: ".team__arrow--prev"
        },
        slidesPerView: 4,
        spaceBetween: 20,
        grabCursor: true,
        autoplay: {
            delay: 5e3,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
        },
        breakpoints: {
            300: {
                slidesPerView: 1,
                spaceBetween: 10
            },
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            768: {
                slidesPerView: 3,
                spaceBetween: 15
            },
            1024: {
                slidesPerView: 4,
                spaceBetween: 20
            }
        }
    });
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const serviceButtons = document.querySelectorAll(".services-sec__btn");
            const serviceContents = document.querySelectorAll(".services-sec__content");
            if (!serviceButtons.length || !serviceContents.length) return;
            serviceButtons.forEach((btn => {
                btn.addEventListener("click", (() => {
                    const service = btn.dataset.service;
                    serviceButtons.forEach((b => b.classList.remove("active")));
                    btn.classList.add("active");
                    serviceContents.forEach((content => {
                        content.style.display = "none";
                    }));
                    const activeContent = document.querySelector(`.services-sec__content[data-service="${service}"]`);
                    if (activeContent) activeContent.style.display = "flex";
                }));
            }));
        } catch (e) {}
    }));
    document.addEventListener("DOMContentLoaded", (() => {
        try {
            const items = document.querySelectorAll(".gallery__item");
            const buttons = document.querySelectorAll(".filter-btn");
            const loadMoreBtn = document.querySelector(".gallery__load-more");
            if (!items.length || !buttons.length || !loadMoreBtn) return;
            let currentFilter = "all";
            let itemsToShow = 8;
            const increment = 8;
            function updateGallery() {
                let visibleCount = 0;
                items.forEach((item => {
                    const category = item.dataset.category;
                    if (currentFilter === "all" || category === currentFilter) if (visibleCount < itemsToShow) {
                        item.classList.add("visible");
                        visibleCount++;
                    } else item.classList.remove("visible"); else item.classList.remove("visible");
                }));
                const filteredItems = [ ...items ].filter((item => currentFilter === "all" || item.dataset.category === currentFilter));
                if (itemsToShow >= filteredItems.length) loadMoreBtn.style.display = "none"; else loadMoreBtn.style.display = "inline-block";
            }
            buttons.forEach((btn => {
                btn.addEventListener("click", (() => {
                    buttons.forEach((b => b.classList.remove("active")));
                    btn.classList.add("active");
                    currentFilter = btn.dataset.filter;
                    itemsToShow = 8;
                    updateGallery();
                }));
            }));
            loadMoreBtn.addEventListener("click", (() => {
                itemsToShow += increment;
                updateGallery();
            }));
            updateGallery();
        } catch (e) {
            console.warn("Gallery filter error suppressed", e);
        }
    }));
    window["FLS"] = true;
})();