/* =========================================================
   JANATA RESTAURANT
   CUSTOMER LOGIN
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("loginForm");

    const email = document.getElementById("email");

    const password = document.getElementById("password");

    const togglePassword =
        document.getElementById("togglePassword");


    /* ===============================
       SHOW / HIDE PASSWORD
    =============================== */

    togglePassword.addEventListener("click", () => {

        if (password.type === "password") {

            password.type = "text";

            togglePassword.classList.remove("fa-eye");

            togglePassword.classList.add("fa-eye-slash");

        } else {

            password.type = "password";

            togglePassword.classList.remove("fa-eye-slash");

            togglePassword.classList.add("fa-eye");

        }

    });


    /* ===============================
       LOGIN
    =============================== */

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const users =
            JSON.parse(localStorage.getItem("janataUsers")) || [];

        const user = users.find(item => {

            return (
                item.email === email.value.trim() &&
                item.password === password.value
            );

        });

        if (!user) {

            alert("Invalid Email or Password");

            return;

        }

        /* SAVE LOGIN SESSION */

        localStorage.setItem(
            "janataCurrentUser",
            JSON.stringify(user)
        );

        alert("Login Successful");

        window.location.href = "profile.html";

    });


    /* ===============================
       AUTO LOGIN
    =============================== */

    const currentUser =
        JSON.parse(
            localStorage.getItem("janataCurrentUser")
        );

    if (currentUser) {

        window.location.href = "profile.html";

    }

});