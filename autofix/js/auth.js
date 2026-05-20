// ================================
// AUTOFIX AUTH JS
// ================================

// ================================
// SIGN UP
// ================================

function signup() {

    const name =
        document.getElementById("signupName").value;

    const email =
        document.getElementById("signupEmail").value;

    const phone =
        document.getElementById("signupPhone").value;

    const password =
        document.getElementById("signupPassword").value;

    // VALIDATION

    if (
        name === "" ||
        email === "" ||
        phone === "" ||
        password === ""
    ) {

        showAuthMessage(
            "Please fill all fields",
            "error"
        );

        return;

    }

    // USER OBJECT

    const user = {

        name: name,
        email: email,
        phone: phone,
        password: password

    };

    // SAVE TO LOCAL STORAGE

    localStorage.setItem(
        "autofixUser",
        JSON.stringify(user)
    );

    showAuthMessage(
        "Account created successfully ✅",
        "success"
    );

    // REDIRECT

    setTimeout(() => {

        window.location.href = "home.html";

    }, 1500);

}

// ================================
// LOGIN
// ================================

function login() {

    const email =
        document.getElementById("loginEmail").value;

    const password =
        document.getElementById("loginPassword").value;

    // GET USER

    const storedUser = JSON.parse(
        localStorage.getItem("autofixUser")
    );

    if (!storedUser) {

        showAuthMessage(
            "No account found",
            "error"
        );

        return;

    }

    // CHECK LOGIN

    if (
        email === storedUser.email &&
        password === storedUser.password
    ) {

        localStorage.setItem(
            "isLoggedIn",
            "true"
        );

        showAuthMessage(
            "Login successful 🚗",
            "success"
        );

        setTimeout(() => {

            window.location.href = "home.html";

        }, 1200);

    } else {

        showAuthMessage(
            "Invalid email or password",
            "error"
        );

    }

}

// ================================
// CHECK AUTH
// ================================

function checkAuth() {

    const loggedIn =
        localStorage.getItem("isLoggedIn");

    if (loggedIn !== "true") {

        window.location.href = "index.html";

    }

}

// ================================
// LOGOUT
// ================================

function logout() {

    localStorage.removeItem("isLoggedIn");

    showAuthMessage(
        "Logged out successfully 👋",
        "success"
    );

    setTimeout(() => {

        window.location.href = "index.html";

    }, 1000);

}

// ================================
// LOAD USER INFO
// ================================

function loadUserInfo() {

    const user = JSON.parse(
        localStorage.getItem("autofixUser")
    );

    if (!user) return;

    const userName =
        document.getElementById("userName");

    const userEmail =
        document.getElementById("userEmail");

    if (userName)
        userName.textContent = user.name;

    if (userEmail)
        userEmail.textContent = user.email;

}

// ================================
// SHOW MESSAGE
// ================================

function showAuthMessage(message, type) {

    let authMessage =
        document.getElementById("authMessage");

    // CREATE IF NOT EXISTS

    if (!authMessage) {

        authMessage =
            document.createElement("div");

        authMessage.id = "authMessage";

        document.body.appendChild(authMessage);

    }

    authMessage.innerText = message;

    authMessage.style.position = "fixed";
    authMessage.style.top = "30px";
    authMessage.style.left = "50%";
    authMessage.style.transform =
        "translateX(-50%)";

    authMessage.style.padding =
        "14px 22px";

    authMessage.style.borderRadius =
        "14px";

    authMessage.style.fontWeight =
        "600";

    authMessage.style.zIndex = "9999";

    authMessage.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.3)";

    authMessage.style.transition =
        "0.3s ease";

    // COLORS

    if (type === "success") {

        authMessage.style.background =
            "#ffcc00";

        authMessage.style.color = "#000";

    } else {

        authMessage.style.background =
            "#ef4444";

        authMessage.style.color = "#fff";

    }

    authMessage.style.opacity = "1";

    // HIDE

    setTimeout(() => {

        authMessage.style.opacity = "0";

    }, 2500);

}

// ================================
// FORGOT PASSWORD
// ================================

function forgotPassword() {

    const email = prompt(
        "Enter your registered email"
    );

    const user = JSON.parse(
        localStorage.getItem("autofixUser")
    );

    if (!user) {

        showAuthMessage(
            "No account found",
            "error"
        );

        return;

    }

    if (email === user.email) {

        alert(
            "Your password is: " +
            user.password
        );

    } else {

        showAuthMessage(
            "Email not found",
            "error"
        );

    }

}

// ================================
// AUTO LOGIN CHECK
// ================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        loadUserInfo();

    }
);