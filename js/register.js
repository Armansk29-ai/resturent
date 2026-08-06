
/* =========================================================
   JANATA RESTAURANT
   CUSTOMER REGISTER
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("registerForm");

    const profileImage = document.getElementById("profileImage");
    const previewImage = document.getElementById("previewImage");

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const togglePassword = document.getElementById("togglePassword");
    const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");


    /* ==========================
       PROFILE IMAGE PREVIEW
    ========================== */

    profileImage.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (e) {

            previewImage.src = e.target.result;

        };

        reader.readAsDataURL(file);

    });


    /* ==========================
       SHOW PASSWORD
    ========================== */

    togglePassword.addEventListener("click", () => {

        if (password.type === "password") {

            password.type = "text";

            togglePassword.classList.replace(
                "fa-eye",
                "fa-eye-slash"
            );

        } else {

            password.type = "password";

            togglePassword.classList.replace(
                "fa-eye-slash",
                "fa-eye"
            );

        }

    });


    toggleConfirmPassword.addEventListener("click", () => {

        if (confirmPassword.type === "password") {

            confirmPassword.type = "text";

            toggleConfirmPassword.classList.replace(
                "fa-eye",
                "fa-eye-slash"
            );

        } else {

            confirmPassword.type = "password";

            toggleConfirmPassword.classList.replace(
                "fa-eye-slash",
                "fa-eye"
            );

        }

    });


    /* ==========================
       REGISTER
    ========================== */

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim().toLowerCase();
        const phone = document.getElementById("phone").value.trim();
        const dob = document.getElementById("dob").value;
        const gender = document.getElementById("gender").value;
        const address = document.getElementById("address").value.trim();
        const state = document.getElementById("state").value.trim();
        const pincode = document.getElementById("pincode").value.trim();

        /* PASSWORD MATCH */

        if (password.value !== confirmPassword.value) {

            alert("Passwords do not match.");

            return;

        }

        /* USERS */

        let users = JSON.parse(
            localStorage.getItem("janataUsers")
        ) || [];

        /* EMAIL CHECK */

        const exists = users.find(user => user.email === email);

        if (exists) {

            alert("Email already registered.");

            return;

        }

        /* CREATE USER */

        const user = {

            id: "USR" + Date.now(),

            fullName,

            email,

            phone,

            password: password.value,

            dob,

            gender,

            address,

            state,

            pincode,

            image: previewImage.src,

            createdAt: new Date().toISOString()

        };

        users.push(user);

        localStorage.setItem(
            "janataUsers",
            JSON.stringify(users)
        );

        alert("Registration Successful!");

        window.location.href = "login.html";

    });

});