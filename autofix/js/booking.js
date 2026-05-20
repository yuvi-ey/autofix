// Booking Logic
// ================================
// AUTOFIX BOOKING JS
// ================================

// ================================
// SELECT SERVICE
// ================================

function selectService(serviceName, price) {

    const serviceData = {

        name: serviceName,
        price: price

    };

    localStorage.setItem(
        "selectedService",
        JSON.stringify(serviceData)
    );

    showToast(serviceName + " selected 🚗");

}

// ================================
// SELECT MECHANIC
// ================================

function chooseMechanic(name, price, eta, distance) {

    const mechanic = {

        name: name,
        price: price,
        eta: eta,
        distance: distance

    };

    localStorage.setItem(
        "selectedMechanic",
        JSON.stringify(mechanic)
    );

    window.location.href = "mechanic.html";

}

// ================================
// LOAD SELECTED SERVICE
// ================================

function loadSelectedService() {

    const service = JSON.parse(
        localStorage.getItem("selectedService")
    );

    if (!service) return;

    const serviceName =
        document.getElementById("selectedService");

    const servicePrice =
        document.getElementById("servicePrice");

    if (serviceName)
        serviceName.textContent = service.name;

    if (servicePrice)
        servicePrice.textContent = "₹" + service.price;

}

// ================================
// LOAD SELECTED MECHANIC
// ================================

function loadSelectedMechanic() {

    const mechanic = JSON.parse(
        localStorage.getItem("selectedMechanic")
    );

    if (!mechanic) return;

    const mechanicName =
        document.getElementById("mechanicName");

    const mechanicPrice =
        document.getElementById("mechanicPrice");

    const mechanicETA =
        document.getElementById("mechanicETA");

    const mechanicDistance =
        document.getElementById("mechanicDistance");

    if (mechanicName)
        mechanicName.textContent = mechanic.name;

    if (mechanicPrice)
        mechanicPrice.textContent =
            "₹" + mechanic.price;

    if (mechanicETA)
        mechanicETA.textContent =
            mechanic.eta + " mins";

    if (mechanicDistance)
        mechanicDistance.textContent =
            mechanic.distance + " km away";

}

// ================================
// CREATE BOOKING
// ================================

function createBooking() {

    const service = JSON.parse(
        localStorage.getItem("selectedService")
    );

    const mechanic = JSON.parse(
        localStorage.getItem("selectedMechanic")
    );

    if (!service || !mechanic) {

        alert("Please select service & mechanic");

        return;

    }

    const booking = {

        id: "BK" + Date.now(),

        service: service.name,

        servicePrice: service.price,

        mechanicName: mechanic.name,

        mechanicPrice: mechanic.price,

        eta: mechanic.eta,

        distance: mechanic.distance,

        status: "Confirmed",

        paymentMethod: "Cash",

        location: "Bandra West, Mumbai",

        bookingTime:
            new Date().toLocaleString()

    };

    localStorage.setItem(
        "currentBooking",
        JSON.stringify(booking)
    );

    showToast("Booking Confirmed ✅");

    setTimeout(() => {

        window.location.href = "tracking.html";

    }, 1200);

}

// ================================
// LOAD BOOKING DETAILS
// ================================

function loadBookingDetails() {

    const booking = JSON.parse(
        localStorage.getItem("currentBooking")
    );

    if (!booking) return;

    setText("bookingId", booking.id);
    setText("bookingService", booking.service);
    setText("bookingPrice", "₹" + booking.mechanicPrice);
    setText("bookingMechanic", booking.mechanicName);
    setText("bookingETA", booking.eta + " mins");
    setText("bookingDistance", booking.distance + " km");
    setText("bookingLocation", booking.location);
    setText("bookingPayment", booking.paymentMethod);
    setText("bookingStatus", booking.status);
    setText("bookingTime", booking.bookingTime);

}

// ================================
// CANCEL BOOKING
// ================================

function cancelBooking() {

    const confirmCancel = confirm(
        "Cancel this booking?"
    );

    if (!confirmCancel) return;

    localStorage.removeItem("currentBooking");

    showToast("Booking Cancelled ❌");

    setTimeout(() => {

        window.location.href = "home.html";

    }, 1000);

}

// ================================
// START SERVICE
// ================================

function startService() {

    const booking = JSON.parse(
        localStorage.getItem("currentBooking")
    );

    if (!booking) return;

    booking.status = "In Progress";

    localStorage.setItem(
        "currentBooking",
        JSON.stringify(booking)
    );

    showToast("Service Started 🔧");

    setTimeout(() => {

        window.location.href = "progress.html";

    }, 1200);

}

// ================================
// COMPLETE SERVICE
// ================================

function completeService() {

    const booking = JSON.parse(
        localStorage.getItem("currentBooking")
    );

    if (!booking) return;

    booking.status = "Completed";

    localStorage.setItem(
        "currentBooking",
        JSON.stringify(booking)
    );

    showToast("Service Completed 🎉");

    setTimeout(() => {

        window.location.href = "review.html";

    }, 1200);

}

// ================================
// SAVE PAYMENT METHOD
// ================================

function selectPayment(method) {

    const booking = JSON.parse(
        localStorage.getItem("currentBooking")
    );

    if (!booking) return;

    booking.paymentMethod = method;

    localStorage.setItem(
        "currentBooking",
        JSON.stringify(booking)
    );

    showToast(method + " selected 💳");

}

// ================================
// TOAST MESSAGE
// ================================

function showToast(message) {

    let toast = document.getElementById("toast");

    if (!toast) {

        toast = document.createElement("div");

        toast.id = "toast";

        document.body.appendChild(toast);

    }

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.background = "#ffcc00";
    toast.style.color = "#000";
    toast.style.padding = "14px 22px";
    toast.style.borderRadius = "14px";
    toast.style.fontWeight = "600";
    toast.style.zIndex = "9999";
    toast.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.3)";

    toast.style.opacity = "1";

    setTimeout(() => {

        toast.style.opacity = "0";

    }, 2500);

}

// ================================
// HELPER FUNCTION
// ================================

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}

// ================================
// AUTO LOAD
// ================================

document.addEventListener("DOMContentLoaded", () => {

    loadSelectedService();
    loadSelectedMechanic();
    loadBookingDetails();

});