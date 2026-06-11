// =====================
// ЗВОНОК
// =====================

const callBtn = document.getElementById("callBtn");
const callModal = document.getElementById("callModal");
const callCloseBtn = document.querySelector(".close");
const callbackForm = document.getElementById("callbackForm");
const callPhoneInput = document.getElementById("phone");

if (
    callBtn &&
    callModal &&
    callCloseBtn &&
    callbackForm &&
    callPhoneInput
) {

    callBtn.addEventListener("click", () => {
        callModal.classList.add("active");
    });

    callCloseBtn.addEventListener("click", () => {
        callModal.classList.remove("active");
    });

    callModal.addEventListener("click", (e) => {
        if (e.target === callModal) {
            callModal.classList.remove("active");
        }
    });

    callPhoneInput.addEventListener("input", phoneMask);

    callbackForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const name =
            document.getElementById("name")
            .value
            .trim();

        const phone =
            callPhoneInput.value.trim();

        const digits =
            phone.replace(/\D/g, "");

        if (name.length < 2) {
            alert("Введите имя");
            return;
        }

        if (digits.length !== 11) {
            alert("Введите номер полностью");
            return;
        }

        alert(
            `Спасибо, ${name}! Мы скоро перезвоним.`
        );

        callbackForm.reset();

        callModal.classList.remove("active");
    });
}

// =====================
// ВХОД
// =====================

const loginBtn = document.getElementById("loginBtn1");
const loginModal = document.getElementById("loginModal");
const loginCloseBtn = document.querySelector(".close-modal");
const loginForm = document.getElementById("loginForm");

if (
    loginBtn &&
    loginModal &&
    loginCloseBtn &&
    loginForm
) {

    loginBtn.addEventListener("click", (e) => {

        e.preventDefault();

        loginModal.classList.add("active");
    });

    loginCloseBtn.addEventListener("click", () => {

        loginModal.classList.remove("active");
    });

    loginModal.addEventListener("click", (e) => {

        if (e.target === loginModal) {
            loginModal.classList.remove("active");
        }
    });

    loginForm.addEventListener("submit", (e) => {

        e.preventDefault();

        const login =
            document.getElementById("userLogin")
            .value
            .trim();

        const password =
            document.getElementById("userPassword")
            .value
            .trim();

        // Админ
        if (
            login === "admin" &&
            password === "admin123"
        ) {

            localStorage.setItem(
                "adminAuth",
                "true"
            );

            localStorage.setItem(
                "userLogin",
                "admin"
            );

            alert(
                "Добро пожаловать, Администратор!"
            );

            window.location.href =
                "adminpanel.html";

            return;
        }

        // Пользователь
        if (
            login === "user" &&
            password === "user123"
        ) {

            localStorage.setItem(
                "userAuth",
                "true"
            );

            localStorage.setItem(
                "userLogin",
                "user"
            );

            alert(
                "Добро пожаловать!"
            );

            window.location.href =
                "profile.html";

            return;
        }

        alert(
            "Неверный логин или пароль"
        );
    });

    
}

// =====================
// ESC для обоих окон
// =====================

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        if (callModal) {
            callModal.classList.remove("active");
        }

        if (loginModal) {
            loginModal.classList.remove("active");
        }
    }
});


// =====================
// ОБЩАЯ МАСКА
// =====================

function phoneMask(e) {

    let x =
        e.target.value.replace(/\D/g, "");

    if (!x.length) {
        e.target.value = "";
        return;
    }

    if (x.startsWith("8")) {
        x = "7" + x.slice(1);
    }

    if (!x.startsWith("7")) {
        x = "7" + x;
    }

    x = x.substring(0, 11);

    let formatted = "+7";

    if (x.length > 1) {
        formatted +=
            " (" + x.substring(1, 4);
    }

    if (x.length >= 5) {
        formatted +=
            ") " + x.substring(4, 7);
    }

    if (x.length >= 8) {
        formatted +=
            "-" + x.substring(7, 9);
    }

    if (x.length >= 10) {
        formatted +=
            "-" + x.substring(9, 11);
    }

    e.target.value = formatted;
}