/* =========================================================
   JANATA RESTAURANT
   PROFILE PAGE
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       LOGIN CHECK
    ========================== */

    let currentUser = JSON.parse(
        localStorage.getItem("janataCurrentUser")
    );

    if (!currentUser) {

        window.location.href = "login.html";

        return;
    }

    /* ==========================
       ELEMENTS
    ========================== */

    const profileImage = document.getElementById("profileImage");
    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");

    const fullName = document.getElementById("fullName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const dob = document.getElementById("dob");
    const gender = document.getElementById("gender");
    const state = document.getElementById("state");
    const address = document.getElementById("address");

    const editBtn = document.getElementById("editProfile");
    const saveBtn = document.getElementById("saveProfile");
    const logoutBtn = document.getElementById("logoutBtn");

    /* ==========================
       LOAD USER
    ========================== */

    function loadProfile() {

        profileImage.src =
            currentUser.image || "../images/user.png";

        profileName.textContent =
            currentUser.fullName || "";

        profileEmail.textContent =
            currentUser.email || "";

        fullName.value =
            currentUser.fullName || "";

        email.value =
            currentUser.email || "";

        phone.value =
            currentUser.phone || "";

        dob.value =
            currentUser.dob || "";

        gender.value =
            currentUser.gender || "";

        state.value =
            currentUser.state || "";

        address.value =
            currentUser.address || "";
    }

    loadProfile();

    /* ==========================
       ORDER COUNT
    ========================== */

    const orders =
        JSON.parse(localStorage.getItem("janataOrders")) || [];

    document.getElementById("orderCount").textContent =
        orders.filter(order =>
            order.email === currentUser.email
        ).length;

    /* ==========================
       BOOKING COUNT
    ========================== */

    const bookings =
        JSON.parse(localStorage.getItem("janataBookings")) || [];

    document.getElementById("bookingCount").textContent =
        bookings.filter(item =>
            item.email === currentUser.email
        ).length;

    /* ==========================
       WISHLIST COUNT
    ========================== */

    const wishlist =
        JSON.parse(localStorage.getItem("janataWishlist")) || [];

    document.getElementById("wishlistCount").textContent =
        wishlist.filter(item =>
            item.userEmail === currentUser.email
        ).length;

    /* ==========================
       EDIT
    ========================== */

    editBtn.addEventListener("click", () => {

        document
            .querySelectorAll("input,textarea")
            .forEach(item => {

                if (item.id !== "email") {

                    item.removeAttribute("readonly");

                }

            });

        fullName.focus();

    });

    /* ==========================
       SAVE
    ========================== */

    saveBtn.addEventListener("click", () => {

        currentUser.fullName = fullName.value;
        currentUser.phone = phone.value;
        currentUser.dob = dob.value;
        currentUser.gender = gender.value;
        currentUser.state = state.value;
        currentUser.address = address.value;

        /* UPDATE USER LIST */

        let users =
            JSON.parse(localStorage.getItem("janataUsers")) || [];

        users = users.map(user => {

            if (user.email === currentUser.email) {

                return currentUser;

            }

            return user;

        });

        localStorage.setItem(
            "janataUsers",
            JSON.stringify(users)
        );

        localStorage.setItem(
            "janataCurrentUser",
            JSON.stringify(currentUser)
        );

        alert("Profile Updated Successfully");

        loadProfile();

        document
            .querySelectorAll("input,textarea")
            .forEach(item => {

                item.setAttribute("readonly", true);

            });

    });

    /* ==========================
       LOGOUT
    ========================== */

    logoutBtn.addEventListener("click", e => {

        e.preventDefault();

        if (confirm("Are you sure you want to logout?")) {

            localStorage.removeItem("janataCurrentUser");

            window.location.href = "login.html";

        }

    });

});