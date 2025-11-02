// ============================================
// 7Sports - Main JavaScript
// ============================================

document.addEventListener("DOMContentLoaded", function () {
    // ============================================
    // Mobile Menu Toggle
    // ============================================
    const mobileMenuToggle = document.getElementById("mobileMenuToggle");
    const mainNav = document.getElementById("mainNav");

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("active");
            this.classList.toggle("active");
        });

        // Close menu when clicking outside
        document.addEventListener("click", function (e) {
            if (
                !mobileMenuToggle.contains(e.target) &&
                !mainNav.contains(e.target)
            ) {
                mainNav.classList.remove("active");
                mobileMenuToggle.classList.remove("active");
            }
        });
    }

    // ============================================
    // Sticky Header on Scroll
    // ============================================
    const mainHeader = document.getElementById("mainHeader");
    let lastScroll = 0;

    window.addEventListener("scroll", function () {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            mainHeader.classList.add("scrolled");
        } else {
            mainHeader.classList.remove("scrolled");
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // Testimonial Carousel
    // ============================================
    const testimonialCards = document.querySelectorAll(".testimonial-card");
    const testimonialDots = document.querySelectorAll(".testimonial-dots .dot");
    let currentTestimonial = 0;
    let testimonialInterval;

    function showTestimonial(index) {
        testimonialCards.forEach((card) => card.classList.remove("active"));
        testimonialDots.forEach((dot) => dot.classList.remove("active"));

        if (testimonialCards[index]) {
            testimonialCards[index].classList.add("active");
        }
        if (testimonialDots[index]) {
            testimonialDots[index].classList.add("active");
        }
    }

    function nextTestimonial() {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }

    function startTestimonialCarousel() {
        testimonialInterval = setInterval(nextTestimonial, 5000);
    }

    function stopTestimonialCarousel() {
        clearInterval(testimonialInterval);
    }

    if (testimonialCards.length > 0) {
        showTestimonial(0);
        startTestimonialCarousel();

        testimonialDots.forEach((dot, index) => {
            dot.addEventListener("click", function () {
                currentTestimonial = index;
                showTestimonial(index);
                stopTestimonialCarousel();
                startTestimonialCarousel();
            });
        });
    }

    // ============================================
    // Floating Help Button & Modal
    // ============================================
    const floatingHelpBtn = document.getElementById("floatingHelpBtn");
    const helpModal = document.getElementById("helpModal");
    const helpModalClose = document.getElementById("helpModalClose");

    if (floatingHelpBtn && helpModal) {
        floatingHelpBtn.addEventListener("click", function () {
            helpModal.classList.add("active");
        });

        if (helpModalClose) {
            helpModalClose.addEventListener("click", function () {
                helpModal.classList.remove("active");
            });
        }

        helpModal.addEventListener("click", function (e) {
            if (e.target === helpModal) {
                helpModal.classList.remove("active");
            }
        });
    }

    // ============================================
    // Quick Find Bar - Landing Page
    // ============================================
    const findProgramBtn = document.getElementById("findProgramBtn");
    const sportSelect = document.getElementById("sportSelect");
    const ageSelect = document.getElementById("ageSelect");
    const locationSelect = document.getElementById("locationSelect");

    if (findProgramBtn) {
        findProgramBtn.addEventListener("click", function () {
            const sport = sportSelect ? sportSelect.value : "";
            const age = ageSelect ? ageSelect.value : "";
            const location = locationSelect ? locationSelect.value : "";

            let url = "find-program.html?";
            const params = [];

            if (sport) params.push(`sport=${sport}`);
            if (age) params.push(`age=${age}`);
            if (location) params.push(`location=${location}`);

            url += params.join("&");
            window.location.href = url;
        });
    }

    // ============================================
    // Program Accordions - Programs Page
    // ============================================
    const accordionToggles = document.querySelectorAll(".accordion-toggle");

    accordionToggles.forEach((toggle) => {
        toggle.addEventListener("click", function () {
            const targetId = this.getAttribute("data-target");
            const content = document.getElementById(targetId);

            // Toggle active state
            this.classList.toggle("active");

            if (content) {
                content.classList.toggle("active");
            }
        });
    });

    // ============================================
    // Filter & Search - Find My Program Page
    // ============================================
    const searchBtn = document.getElementById("searchBtn");
    const resetFilters = document.getElementById("resetFilters");
    const filterSport = document.getElementById("filterSport");
    const filterAge = document.getElementById("filterAge");
    const filterDistance = document.getElementById("filterDistance");
    const resultsGrid = document.getElementById("resultsGrid");
    const resultsCount = document.getElementById("resultsCount");
    const noResults = document.getElementById("noResults");

    function filterPrograms() {
        if (!resultsGrid) return;

        const sportValue = filterSport ? filterSport.value.toLowerCase() : "";
        const ageValue = filterAge ? filterAge.value : "";
        const distanceValue = filterDistance
            ? parseFloat(filterDistance.value)
            : Infinity;

        const programCards = resultsGrid.querySelectorAll(
            ".program-result-card"
        );
        let visibleCount = 0;

        programCards.forEach((card) => {
            const cardSport = card.getAttribute("data-sport").toLowerCase();
            const cardAge = card.getAttribute("data-age");
            const cardDistance = parseFloat(card.getAttribute("data-distance"));

            let showCard = true;

            if (sportValue && cardSport !== sportValue) {
                showCard = false;
            }

            if (ageValue && cardAge !== ageValue) {
                showCard = false;
            }

            if (cardDistance > distanceValue) {
                showCard = false;
            }

            if (showCard) {
                card.style.display = "block";
                visibleCount++;
            } else {
                card.style.display = "none";
            }
        });

        // Update results count
        if (resultsCount) {
            resultsCount.textContent = `Showing ${visibleCount} program${
                visibleCount !== 1 ? "s" : ""
            }`;
        }

        // Show/hide no results message
        if (noResults) {
            if (visibleCount === 0) {
                resultsGrid.style.display = "none";
                noResults.style.display = "block";
            } else {
                resultsGrid.style.display = "grid";
                noResults.style.display = "none";
            }
        }

        // Update map markers if map exists
        if (typeof window.mapFilterMarkers === "function") {
            const mapVisibleCount = window.mapFilterMarkers(
                sportValue,
                ageValue,
                distanceValue
            );
            console.log(`Map updated: ${mapVisibleCount} markers visible`);
        }
    }

    if (searchBtn) {
        searchBtn.addEventListener("click", filterPrograms);
    }

    if (resetFilters) {
        resetFilters.addEventListener("click", function () {
            if (filterSport) filterSport.value = "";
            if (filterAge) filterAge.value = "";
            if (filterDistance) filterDistance.value = "10";
            filterPrograms();
        });
    }

    // Clear filters button in no results
    const clearFiltersBtn = document.getElementById("clearFiltersBtn");
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener("click", function () {
            if (filterSport) filterSport.value = "";
            if (filterAge) filterAge.value = "";
            if (filterDistance) filterDistance.value = "10";
            filterPrograms();
        });
    }

    // Use My Location button - handled by map.js
    // The map.js file now handles geolocation functionality

    // Apply filters from URL parameters
    function applyFiltersFromURL() {
        const urlParams = new URLSearchParams(window.location.search);

        const sport = urlParams.get("sport");
        const age = urlParams.get("age");
        const location = urlParams.get("location");

        if (sport && filterSport) {
            filterSport.value = sport;
        }

        if (age && filterAge) {
            filterAge.value = age;
        }

        if (resultsGrid) {
            filterPrograms();
        }
    }

    applyFiltersFromURL();

    // ============================================
    // Region Tabs - Locations Page
    // ============================================
    const regionTabs = document.querySelectorAll(".region-tab");
    const regionContents = document.querySelectorAll(".region-content");

    regionTabs.forEach((tab) => {
        tab.addEventListener("click", function () {
            const targetRegion = this.getAttribute("data-region");

            // Remove active class from all tabs and contents
            regionTabs.forEach((t) => t.classList.remove("active"));
            regionContents.forEach((c) => c.classList.remove("active"));

            // Add active class to clicked tab
            this.classList.add("active");

            // Show corresponding content
            const targetContent = document.getElementById(targetRegion);
            if (targetContent) {
                targetContent.classList.add("active");
            }
        });
    });

    // ============================================
    // FAQ Accordions & Search
    // ============================================
    const faqQuestions = document.querySelectorAll(".faq-question");
    const faqSearch = document.getElementById("faqSearch");

    faqQuestions.forEach((question) => {
        question.addEventListener("click", function () {
            const answer = this.nextElementSibling;

            // Toggle active state
            this.classList.toggle("active");

            if (answer) {
                answer.classList.toggle("active");
            }
        });
    });

    // FAQ Search functionality
    if (faqSearch) {
        faqSearch.addEventListener("input", function () {
            const searchTerm = this.value.toLowerCase();
            const faqItems = document.querySelectorAll(".faq-item");

            faqItems.forEach((item) => {
                const question = item.querySelector(".faq-question");
                const answer = item.querySelector(".faq-answer");

                if (question && answer) {
                    const questionText = question.textContent.toLowerCase();
                    const answerText = answer.textContent.toLowerCase();
                    const keywords =
                        question.getAttribute("data-keywords") || "";

                    if (
                        questionText.includes(searchTerm) ||
                        answerText.includes(searchTerm) ||
                        keywords.includes(searchTerm)
                    ) {
                        item.style.display = "block";

                        // Highlight matches if search term is not empty
                        if (searchTerm.length > 0) {
                            question.classList.add("active");
                            answer.classList.add("active");
                        }
                    } else {
                        item.style.display = "none";
                    }
                }
            });

            // Show all if search is empty
            if (searchTerm.length === 0) {
                faqItems.forEach((item) => {
                    item.style.display = "block";
                    const question = item.querySelector(".faq-question");
                    const answer = item.querySelector(".faq-answer");
                    if (question) question.classList.remove("active");
                    if (answer) answer.classList.remove("active");
                });
            }
        });
    }

    // ============================================
    // Scroll Animations
    // ============================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    const animatedElements = document.querySelectorAll(
        ".fade-in, .fade-in-up, .fade-in-left, .fade-in-right"
    );
    animatedElements.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(20px)";
        observer.observe(el);
    });

    // Service cards staggered animation
    const serviceCards = document.querySelectorAll(".service-card");
    serviceCards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {
            observer.observe(card);
        }, index * 100);
    });

    // ============================================
    // Smooth Scroll to Anchor Links
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href !== "#" && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = mainHeader
                        ? mainHeader.offsetHeight
                        : 0;
                    const targetPosition = target.offsetTop - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: "smooth",
                    });
                }
            }
        });
    });

    // ============================================
    // Map Integration
    // ============================================
    // Map pins and interactions are now handled by Leaflet in map.js
    // The interactive map provides click, hover, and popup functionality

    // ============================================
    // Form Validation (if needed for future contact forms)
    // ============================================
    const forms = document.querySelectorAll("form");

    forms.forEach((form) => {
        form.addEventListener("submit", function (e) {
            let isValid = true;
            const requiredFields = form.querySelectorAll("[required]");

            requiredFields.forEach((field) => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = "#E53935";
                } else {
                    field.style.borderColor = "";
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert("Please fill in all required fields.");
            }
        });
    });

    // ============================================
    // Language Toggle
    // ============================================
    // Language toggle is now handled by translator.js
    // It provides real-time translation using a free API

    // ============================================
    // Loading State for Register Buttons
    // ============================================
    const registerButtons = document.querySelectorAll('a[href="#"]');

    registerButtons.forEach((btn) => {
        if (btn.textContent.includes("Register")) {
            btn.addEventListener("click", function (e) {
                e.preventDefault();
                const originalText = this.textContent;
                this.textContent = "Loading...";
                this.style.pointerEvents = "none";

                setTimeout(() => {
                    alert(
                        "Registration form will open here.\n\nThis is a demo mockup."
                    );
                    this.textContent = originalText;
                    this.style.pointerEvents = "auto";
                }, 500);
            });
        }
    });

    // ============================================
    // Initialize tooltips and hover effects
    // ============================================
    const cards = document.querySelectorAll(
        ".service-card, .location-card, .coach-card"
    );

    cards.forEach((card) => {
        card.addEventListener("mouseenter", function () {
            this.style.transition = "all 0.3s ease";
        });
    });

    // ============================================
    // Performance: Lazy load images (if added later)
    // ============================================
    if ("IntersectionObserver" in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add("loaded");
                        observer.unobserve(img);
                    }
                }
            });
        });

        const lazyImages = document.querySelectorAll("img[data-src]");
        lazyImages.forEach((img) => imageObserver.observe(img));
    }

    // ============================================
    // Console welcome message
    // ============================================
    console.log(
        "%c7Sports",
        "font-size: 24px; font-weight: bold; color: #E53935;"
    );
    console.log(
        "%cClear Confidence Design System",
        "font-size: 14px; color: #666;"
    );
    console.log("Website mockup loaded successfully ✓");
});

// ============================================
// Utility Functions
// ============================================

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => (inThrottle = false), limit);
        }
    };
}

// Get query parameters
function getQueryParam(param) {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(param);
}

// Smooth scroll to element
function scrollToElement(element, offset = 0) {
    const targetPosition = element.offsetTop - offset;
    window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
    });
}
