/* =========================================================
   ANDIJON MEDICAL CENTER — VANILLA JAVASCRIPT
   Barcha interaktiv funksiyalar to'plami
========================================================= */

/**
 * ADMINISTRATOR UCHUN NARXLAR RO'YXATI (NAMUNAVIY)
 * Ushbu massivdagi narxlarni o'zgartirsangiz, saytdagi jadval avtomatik yangilanadi.
 */
const PRICES_DATA = [
    { id: 1, name: "Kardiolog maslahati va EKG", department: "Kardiologiya", duration: "30 daqiqa", price: "120 000 so‘m" },
    { id: 2, name: "Yurak UZI tekshiruvi (ExoKG)", department: "Kardiologiya", duration: "30 daqiqa", price: "150 000 so‘m" },
    { id: 3, name: "Nevropatolog birlamchi ko‘rigi", department: "Nevrologiya", duration: "30 daqiqa", price: "110 000 so‘m" },
    { id: 4, name: "Pediatr maslahati va ko‘rigi", department: "Pediatriya", duration: "25 daqiqa", price: "100 000 so‘m" },
    { id: 5, name: "Stomatologik ko‘rik va tish tozalash", department: "Stomatologiya", duration: "40 daqiqa", price: "180 000 so‘m" },
    { id: 6, name: "Oftalmolog kompyuter diagnostikasi", department: "Oftalmologiya", duration: "30 daqiqa", price: "115 000 so‘m" },
    { id: 7, name: "Dermatolog ko‘rigi va dermatoskopiya", department: "Dermatologiya", duration: "25 daqiqa", price: "110 000 so‘m" },
    { id: 8, name: "Urolog maslahati", department: "Urologiya", duration: "30 daqiqa", price: "120 000 so‘m" },
    { id: 9, name: "Ginekolog ko‘rigi va maslahati", department: "Ginekologiya", duration: "30 daqiqa", price: "125 000 so‘m" },
    { id: 10, name: "Umumiy qon va peshob tahlili", department: "Laboratoriya", duration: "15 daqiqa", price: "65 000 so‘m" },
    { id: 11, name: "Ichki a'zolar kompleks UZI diagnostikasi", department: "UZI diagnostikasi", duration: "30 daqiqa", price: "140 000 so‘m" }
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. Narxlar jadvalini yuklash
    renderPricesTable();

    // 2. Mobil menyu boshqaruvi
    initMobileMenu();

    // 3. Xizmatlar va Shifokorlar qidiruvi
    initSearchFilters();

    // 4. Shifokor yoki xizmat kartasidan "Qabulga yozilish" tugmasi bosilganda formani to'ldirish
    initQuickBookingButtons();

    // 5. Qabulga yozilish formasi va validatsiya (Demo rejim)
    initAppointmentForm();

    // 6. Bemorlar fikrlari slideri
    initReviewsSlider();

    // 7. Galereya rasmlarini kattalashtirish (Lightbox)
    initGalleryLightbox();

    // 8. Scroll animatsiyalari, Header soyasi va Yuqoriga qaytish tugmasi
    initScrollEffects();
});

/* ---------------------------------------------------------
   1. NARXLAR JADVALINI GENERATSIYA QILISH
--------------------------------------------------------- */
function renderPricesTable() {
    const tbody = document.getElementById("prices-table-body");
    if (!tbody) return;

    tbody.innerHTML = PRICES_DATA.map((item, index) => `
        <tr>
            <td><strong>${index + 1}</strong></td>
            <td><strong>${item.name}</strong></td>
            <td><span class="dept-tag">${item.department}</span></td>
            <td>${item.duration}</td>
            <td><span class="price-badge">${item.price}</span></td>
            <td>
                <a href="#appointment" class="btn btn-outline btn-sm price-book-btn" data-service="${item.department}">
                    Yozilish
                </a>
            </td>
        </tr>
    `).join("");
}

/* ---------------------------------------------------------
   2. MOBIL MENYU OCHILISHI VA YOPILISHI
--------------------------------------------------------- */
function initMobileMenu() {
    const toggleBtn = document.getElementById("mobile-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = document.querySelectorAll(".nav-link, .nav-mobile-cta a");

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        const icon = toggleBtn.querySelector("i");
        icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    });

    // Havola bosilganda mobil menyuni yopish
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("open");
            const icon = toggleBtn.querySelector("i");
            if (icon) icon.className = "fa-solid fa-bars";
        });
    });
}

/* ---------------------------------------------------------
   3. XIZMATLAR VA SHIFOKORLARNI QIDIRISH
--------------------------------------------------------- */
function initSearchFilters() {
    // Xizmatlar qidiruvi
    const serviceInput = document.getElementById("service-search");
    const clearServiceBtn = document.getElementById("clear-service-search");
    const serviceCards = document.querySelectorAll(".service-card");
    const noServicesMsg = document.getElementById("no-services-msg");

    if (serviceInput) {
        const filterServices = () => {
            const query = serviceInput.value.trim().toLowerCase();
            clearServiceBtn.style.display = query.length > 0 ? "block" : "none";
            let visibleCount = 0;

            serviceCards.forEach(card => {
                const keywords = card.getAttribute("data-name") || "";
                const title = card.querySelector("h3").textContent.toLowerCase();
                const desc = card.querySelector("p").textContent.toLowerCase();

                if (keywords.includes(query) || title.includes(query) || desc.includes(query)) {
                    card.style.display = "flex";
                    visibleCount++;
                } else {
                    card.style.display = "none";
                }
            });

            if (noServicesMsg) {
                noServicesMsg.style.display = visibleCount === 0 ? "block" : "none";
            }
        };

        serviceInput.addEventListener("input", filterServices);
        clearServiceBtn.addEventListener("click", () => {
            serviceInput.value = "";
            filterServices();
            serviceInput.focus();
        });
    }

    // Shifokorlar qidiruvi
    const doctorInput = document.getElementById("doctor-search");
    const clearDoctorBtn = document.getElementById("clear-doctor-search");
    const doctorCards = document.querySelectorAll(".doctor-card");
    const noDoctorsMsg = document.getElementById("no-doctors-msg");

    if (doctorInput) {
        const filterDoctors = () => {
            const query = doctorInput.value.trim().toLowerCase();
            clearDoctorBtn.style.display = query.length > 0 ? "block" : "none";
            let visibleCount = 0;

            doctorCards.forEach(card => {
                const keywords = card.getAttribute("data-doctor") || "";
                const name = card.querySelector("h3").textContent.toLowerCase();
                const spec = card.querySelector(".doctor-spec").textContent.toLowerCase();

                if (keywords.includes(query) || name.includes(query) || spec.includes(query)) {
                    card.style.display = "block";
                    visibleCount++;
                } else {
                    card.style.display = "none";
                }
            });

            if (noDoctorsMsg) {
                noDoctorsMsg.style.display = visibleCount === 0 ? "block" : "none";
            }
        };

        doctorInput.addEventListener("input", filterDoctors);
        clearDoctorBtn.addEventListener("click", () => {
            doctorInput.value = "";
            filterDoctors();
            doctorInput.focus();
        });
    }
}

/* ---------------------------------------------------------
   4. KARTALARDAN TO'G'RIDAN-TO'G'RI QABULGA YOZILISH
--------------------------------------------------------- */
function initQuickBookingButtons() {
    const doctorSelect = document.getElementById("doctor-select");
    const appointmentSection = document.getElementById("appointment");

    // Shifokor kartasidagi tugma
    document.querySelectorAll(".book-doctor-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const docName = btn.getAttribute("data-doctor-name");
            if (doctorSelect && docName) {
                doctorSelect.value = docName;
            }
            if (appointmentSection) {
                appointmentSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Xizmat kartasi yoki narxlar jadvalidagi havola
    document.addEventListener("click", (e) => {
        const trigger = e.target.closest(".service-link, .price-book-btn");
        if (!trigger || !doctorSelect) return;

        const serviceName = trigger.getAttribute("data-service");
        if (serviceName) {
            // Select ichidan mos variantni topish
            for (let option of doctorSelect.options) {
                if (option.value.toLowerCase().includes(serviceName.toLowerCase().slice(0, 6))) {
                    doctorSelect.value = option.value;
                    break;
                }
            }
        }
    });
}

/* ---------------------------------------------------------
   5. QABULGA YOZILISH FORMASI VA TEKSHIRUV (DEMO REJIM)
--------------------------------------------------------- */
function initAppointmentForm() {
    const form = document.getElementById("appointment-form");
    const successBox = document.getElementById("form-success-message");
    const successDetails = document.getElementById("success-details");
    const resetBtn = document.getElementById("reset-form-btn");
    const dateInput = document.getElementById("appointment-date");

    if (!form) return;

    // Bugungi sanadan oldingi kunlarni tanlashni cheklash
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
    }

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameInput = document.getElementById("patient-name");
        const phoneInput = document.getElementById("patient-phone");
        const doctorSelect = document.getElementById("doctor-select");
        const timeSelect = document.getElementById("appointment-time");
        const noteInput = document.getElementById("patient-note");

        let isValid = true;

        // 1. Ism tekshiruvi
        if (nameInput.value.trim().length < 3) {
            setError(nameInput, "error-name", "Iltimos, bemorning to‘liq ismini kiriting (kamida 3 ta harf).");
            isValid = false;
        } else {
            clearError(nameInput, "error-name");
        }

        // 2. Telefon raqam tekshiruvi (kamida 9 ta raqam)
        const digitsOnly = phoneInput.value.replace(/\D/g, "");
        if (digitsOnly.length < 9) {
            setError(phoneInput, "error-phone", "Iltimos, to‘g‘ri telefon raqamini kiriting (masalan: +998 90 123 45 67).");
            isValid = false;
        } else {
            clearError(phoneInput, "error-phone");
        }

        // 3. Shifokor tanlash tekshiruvi
        if (!doctorSelect.value) {
            setError(doctorSelect, "error-doctor", "Iltimos, shifokor yoki tibbiy yo‘nalishni tanlang.");
            isValid = false;
        } else {
            clearError(doctorSelect, "error-doctor");
        }

        // 4. Sana tekshiruvi
        if (!dateInput.value) {
            setError(dateInput, "error-date", "Iltimos, qabul sanasini tanlang.");
            isValid = false;
        } else {
            clearError(dateInput, "error-date");
        }

        // 5. Vaqt tekshiruvi
        if (!timeSelect.value) {
            setError(timeSelect, "error-time", "Iltimos, qabul vaqtini tanlang.");
            isValid = false;
        } else {
            clearError(timeSelect, "error-time");
        }

        // Agar barcha maydonlar to'g'ri to'ldirilgan bo'lsa
        if (isValid) {
            const noteText = noteInput.value.trim() ? `Izoh: "${noteInput.value.trim()}"` : "";
            successDetails.innerHTML = `
                Hurmatli <strong>${escapeHTML(nameInput.value.trim())}</strong>, sizning 
                <strong>${escapeHTML(doctorSelect.value)}</strong> qabuliga 
                <strong>${dateInput.value}</strong> kuni soat <strong>${timeSelect.value}</strong> ga 
                so‘rovingiz shakllantirildi. Telefon: <strong>${escapeHTML(phoneInput.value.trim())}</strong>. ${escapeHTML(noteText)}
            `;

            form.style.display = "none";
            successBox.style.display = "block";
        }
    });

    if (resetBtn) {
        resetBtn.addEventListener("click", () => {
            form.reset();
            successBox.style.display = "none";
            form.style.display = "block";
        });
    }
}

function setError(inputEl, errorId, message) {
    inputEl.classList.add("invalid");
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = message;
}

function clearError(inputEl, errorId) {
    inputEl.classList.remove("invalid");
    const errEl = document.getElementById(errorId);
    if (errEl) errEl.textContent = "";
}

function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

/* ---------------------------------------------------------
   6. BEMORLAR FIKRLARI SLIDERI
--------------------------------------------------------- */
function initReviewsSlider() {
    const track = document.getElementById("reviews-track");
    const prevBtn = document.getElementById("prev-review");
    const nextBtn = document.getElementById("next-review");
    const dotsContainer = document.getElementById("slider-dots");

    if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

    const slides = track.querySelectorAll(".review-card");
    let currentIndex = 0;

    // Nuqtachalarni (dots) yaratish
    slides.forEach((_, idx) => {
        const dot = document.createElement("button");
        dot.className = idx === 0 ? "dot active" : "dot";
        dot.setAttribute("aria-label", `${idx + 1}-fikrga o‘tish`);
        dot.addEventListener("click", () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".dot");

    function goToSlide(index) {
        if (index < 0) {
            currentIndex = slides.length - 1;
        } else if (index >= slides.length) {
            currentIndex = 0;
        } else {
            currentIndex = index;
        }

        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle("active", i === currentIndex));
    }

    prevBtn.addEventListener("click", () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener("click", () => goToSlide(currentIndex + 1));

    // Har 6 soniyada avtomatik almashish
    setInterval(() => {
        goToSlide(currentIndex + 1);
    }, 6000);
}

/* ---------------------------------------------------------
   7. GALEREYA RASMLARINI KATTALASHTIRISH (LIGHTBOX)
--------------------------------------------------------- */
function initGalleryLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    const galleryItems = document.querySelectorAll(".gallery-item");

    if (!lightbox || !lightboxImg) return;

    galleryItems.forEach(item => {
        item.addEventListener("click", () => {
            const img = item.querySelector("img");
            const caption = item.getAttribute("data-caption") || img.alt;

            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt;
            lightboxCaption.textContent = caption;
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    const closeLightbox = () => {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
    };

    closeBtn.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("open")) {
            closeLightbox();
        }
    });
}

/* ---------------------------------------------------------
   8. SCROLL ANIMATSIYALARI VA YUQORIGA QAYTISH TUGMASI
--------------------------------------------------------- */
function initScrollEffects() {
    const header = document.getElementById("header");
    const scrollTopBtn = document.getElementById("scroll-top-btn");
    const revealElements = document.querySelectorAll(".reveal");
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    // Scroll reveal kuzatuvchisi
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach(el => observer.observe(el));

    // Scroll hodisasi
    window.addEventListener("scroll", () => {
        const scrollY = window.scrollY;

        // Header soyasi
        if (header) {
            header.classList.toggle("scrolled", scrollY > 30);
        }

        // Yuqoriga qaytish tugmasi
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle("visible", scrollY > 450);
        }

        // Aktiv menyu havolasini belgilash
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute("id");

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove("active");
                    if (link.getAttribute("href") === `#${sectionId}`) {
                        link.classList.add("active");
                    }
                });
            }
        });
    });

    // Yuqoriga silliq qaytish
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
}
