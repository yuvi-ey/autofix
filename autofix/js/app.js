// Main App Logic
// ================================
// AUTOFIX MAIN APP JS
// ================================

document.addEventListener("DOMContentLoaded", () => {

    initApp();

});

// ================================
// INIT APP
// ================================

function initApp() {

    setupNavigation();
    setupButtons();
    setupAnimations();
    setupServiceSelection();
    setupReviewStars();
    setupImagePreview();
    setupFakeTracking();

}

// ================================
// PAGE NAVIGATION
// ================================

function setupNavigation() {

    const navItems = document.querySelectorAll("[data-link]");

    navItems.forEach(item => {

        item.addEventListener("click", () => {

            const page = item.getAttribute("data-link");

            if (page) {
                window.location.href = page;
            }

        });

    });

}

// ================================
// BUTTON EFFECTS
// ================================

function setupButtons() {

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transform = "scale(1.02)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "scale(1)";

        });

        button.addEventListener("click", () => {

            button.classList.add("clicked");

            setTimeout(() => {

                button.classList.remove("clicked");

            }, 200);

        });

    });

}

// ================================
// PAGE ANIMATIONS
// ================================

function setupAnimations() {

    const animatedElements = document.querySelectorAll(
        ".card, .service-card, .mechanic-card"
    );

    animatedElements.forEach((element, index) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(20px)";

        setTimeout(() => {

            element.style.transition = "0.4s ease";

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }, index * 100);

    });

}

// ================================
// SERVICE SELECTION
// ================================

function setupServiceSelection() {

    const services = document.querySelectorAll(".service-card");

    services.forEach(service => {

        service.addEventListener("click", () => {

            const serviceName =
                service.getAttribute("data-service");

            localStorage.setItem(
                "selectedService",
                serviceName
            );

            services.forEach(card => {

                card.style.border =
                    "2px solid transparent";

            });

            service.style.border =
                "2px solid #ffcc00";

        });

    });

}

// ================================
// SAVE MECHANIC
// ================================

function selectMechanic(name, price, eta) {

    const mechanicData = {

        name: name,
        price: price,
        eta: eta

    };

    localStorage.setItem(
        "selectedMechanic",
        JSON.stringify(mechanicData)
    );

    window.location.href = "mechanic.html";

}

// ================================
// LOAD MECHANIC DATA
// ================================

function loadMechanicData() {

    const data = JSON.parse(
        localStorage.getItem("selectedMechanic")
    );

    if (!data) return;

    const mechanicName =
        document.getElementById("mechanicName");

    const mechanicPrice =
        document.getElementById("mechanicPrice");

    const mechanicETA =
        document.getElementById("mechanicETA");

    if (mechanicName)
        mechanicName.textContent = data.name;

    if (mechanicPrice)
        mechanicPrice.textContent = "₹" + data.price;

    if (mechanicETA)
        mechanicETA.textContent = data.eta;

}

// ================================
// BOOK SERVICE
// ================================

function confirmBooking() {

    const booking = {

        service:
            localStorage.getItem("selectedService"),

        mechanic: JSON.parse(
            localStorage.getItem("selectedMechanic")
        ),

        date: new Date().toLocaleString(),

        status: "confirmed"

    };

    localStorage.setItem(
        "booking",
        JSON.stringify(booking)
    );

    alert("Booking Confirmed 🚗");

    window.location.href = "tracking.html";

}

// ================================
// LOAD BOOKING DETAILS
// ================================

function loadBookingData() {

    const booking = JSON.parse(
        localStorage.getItem("booking")
    );

    if (!booking) return;

    const service =
        document.getElementById("bookingService");

    const mechanic =
        document.getElementById("bookingMechanic");

    const amount =
        document.getElementById("bookingAmount");

    if (service)
        service.textContent = booking.service;

    if (mechanic)
        mechanic.textContent = booking.mechanic.name;

    if (amount)
        amount.textContent =
            "₹" + booking.mechanic.price;

}

// ================================
// REVIEW STARS
// ================================

function setupReviewStars() {

    const stars = document.querySelectorAll(".star");

    stars.forEach((star, index) => {

        star.addEventListener("click", () => {

            localStorage.setItem(
                "rating",
                index + 1
            );

            stars.forEach((s, i) => {

                if (i <= index) {

                    s.style.color = "#ffcc00";

                } else {

                    s.style.color = "#555";

                }

            });

        });

    });

}

// ================================
// SAVE REVIEW
// ================================

function submitReview() {

    const reviewText =
        document.getElementById("reviewText");

    const review = {

        rating:
            localStorage.getItem("rating"),

        review:
            reviewText.value,

        date:
            new Date().toLocaleString()

    };

    localStorage.setItem(
        "review",
        JSON.stringify(review)
    );

    alert("Review Submitted ⭐");

    window.location.href = "home.html";

}

// ================================
// IMAGE PREVIEW
// ================================

function setupImagePreview() {

    const uploadInput =
        document.getElementById("uploadImage");

    const preview =
        document.getElementById("previewImage");

    if (!uploadInput || !preview) return;

    uploadInput.addEventListener("change", e => {

        const file = e.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function(event) {

            preview.src = event.target.result;

        };

        reader.readAsDataURL(file);

    });

}

// ================================
// FAKE TRACKING
// ================================

function setupFakeTracking() {

    const etaElement =
        document.getElementById("liveETA");

    if (!etaElement) return;

    let eta = 10;

    const interval = setInterval(() => {

        eta--;

        etaElement.textContent =
            eta + " mins";

        if (eta <= 0) {

            clearInterval(interval);

            etaElement.textContent =
                "Arrived";

        }

    }, 6000);

}

// ================================
// LOADING SCREEN
// ================================

function showLoader() {

    const loader =
        document.getElementById("loader");

    if (!loader) return;

    loader.style.display = "flex";

}

function hideLoader() {

    const loader =
        document.getElementById("loader");

    if (!loader) return;

    loader.style.display = "none";

}

// ================================
// LOGOUT
// ================================

function logout() {

    localStorage.removeItem("user");

    alert("Logged Out");

    window.location.href = "index.html";

}

// ================================
// AUTO LOAD DATA
// ================================

loadMechanicData();
loadBookingData();