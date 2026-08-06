/* =========================================================
   JANATA RESTAURANT - BOOKING SYSTEM
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* ================= ELEMENTS ================= */

    const form = document.getElementById("bookingForm");

    const bookingDate = document.getElementById("bookingDate");
    const bookingTime = document.getElementById("bookingTime");

    const bookingName = document.getElementById("bookingName");
    const bookingPhone = document.getElementById("bookingPhone");
    const bookingEmail = document.getElementById("bookingEmail");

    const bookingGuests = document.getElementById("bookingGuests");
    const guestCount = document.getElementById("guestCount");
    const guestMinus = document.getElementById("guestMinus");
    const guestPlus = document.getElementById("guestPlus");

    const bookingOccasion = document.getElementById("bookingOccasion");
    const bookingRequest = document.getElementById("bookingRequest");
    const requestCount = document.getElementById("requestCount");

    const confirmBtn = document.getElementById("confirmBookingBtn");

    const modal = document.getElementById("bookingSuccessModal");
    const closeModal = document.getElementById("closeBookingModal");

    const successBookingId = document.getElementById("successBookingId");
    const successDate = document.getElementById("successDate");
    const successTime = document.getElementById("successTime");
    const successGuests = document.getElementById("successGuests");

    const cartCount = document.getElementById("cartCount");


    /* =====================================================
       MINIMUM BOOKING DATE = TODAY
    ===================================================== */

    function getLocalDateString(date = new Date()) {

        const year = date.getFullYear();

        const month = String(
            date.getMonth() + 1
        ).padStart(2, "0");

        const day = String(
            date.getDate()
        ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    const today = getLocalDateString();

    if (bookingDate) {
        bookingDate.min = today;
    }


    /* =====================================================
       GUEST SELECTOR
    ===================================================== */

    let guests = Number(
        bookingGuests?.value || 2
    );


    function updateGuests() {

        if (guestCount) {
            guestCount.textContent = guests;
        }

        if (bookingGuests) {
            bookingGuests.value = guests;
        }

        if (guestMinus) {
            guestMinus.disabled = guests <= 1;
        }

        if (guestPlus) {
            guestPlus.disabled = guests >= 20;
        }
    }


    guestMinus?.addEventListener("click", () => {

        if (guests > 1) {
            guests--;
            updateGuests();
        }

    });


    guestPlus?.addEventListener("click", () => {

        if (guests < 20) {
            guests++;
            updateGuests();
        }

    });


    updateGuests();


    /* =====================================================
       PHONE - NUMBER ONLY
    ===================================================== */

    bookingPhone?.addEventListener("input", () => {

        bookingPhone.value =
            bookingPhone.value
                .replace(/\D/g, "")
                .slice(0, 10);

    });


    /* =====================================================
       SPECIAL REQUEST COUNTER
    ===================================================== */

    bookingRequest?.addEventListener("input", () => {

        if (requestCount) {

            requestCount.textContent =
                bookingRequest.value.length;

        }

    });


    /* =====================================================
       ERROR FUNCTIONS
    ===================================================== */

    function setError(element, errorId, message) {

        if (!element) return;

        const group =
            element.closest(".booking-form-group");

        const error =
            document.getElementById(errorId);

        group?.classList.add("error");

        if (error) {

            error.textContent = message;

            error.classList.add("show");

        }
    }


    function clearError(element, errorId) {

        if (!element) return;

        const group =
            element.closest(".booking-form-group");

        const error =
            document.getElementById(errorId);

        group?.classList.remove("error");

        if (error) {

            error.textContent = "";

            error.classList.remove("show");

        }
    }


    /* =====================================================
       DATE VALIDATION
    ===================================================== */

    function validateDate() {

        if (!bookingDate.value) {

            setError(
                bookingDate,
                "bookingDateError",
                "Please select a booking date."
            );

            return false;
        }


        if (bookingDate.value < today) {

            setError(
                bookingDate,
                "bookingDateError",
                "Past dates cannot be selected."
            );

            return false;
        }


        clearError(
            bookingDate,
            "bookingDateError"
        );

        return true;
    }


    /* =====================================================
       TIME VALIDATION
    ===================================================== */

    function validateTime() {

        if (!bookingTime.value) {

            setError(
                bookingTime,
                "bookingTimeError",
                "Please select a booking time."
            );

            return false;
        }


        clearError(
            bookingTime,
            "bookingTimeError"
        );

        return true;
    }


    /* =====================================================
       NAME VALIDATION
    ===================================================== */

    function validateName() {

        const name =
            bookingName.value.trim();


        if (name.length < 3) {

            setError(
                bookingName,
                "bookingNameError",
                "Please enter your full name."
            );

            return false;
        }


        if (!/^[a-zA-Z\s.'-]+$/.test(name)) {

            setError(
                bookingName,
                "bookingNameError",
                "Please enter a valid name."
            );

            return false;
        }


        clearError(
            bookingName,
            "bookingNameError"
        );

        return true;
    }


    /* =====================================================
       PHONE VALIDATION
    ===================================================== */

    function validatePhone() {

        const phone =
            bookingPhone.value.trim();


        const phoneRegex =
            /^[6-9]\d{9}$/;


        if (!phoneRegex.test(phone)) {

            setError(
                bookingPhone,
                "bookingPhoneError",
                "Enter a valid 10 digit mobile number."
            );

            return false;
        }


        clearError(
            bookingPhone,
            "bookingPhoneError"
        );

        return true;
    }


    /* =====================================================
       EMAIL VALIDATION
    ===================================================== */

    function validateEmail() {

        const email =
            bookingEmail.value.trim();


        /*
           Email optional.
        */

        if (!email) {

            clearError(
                bookingEmail,
                "bookingEmailError"
            );

            return true;
        }


        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (!emailRegex.test(email)) {

            setError(
                bookingEmail,
                "bookingEmailError",
                "Enter a valid email address."
            );

            return false;
        }


        clearError(
            bookingEmail,
            "bookingEmailError"
        );

        return true;
    }


    /* =====================================================
       FULL VALIDATION
    ===================================================== */

    function validateBooking() {

        const checks = [
            validateDate(),
            validateTime(),
            validateName(),
            validatePhone(),
            validateEmail()
        ];


        return checks.every(Boolean);
    }


    /* =====================================================
       LIVE VALIDATION
    ===================================================== */

    bookingDate?.addEventListener(
        "change",
        validateDate
    );

    bookingTime?.addEventListener(
        "change",
        validateTime
    );

    bookingName?.addEventListener(
        "blur",
        validateName
    );

    bookingPhone?.addEventListener(
        "blur",
        validatePhone
    );

    bookingEmail?.addEventListener(
        "blur",
        validateEmail
    );


    /* =====================================================
       GENERATE BOOKING ID
    ===================================================== */

    function generateBookingId() {

        const now = new Date();


        const year =
            String(now.getFullYear())
                .slice(-2);


        const month =
            String(now.getMonth() + 1)
                .padStart(2, "0");


        const day =
            String(now.getDate())
                .padStart(2, "0");


        const random =
            Math.floor(
                1000 +
                Math.random() * 9000
            );


        return `JNT-BK-${year}${month}${day}-${random}`;
    }


    /* =====================================================
       GENERATE BOOKING NUMBER
    ===================================================== */

    function generateBookingNumber() {

        const bookings =
            JSON.parse(
                localStorage.getItem(
                    "janataBookings"
                )
            ) || [];


        return bookings.length + 1;
    }


    /* =====================================================
       FORMAT DATE
    ===================================================== */

    function formatBookingDate(dateString) {

        if (!dateString) {
            return "-";
        }


        const [year, month, day] =
            dateString.split("-");


        const date =
            new Date(
                Number(year),
                Number(month) - 1,
                Number(day)
            );


        return date.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    }


    /* =====================================================
       CHECK DUPLICATE / CAPACITY
    ===================================================== */

    function checkAvailability() {

        const bookings =
            JSON.parse(
                localStorage.getItem(
                    "janataBookings"
                )
            ) || [];


        /*
           Demo capacity:
           maximum 10 active reservations
           for one time slot.
        */

        const sameSlot =
            bookings.filter(booking => {

                return (
                    booking.date === bookingDate.value &&
                    booking.time === bookingTime.value &&
                    booking.status !== "Cancelled"
                );

            });


        if (sameSlot.length >= 10) {

            setError(
                bookingTime,
                "bookingTimeError",
                "This time slot is full. Please choose another time."
            );

            return false;
        }


        return true;
    }


    /* =====================================================
       SAVE BOOKING
    ===================================================== */

    function saveBooking(booking) {

        const bookings =
            JSON.parse(
                localStorage.getItem(
                    "janataBookings"
                )
            ) || [];


        bookings.unshift(booking);


        localStorage.setItem(
            "janataBookings",
            JSON.stringify(bookings)
        );


        /*
           Store latest reservation separately.
        */

        localStorage.setItem(
            "janataLastBooking",
            JSON.stringify(booking)
        );

    }


    /* =====================================================
       SHOW SUCCESS MODAL
    ===================================================== */

    function showSuccessModal(booking) {

        if (successBookingId) {

            successBookingId.textContent =
                booking.bookingId;

        }


        if (successDate) {

            successDate.textContent =
                formatBookingDate(
                    booking.date
                );

        }


        if (successTime) {

            successTime.textContent =
                booking.time;

        }


        if (successGuests) {

            successGuests.textContent =
                `${booking.guests} ${
                    booking.guests === 1
                        ? "Guest"
                        : "Guests"
                }`;

        }


        modal?.classList.add("show");

        document.body.style.overflow =
            "hidden";

    }


    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    function closeSuccessModal() {

        modal?.classList.remove("show");

        document.body.style.overflow = "";

    }


    closeModal?.addEventListener(
        "click",
        closeSuccessModal
    );


    modal
        ?.querySelector(".booking-modal-overlay")
        ?.addEventListener(
            "click",
            closeSuccessModal
        );


    /* =====================================================
       SUBMIT BOOKING
    ===================================================== */

    form?.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            /* VALIDATE */

            if (!validateBooking()) {

                const firstError =
                    document.querySelector(
                        ".booking-form-group.error"
                    );


                firstError?.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });


                return;
            }


            /* CHECK AVAILABILITY */

            if (!checkAvailability()) {

                bookingTime?.scrollIntoView({
                    behavior: "smooth",
                    block: "center"
                });


                return;
            }


            /* BUTTON PROCESSING */

            if (confirmBtn) {

                confirmBtn.disabled = true;

                confirmBtn.innerHTML = `
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    <span>Confirming Reservation...</span>
                `;

            }


            /* CREATE BOOKING */

            const booking = {

                bookingId:
                    generateBookingId(),

                bookingNumber:
                    generateBookingNumber(),

                createdAt:
                    new Date().toISOString(),

                date:
                    bookingDate.value,

                time:
                    bookingTime.value,

                guests:
                    Number(
                        bookingGuests.value
                    ),

                customer: {

                    name:
                        bookingName.value.trim(),

                    phone:
                        bookingPhone.value.trim(),

                    email:
                        bookingEmail.value.trim()

                },

                occasion:
                    bookingOccasion.value,

                request:
                    bookingRequest.value.trim(),

                status:
                    "Confirmed",

                tableNumber:
                    null,

                source:
                    "Website"

            };


            /*
               Small delay for premium
               processing animation.
            */

            setTimeout(() => {

                saveBooking(booking);

                showSuccessModal(booking);


                console.log(
                    "Reservation Confirmed:",
                    booking
                );


                /* RESET */

                form.reset();


                guests = 2;

                updateGuests();


                if (requestCount) {
                    requestCount.textContent = "0";
                }


                /*
                   Date minimum remains today.
                */

                if (bookingDate) {
                    bookingDate.min = today;
                }


                /* RESTORE BUTTON */

                if (confirmBtn) {

                    confirmBtn.disabled = false;

                    confirmBtn.innerHTML = `
                        <span>
                            Confirm Reservation
                        </span>

                        <i class="fa-solid fa-arrow-right"></i>
                    `;

                }

            }, 900);

        }
    );


    /* =====================================================
       CART COUNT
    ===================================================== */

    function updateCartCount() {

        const cart =
            JSON.parse(
                localStorage.getItem(
                    "janataCart"
                )
            ) || [];


        const count =
            cart.reduce(
                (total, item) => {

                    return (
                        total +
                        Number(
                            item.quantity || 1
                        )
                    );

                },
                0
            );


        if (cartCount) {

            cartCount.textContent =
                count;

        }

    }


    /* =====================================================
       MOBILE NAV
    ===================================================== */

    const menuToggle =
        document.getElementById(
            "menuToggle"
        );

    const navLinks =
        document.getElementById(
            "navLinks"
        );

    const mobileOverlay =
        document.getElementById(
            "mobileOverlay"
        );


    function closeMobileMenu() {

        navLinks?.classList.remove(
            "active"
        );

        mobileOverlay?.classList.remove(
            "active"
        );

        document.body.classList.remove(
            "menu-open"
        );


        if (menuToggle) {

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    }


    menuToggle?.addEventListener(
        "click",
        () => {

            const isOpen =
                navLinks?.classList.toggle(
                    "active"
                );


            mobileOverlay?.classList.toggle(
                "active",
                isOpen
            );


            document.body.classList.toggle(
                "menu-open",
                isOpen
            );


            if (menuToggle) {

                menuToggle.innerHTML =
                    isOpen
                        ? '<i class="fa-solid fa-xmark"></i>'
                        : '<i class="fa-solid fa-bars"></i>';

            }

        }
    );


    mobileOverlay?.addEventListener(
        "click",
        closeMobileMenu
    );


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    const currentYear =
        document.getElementById(
            "currentYear"
        );


    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateCartCount();


    console.log(
        "Janata Booking System Loaded"
    );

});