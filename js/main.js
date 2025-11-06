function setupHeroSlideshow(slideshowId) {
    const heroSlideshow = document.getElementById(slideshowId);
    if (!heroSlideshow)
        return;
    const currentPage = document.body.id || "home";
    const slidesData = {
        index: [{
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "アニメの聖地巡礼を楽しもう"
        }, {
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "日本全国のアニメスポットを探索"
        }, {
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "地域と文化をつなぐ新しい体験"
        }, {
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "JapanAnimeMapsアプリで簡単に検索"
        }, {
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "お気に入りの作品の舞台を訪れよう"
        }],
        "regional-revitalization": [{
            image: "img/moesami.png",
            caption: "地域活性化イベント"
        }, {
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "アプリを活用して地域活性化"
        }, {
            image: "img/coding.jpg",
            caption: "地域と文化をつなぐ新しい体験を創造"
        }, {
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "JapanAnimeMapsアプリで簡単に検索"
        }, {
            image: "https://animetourism.co.jp/img/test_pic1.jpeg",
            caption: "お気に入りの作品の舞台を訪れよう"
        }]
    };
    let slides;
    if (slidesData[currentPage]) {
        slides = slidesData[currentPage]
    } else {
        slides = slidesData["index"]
    }
    const slideshowWrapper = document.createElement("div");
    slideshowWrapper.className = "slideshow-wrapper";
    slides.forEach(( (slide, index) => {
        const slideElement = document.createElement("div");
        slideElement.className = `slide ${index === 0 ? "active" : index === 1 ? "next" : "hidden"}`;
        const img = document.createElement("img");
        img.src = slide.image;
        img.alt = slide.caption;
        const caption = document.createElement("div");
        caption.className = "slide-caption";
        caption.textContent = slide.caption;
        slideElement.appendChild(img);
        slideElement.appendChild(caption);
        slideshowWrapper.appendChild(slideElement)
    }
    ));
    const controls = document.createElement("div");
    controls.className = "slideshow-controls";
    slides.forEach(( (_, index) => {
        const dot = document.createElement("div");
        dot.className = `control-dot ${index === 0 ? "active" : ""}`;
        dot.dataset.index = index;
        controls.appendChild(dot);
        dot.addEventListener("click", (function() {
            goToSlide(parseInt(this.dataset.index))
        }
        ))
    }
    ));
    const prevButton = document.createElement("div");
    prevButton.className = "slide-nav-button slide-nav-prev";
    prevButton.innerHTML = '<span class="nav-arrow nav-arrow-prev"></span>';
    const nextButton = document.createElement("div");
    nextButton.className = "slide-nav-button slide-nav-next";
    nextButton.innerHTML = '<span class="nav-arrow nav-arrow-next"></span>';
    prevButton.addEventListener("click", (function() {
        const activeSlide = document.querySelector(".slide.active");
        const currentIndex = Array.from(activeSlide.parentNode.children).indexOf(activeSlide);
        const newIndex = currentIndex === 0 ? slides.length - 1 : currentIndex - 1;
        goToSlide(newIndex)
    }
    ));
    nextButton.addEventListener("click", (function() {
        const activeSlide = document.querySelector(".slide.active");
        const currentIndex = Array.from(activeSlide.parentNode.children).indexOf(activeSlide);
        const newIndex = (currentIndex + 1) % slides.length;
        goToSlide(newIndex)
    }
    ));
    heroSlideshow.appendChild(slideshowWrapper);
    heroSlideshow.appendChild(controls);
    heroSlideshow.appendChild(prevButton);
    heroSlideshow.appendChild(nextButton);
    let slideInterval = setInterval((function() {
        const activeSlide = document.querySelector(".slide.active");
        const currentIndex = Array.from(activeSlide.parentNode.children).indexOf(activeSlide);
        const newIndex = (currentIndex + 1) % slides.length;
        goToSlide(newIndex)
    }
    ), 3e3);
    heroSlideshow.addEventListener("mouseenter", (function() {
        clearInterval(slideInterval)
    }
    ));
    heroSlideshow.addEventListener("mouseleave", (function() {
        slideInterval = setInterval((function() {
            const activeSlide = document.querySelector(".slide.active");
            const currentIndex = Array.from(activeSlide.parentNode.children).indexOf(activeSlide);
            const newIndex = (currentIndex + 1) % slides.length;
            goToSlide(newIndex)
        }
        ), 3e3)
    }
    ));
    function goToSlide(index) {
        const slides = document.querySelectorAll(".slide");
        const dots = document.querySelectorAll(".control-dot");
        slides.forEach((slide => slide.className = "slide hidden"));
        dots.forEach((dot => dot.classList.remove("active")));
        slides[index].className = "slide active";
        const prevIndex = index === 0 ? slides.length - 1 : index - 1;
        const nextIndex = (index + 1) % slides.length;
        slides[prevIndex].className = "slide prev";
        slides[nextIndex].className = "slide next";
        dots[index].classList.add("active")
    }
}
function setupMobileNavigation() {
    const mobileToggle = document.createElement("button");
    mobileToggle.className = "mobile-nav-toggle";
    mobileToggle.setAttribute("aria-label", "メニューを開閉");
    mobileToggle.innerHTML = `\n      <span></span>\n      <span></span>\n      <span></span>\n    `;
    const navOverlay = document.createElement("div");
    navOverlay.className = "nav-overlay";
    const headerInner = document.querySelector(".header__inner");
    headerInner.appendChild(mobileToggle);
    document.body.appendChild(navOverlay);
    const nav = document.querySelector(".header__nav");
    const dropdowns = document.querySelectorAll(".has-dropdown");
    mobileToggle.addEventListener("click", (function() {
        this.classList.toggle("active");
        nav.classList.toggle("active");
        navOverlay.classList.toggle("active");
        document.body.style.overflow = nav.classList.contains("active") ? "hidden" : ""
    }
    ));
    navOverlay.addEventListener("click", (function() {
        closeMobileMenu()
    }
    ));
    dropdowns.forEach((dropdown => {
        const link = dropdown.querySelector(".header__nav-link");
        link.addEventListener("click", (function(e) {
            if (window.innerWidth <= 991) {
                e.preventDefault();
                const isActive = dropdown.classList.contains("active");
                dropdowns.forEach((other => {
                    other.classList.remove("active")
                }
                ));
                if (!isActive) {
                    dropdown.classList.add("active")
                }
            }
        }
        ))
    }
    ));
    function closeMobileMenu() {
        mobileToggle.classList.remove("active");
        nav.classList.remove("active");
        navOverlay.classList.remove("active");
        document.body.style.overflow = "";
        dropdowns.forEach((dropdown => {
            dropdown.classList.remove("active")
        }
        ))
    }
    window.addEventListener("resize", (function() {
        if (window.innerWidth > 991) {
            closeMobileMenu()
        }
    }
    ));
    document.addEventListener("keydown", (function(e) {
        if (e.key === "Escape" && nav.classList.contains("active")) {
            closeMobileMenu()
        }
    }
    ))
}
document.addEventListener("DOMContentLoaded", (function() {
    setupMobileNavigation();
    window.addEventListener("scroll", (function() {
        const header = document.querySelector(".header");
        if (window.scrollY > 50) {
            header.classList.add("scrolled")
        } else {
            header.classList.remove("scrolled")
        }
    }
    ));
    const dropdownItems = document.querySelectorAll(".has-dropdown");
    dropdownItems.forEach((item => {
        const navLink = item.querySelector(".header__nav-link");
        const dropdownMenu = item.querySelector(".dropdown-menu");
        let timeoutId;
        if (window.innerWidth > 991) {
            item.addEventListener("mouseenter", (function() {
                clearTimeout(timeoutId);
                document.querySelectorAll(".dropdown-menu").forEach((menu => {
                    if (menu !== dropdownMenu) {
                        menu.style.opacity = "0";
                        menu.style.visibility = "hidden";
                        menu.style.pointerEvents = "none"
                    }
                }
                ));
                if (dropdownMenu) {
                    dropdownMenu.style.opacity = "1";
                    dropdownMenu.style.visibility = "visible";
                    dropdownMenu.style.pointerEvents = "auto";
                    dropdownMenu.style.transform = "translateX(-50%) translateY(0)"
                }
            }
            ));
            item.addEventListener("mouseleave", (function() {
                if (dropdownMenu) {
                    timeoutId = setTimeout((function() {
                        dropdownMenu.style.opacity = "0";
                        dropdownMenu.style.visibility = "hidden";
                        dropdownMenu.style.pointerEvents = "none";
                        dropdownMenu.style.transform = "translateX(-50%) translateY(10px)"
                    }
                    ), 300)
                }
            }
            ))
        }
        if (navLink && dropdownMenu) {
            navLink.addEventListener("click", (function(e) {
                if (window.innerWidth > 991) {
                    if (dropdownMenu.style.visibility !== "visible") {
                        e.preventDefault();
                        document.querySelectorAll(".dropdown-menu").forEach((menu => {
                            menu.style.opacity = "0";
                            menu.style.visibility = "hidden";
                            menu.style.pointerEvents = "none"
                        }
                        ));
                        dropdownMenu.style.opacity = "1";
                        dropdownMenu.style.visibility = "visible";
                        dropdownMenu.style.pointerEvents = "auto";
                        dropdownMenu.style.transform = "translateX(-50%) translateY(0)"
                    }
                }
            }
            ))
        }
    }
    ));
    document.addEventListener("click", (function(e) {
        if (!e.target.closest(".has-dropdown") && window.innerWidth > 991) {
            document.querySelectorAll(".dropdown-menu").forEach((menu => {
                menu.style.opacity = "0";
                menu.style.visibility = "hidden";
                menu.style.pointerEvents = "none"
            }
            ))
        }
    }
    ));
    window.addEventListener("scroll", (function() {
        if (window.innerWidth > 991) {
            document.querySelectorAll(".dropdown-menu").forEach((menu => {
                menu.style.opacity = "0";
                menu.style.visibility = "hidden";
                menu.style.pointerEvents = "none"
            }
            ))
        }
    }
    ));
    const heroSlideshow = document.getElementById("heroSlideshow");
    const heroSlideshowRegional = document.getElementById("heroSlideshowRegional");
    if (heroSlideshow) {
        setupHeroSlideshow("heroSlideshow")
    }
    if (heroSlideshowRegional) {
        setupHeroSlideshow("heroSlideshowRegional")
    }
    document.querySelectorAll('a[href^="#"]').forEach((anchor => {
        anchor.addEventListener("click", (function(e) {
            if (this.getAttribute("href").startsWith("#")) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute("href"));
                if (target) {
                    const headerHeight = document.querySelector(".header").offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: "smooth"
                    });
                    const mobileNav = document.querySelector(".header__nav");
                    const mobileToggle = document.querySelector(".mobile-nav-toggle");
                    const navOverlay = document.querySelector(".nav-overlay");
                    if (mobileNav && mobileNav.classList.contains("active")) {
                        mobileNav.classList.remove("active");
                        if (mobileToggle)
                            mobileToggle.classList.remove("active");
                        if (navOverlay)
                            navOverlay.classList.remove("active");
                        document.body.style.overflow = ""
                    }
                }
            }
        }
        ))
    }
    ));
    const scrollTopButton = document.createElement("button");
    scrollTopButton.classList.add("scroll-to-top");
    scrollTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(scrollTopButton);
    window.addEventListener("scroll", (function() {
        if (window.scrollY > 300) {
            scrollTopButton.classList.add("visible")
        } else {
            scrollTopButton.classList.remove("visible")
        }
    }
    ));
    scrollTopButton.addEventListener("click", (function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    }
    ));
    document.querySelectorAll(".work-card").forEach((card => {
        card.addEventListener("click", (function() {
            const title = this.querySelector(".work-card__title").textContent;
            window.location.href = `work-details.html?title=${encodeURIComponent(title)}`
        }
        ))
    }
    ));
    const loader = document.querySelector(".loader");
    if (loader) {
        setTimeout((function() {
            loader.classList.add("hidden");
            setTimeout((function() {
                loader.style.display = "none"
            }
            ), 500)
        }
        ), 500)
    }
}
));
document.addEventListener("DOMContentLoaded", (function() {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (function(event) {
            let isValid = true;
            const requiredFields = contactForm.querySelectorAll("[required]");
            requiredFields.forEach((function(field) {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add("input-error")
                } else {
                    field.classList.remove("input-error")
                }
            }
            ));
            const emailField = contactForm.querySelector("#email");
            if (emailField && emailField.value.trim()) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(emailField.value)) {
                    isValid = false;
                    emailField.classList.add("input-error")
                }
            }
            if (!isValid) {
                event.preventDefault();
                alert("入力内容に不備があります。必須項目をすべて入力してください。")
            }
        }
        ))
    }
}
));
