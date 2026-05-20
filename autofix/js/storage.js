// Local Storage Helpers
// ================================
// AUTOFIX STORAGE JS
// ================================

// ================================
// SAVE DATA
// ================================

function saveData(key, value) {

    localStorage.setItem(
        key,
        JSON.stringify(value)
    );

}

// ================================
// GET DATA
// ================================

function getData(key) {

    const data =
        localStorage.getItem(key);

    return data ? JSON.parse(data) : null;

}

// ================================
// REMOVE DATA
// ================================

function removeData(key) {

    localStorage.removeItem(key);

}

// ================================
// CLEAR STORAGE
// ================================

function clearStorage() {

    localStorage.clear();

}

// ================================
// CHECK KEY EXISTS
// ================================

function hasData(key) {

    return localStorage.getItem(key) !== null;

}

// ================================
// SAVE USER
// ================================

function saveUser(userData) {

    saveData("autofixUser", userData);

}

// ================================
// GET USER
// ================================

function getUser() {

    return getData("autofixUser");

}

// ================================
// SAVE LOGIN STATUS
// ================================

function setLoginStatus(status) {

    localStorage.setItem(
        "isLoggedIn",
        status
    );

}

// ================================
// CHECK LOGIN STATUS
// ================================

function isLoggedIn() {

    return localStorage.getItem(
        "isLoggedIn"
    ) === "true";

}

// ================================
// LOGOUT USER
// ================================

function logoutUser() {

    removeData("isLoggedIn");

}

// ================================
// SAVE SELECTED SERVICE
// ================================

function saveService(service) {

    saveData(
        "selectedService",
        service
    );

}

// ================================
// GET SELECTED SERVICE
// ================================

function getService() {

    return getData(
        "selectedService"
    );

}

// ================================
// SAVE SELECTED MECHANIC
// ================================

function saveMechanic(mechanic) {

    saveData(
        "selectedMechanic",
        mechanic
    );

}

// ================================
// GET SELECTED MECHANIC
// ================================

function getMechanic() {

    return getData(
        "selectedMechanic"
    );

}

// ================================
// SAVE BOOKING
// ================================

function saveBooking(booking) {

    saveData(
        "currentBooking",
        booking
    );

}

// ================================
// GET BOOKING
// ================================

function getBooking() {

    return getData(
        "currentBooking"
    );

}

// ================================
// REMOVE BOOKING
// ================================

function removeBooking() {

    removeData(
        "currentBooking"
    );

}

// ================================
// SAVE REVIEW
// ================================

function saveReview(review) {

    let reviews =
        getData("reviews") || [];

    reviews.push(review);

    saveData("reviews", reviews);

}

// ================================
// GET REVIEWS
// ================================

function getReviews() {

    return getData("reviews") || [];

}

// ================================
// SAVE LOCATION
// ================================

function saveLocation(location) {

    saveData(
        "userLocation",
        location
    );

}

// ================================
// GET LOCATION
// ================================

function getLocation() {

    return getData(
        "userLocation"
    );

}

// ================================
// SAVE MAP COORDINATES
// ================================

function saveCoordinates(lat, lng) {

    const coordinates = {

        latitude: lat,
        longitude: lng

    };

    saveData(
        "mapCoordinates",
        coordinates
    );

}

// ================================
// GET MAP COORDINATES
// ================================

function getCoordinates() {

    return getData(
        "mapCoordinates"
    );

}

// ================================
// SAVE THEME
// ================================

function saveTheme(theme) {

    localStorage.setItem(
        "theme",
        theme
    );

}

// ================================
// GET THEME
// ================================

function getTheme() {

    return localStorage.getItem(
        "theme"
    ) || "dark";

}

// ================================
// APPLY THEME
// ================================

function applyTheme() {

    const theme = getTheme();

    document.body.classList.remove(
        "light-theme",
        "dark-theme"
    );

    if (theme === "light") {

        document.body.classList.add(
            "light-theme"
        );

    } else {

        document.body.classList.add(
            "dark-theme"
        );

    }

}

// ================================
// TOGGLE THEME
// ================================

function toggleTheme() {

    const currentTheme = getTheme();

    if (currentTheme === "dark") {

        saveTheme("light");

    } else {

        saveTheme("dark");

    }

    applyTheme();

}

// ================================
// SAVE SEARCH HISTORY
// ================================

function saveSearch(searchText) {

    let searches =
        getData("searchHistory") || [];

    searches.unshift(searchText);

    searches = searches.slice(0, 10);

    saveData(
        "searchHistory",
        searches
    );

}

// ================================
// GET SEARCH HISTORY
// ================================

function getSearchHistory() {

    return getData(
        "searchHistory"
    ) || [];

}

// ================================
// SAVE NOTIFICATION
// ================================

function saveNotification(notification) {

    let notifications =
        getData("notifications") || [];

    notifications.unshift(notification);

    saveData(
        "notifications",
        notifications
    );

}

// ================================
// GET NOTIFICATIONS
// ================================

function getNotifications() {

    return getData(
        "notifications"
    ) || [];

}

// ================================
// AUTO APPLY THEME
// ================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        applyTheme();

    }
);