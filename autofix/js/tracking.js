// Tracking Logic
// ================================
// AUTOFIX TRACKING JS
// ================================

let map;
let mechanicMarker;
let userMarker;
let routeLine;

let mechanicLat = 19.0760;
let mechanicLng = 72.8777;

let userLat = 19.0820;
let userLng = 72.8810;

// ================================
// INIT TRACKING MAP
// ================================

function initTrackingMap() {

    const mapContainer =
        document.getElementById("trackingMap");

    if (!mapContainer) return;

    map = L.map("trackingMap").setView(
        [mechanicLat, mechanicLng],
        14
    );

    // MAP LAYER

    L.tileLayer(
        "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            attribution:
                "&copy; OpenStreetMap contributors"
        }
    ).addTo(map);

    // USER MARKER

    userMarker = L.marker(
        [userLat, userLng]
    ).addTo(map);

    userMarker.bindPopup(
        "Your Location 📍"
    );

    // MECHANIC MARKER

    mechanicMarker = L.marker(
        [mechanicLat, mechanicLng]
    ).addTo(map);

    mechanicMarker.bindPopup(
        "Mechanic 🚗"
    );

    // ROUTE LINE

    routeLine = L.polyline(
        [
            [mechanicLat, mechanicLng],
            [userLat, userLng]
        ],
        {
            color: "#ffcc00",
            weight: 5
        }
    ).addTo(map);

    // FIT MAP

    map.fitBounds(routeLine.getBounds());

    // START LIVE TRACKING

    startTracking();

}

// ================================
// START LIVE TRACKING
// ================================

function startTracking() {

    const etaText =
        document.getElementById("liveETA");

    let eta = 10;

    const trackingInterval =
        setInterval(() => {

            // MOVE MECHANIC

            mechanicLat +=
                (userLat - mechanicLat) * 0.08;

            mechanicLng +=
                (userLng - mechanicLng) * 0.08;

            // UPDATE MARKER

            mechanicMarker.setLatLng([
                mechanicLat,
                mechanicLng
            ]);

            // UPDATE ROUTE

            routeLine.setLatLngs([
                [mechanicLat, mechanicLng],
                [userLat, userLng]
            ]);

            // UPDATE ETA

            eta--;

            if (etaText) {

                etaText.textContent =
                    eta + " mins";

            }

            // ARRIVED

            if (eta <= 0) {

                clearInterval(
                    trackingInterval
                );

                if (etaText) {

                    etaText.textContent =
                        "Arrived";

                }

                showTrackingToast(
                    "Mechanic has arrived 🚘"
                );

                updateBookingStatus(
                    "Arrived"
                );

                setTimeout(() => {

                    window.location.href =
                        "progress.html";

                }, 2500);

            }

        }, 3000);

}

// ================================
// UPDATE STATUS
// ================================

function updateBookingStatus(status) {

    const booking = JSON.parse(
        localStorage.getItem(
            "currentBooking"
        )
    );

    if (!booking) return;

    booking.status = status;

    localStorage.setItem(
        "currentBooking",
        JSON.stringify(booking)
    );

    const statusElement =
        document.getElementById(
            "bookingStatus"
        );

    if (statusElement) {

        statusElement.textContent =
            status;

    }

}

// ================================
// LOAD TRACKING DATA
// ================================

function loadTrackingData() {

    const booking = JSON.parse(
        localStorage.getItem(
            "currentBooking"
        )
    );

    if (!booking) return;

    setText(
        "trackingMechanic",
        booking.mechanicName
    );

    setText(
        "trackingService",
        booking.service
    );

    setText(
        "trackingPrice",
        "₹" + booking.mechanicPrice
    );

    setText(
        "trackingETA",
        booking.eta + " mins"
    );

}

// ================================
// CALL MECHANIC
// ================================

function callMechanic() {

    showTrackingToast(
        "Calling mechanic 📞"
    );

    setTimeout(() => {

        alert(
            "Calling +91 9876543210..."
        );

    }, 1000);

}

// ================================
// CHAT WITH MECHANIC
// ================================

function chatMechanic() {

    showTrackingToast(
        "Opening chat 💬"
    );

    setTimeout(() => {

        alert(
            "Chat feature coming soon!"
        );

    }, 1000);

}

// ================================
// SHARE LOCATION
// ================================

function shareLocation() {

    if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition(
            position => {

                const latitude =
                    position.coords.latitude;

                const longitude =
                    position.coords.longitude;

                const mapsURL =
                    `https://maps.google.com/?q=${latitude},${longitude}`;

                navigator.clipboard.writeText(
                    mapsURL
                );

                showTrackingToast(
                    "Location copied 📍"
                );

            }
        );

    } else {

        alert(
            "Geolocation not supported"
        );

    }

}

// ================================
// CANCEL TRACKING
// ================================

function cancelTracking() {

    const confirmCancel = confirm(
        "Cancel this service?"
    );

    if (!confirmCancel) return;

    localStorage.removeItem(
        "currentBooking"
    );

    showTrackingToast(
        "Service Cancelled ❌"
    );

    setTimeout(() => {

        window.location.href =
            "home.html";

    }, 1500);

}

// ================================
// TOAST MESSAGE
// ================================

function showTrackingToast(message) {

    let toast =
        document.getElementById(
            "trackingToast"
        );

    if (!toast) {

        toast =
            document.createElement("div");

        toast.id = "trackingToast";

        document.body.appendChild(
            toast
        );

    }

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.left = "50%";
    toast.style.transform =
        "translateX(-50%)";

    toast.style.background =
        "#ffcc00";

    toast.style.color = "#000";

    toast.style.padding =
        "14px 22px";

    toast.style.borderRadius =
        "14px";

    toast.style.fontWeight =
        "600";

    toast.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.35)";

    toast.style.zIndex = "9999";

    toast.style.transition =
        "0.3s ease";

    toast.style.opacity = "1";

    setTimeout(() => {

        toast.style.opacity = "0";

    }, 2500);

}

// ================================
// HELPER
// ================================

function setText(id, value) {

    const element =
        document.getElementById(id);

    if (element) {

        element.textContent = value;

    }

}

// ================================
// AUTO INIT
// ================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadTrackingData();
        initTrackingMap();

    }
);