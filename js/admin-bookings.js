/* =========================================================
   JANATA RESTAURANT
   ADMIN BOOKING MANAGEMENT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const tableBody =
        document.getElementById("bookingTableBody");

    const searchInput =
        document.getElementById("bookingSearch");

    const statusFilter =
        document.getElementById("bookingStatusFilter");

    const dateFilter =
        document.getElementById("bookingDateFilter");

    const sortSelect =
        document.getElementById("bookingSort");

    const resetFilterButton =
        document.getElementById("bookingResetFilter");


    /* STATS */

    const totalCount =
        document.getElementById("bookingTotalCount");

    const todayCount =
        document.getElementById("bookingTodayCount");

    const confirmedCount =
        document.getElementById("bookingConfirmedCount");

    const completedCount =
        document.getElementById("bookingCompletedCount");

    const cancelledCount =
        document.getElementById("bookingCancelledCount");

    const showingCount =
        document.getElementById("bookingShowingCount");


    /* EMPTY */

    const emptyState =
        document.getElementById("bookingEmpty");

    const noResult =
        document.getElementById("bookingNoResult");


    /* SIDEBAR */

    const sidebarOrderCount =
        document.getElementById("sidebarOrderCount");

    const sidebarBookingCount =
        document.getElementById("sidebarBookingCount");


    /* REFRESH */

    const refreshButton =
        document.getElementById("bookingRefreshButton");

    const topRefreshButton =
        document.getElementById("refreshBookings");


    /* =====================================================
       MODAL
    ===================================================== */

    const modal =
        document.getElementById("bookingDetailsModal");

    const modalOverlay =
        document.getElementById("bookingModalOverlay");

    const modalClose =
        document.getElementById("bookingModalClose");

    const closeDetails =
        document.getElementById("closeBookingDetails");


    const modalBookingId =
        document.getElementById("modalBookingId");

    const modalBookingStatus =
        document.getElementById("modalBookingStatus");

    const modalStatusSelect =
        document.getElementById("modalBookingStatusSelect");


    /* CUSTOMER */

    const modalName =
        document.getElementById("modalBookingName");

    const modalPhone =
        document.getElementById("modalBookingPhone");

    const modalEmail =
        document.getElementById("modalBookingEmail");


    /* BOOKING */

    const modalDate =
        document.getElementById("modalBookingDate");

    const modalTime =
        document.getElementById("modalBookingTime");

    const modalGuests =
        document.getElementById("modalBookingGuests");

    const modalOccasion =
        document.getElementById("modalBookingOccasion");

    const modalRequest =
        document.getElementById("modalBookingRequest");

    const modalCreated =
        document.getElementById("modalBookingCreated");


    const saveStatusButton =
        document.getElementById("saveBookingStatus");


    /* =====================================================
       TOAST
    ===================================================== */

    const toast =
        document.getElementById("adminToast");

    const toastTitle =
        document.getElementById("adminToastTitle");

    const toastMessage =
        document.getElementById("adminToastMessage");


    /* =====================================================
       MOBILE SIDEBAR
    ===================================================== */

    const sidebar =
        document.getElementById("adminSidebar");

    const overlay =
        document.getElementById("adminOverlay");

    const menuButton =
        document.getElementById("adminMenuButton");

    const sidebarClose =
        document.getElementById("sidebarClose");


    const currentYear =
        document.getElementById("adminCurrentYear");


    /* =====================================================
       STATE
    ===================================================== */

    let bookings = [];

    let filteredBookings = [];

    let selectedBookingId = null;

    let toastTimer = null;


    /* =====================================================
       LOCAL STORAGE
    ===================================================== */

    function getStorageArray(key) {

        try {

            const data =
                JSON.parse(
                    localStorage.getItem(key)
                );

            return Array.isArray(data)
                ? data
                : [];

        } catch (error) {

            console.error(
                `Unable to read ${key}`,
                error
            );

            return [];
        }
    }


    function saveBookings() {

        localStorage.setItem(
            "janataBookings",
            JSON.stringify(bookings)
        );
    }


    /* =====================================================
       HELPERS
    ===================================================== */

    function normalize(value) {

        return String(value || "")
            .trim()
            .toLowerCase();
    }


    function safe(value, fallback = "-") {

        if (
            value === undefined ||
            value === null ||
            value === ""
        ) {
            return fallback;
        }

        return value;
    }


    function getBookingId(booking) {

        return String(
            booking.bookingId ||
            booking.id ||
            booking.reservationId ||
            ""
        );
    }


    function getBookingStatus(booking) {

        return safe(
            booking.status,
            "Pending"
        );
    }


    function getStatusClass(status) {

        return normalize(status)
            .replace(/\s+/g, "-");
    }


    /* =====================================================
       CUSTOMER
    ===================================================== */

    function getCustomerName(booking) {

        return safe(
            booking.customer?.name ||
            booking.name ||
            booking.fullName,
            "Customer"
        );
    }


    function getCustomerPhone(booking) {

        return safe(
            booking.customer?.phone ||
            booking.phone ||
            booking.mobile
        );
    }


    function getCustomerEmail(booking) {

        return safe(
            booking.customer?.email ||
            booking.email
        );
    }


    /* =====================================================
       BOOKING DETAILS
    ===================================================== */

    function getBookingDate(booking) {

        return safe(
            booking.bookingDate ||
            booking.date ||
            booking.reservationDate,
            ""
        );
    }


    function getBookingTime(booking) {

        return safe(
            booking.bookingTime ||
            booking.time ||
            booking.reservationTime
        );
    }


    function getGuests(booking) {

        return Number(
            booking.guests ||
            booking.guestCount ||
            booking.people ||
            booking.persons ||
            1
        );
    }


    function getOccasion(booking) {

        return safe(
            booking.occasion,
            "General Dining"
        );
    }


    function getRequest(booking) {

        return safe(
            booking.specialRequest ||
            booking.request ||
            booking.message ||
            booking.notes,
            "No special request."
        );
    }


    /* =====================================================
       CREATED DATE
    ===================================================== */

    function getCreatedTimestamp(booking) {

        const value =
            booking.createdAt ||
            booking.created ||
            booking.timestamp;

        if (!value) {
            return 0;
        }

        const time =
            new Date(value).getTime();

        return Number.isNaN(time)
            ? 0
            : time;
    }


    function formatCreatedDate(booking) {

        const value =
            booking.createdAt ||
            booking.created ||
            booking.timestamp;

        if (!value) {
            return "-";
        }

        const date =
            new Date(value);

        if (
            Number.isNaN(
                date.getTime()
            )
        ) {
            return String(value);
        }

        return date.toLocaleString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        );
    }


    /* =====================================================
       FORMAT BOOKING DATE
    ===================================================== */

    function formatBookingDate(value) {

        if (!value) {
            return "-";
        }

        /*
           yyyy-mm-dd gets parsed manually
           to prevent timezone problems.
        */

        const parts =
            String(value).split("-");

        if (parts.length === 3) {

            const year =
                Number(parts[0]);

            const month =
                Number(parts[1]);

            const day =
                Number(parts[2]);

            const date =
                new Date(
                    year,
                    month - 1,
                    day
                );

            if (
                !Number.isNaN(
                    date.getTime()
                )
            ) {

                return date.toLocaleDateString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );
            }
        }

        return String(value);
    }


    /* =====================================================
       BOOKING DATETIME FOR SORTING
    ===================================================== */

    function getReservationTimestamp(booking) {

        const date =
            getBookingDate(booking);

        const time =
            getBookingTime(booking);

        if (!date) {
            return 0;
        }

        const dateTime =
            new Date(
                `${date}T${convertTimeForDate(time)}`
            );

        const timestamp =
            dateTime.getTime();

        return Number.isNaN(timestamp)
            ? 0
            : timestamp;
    }


    function convertTimeForDate(time) {

        if (!time || time === "-") {
            return "00:00";
        }

        /*
           Already 24 hour format
        */

        if (
            /^\d{2}:\d{2}$/.test(time)
        ) {
            return time;
        }


        /*
           7:30 PM format
        */

        const match =
            String(time)
                .match(
                    /(\d{1,2}):(\d{2})\s*(AM|PM)/i
                );

        if (!match) {
            return "00:00";
        }

        let hour =
            Number(match[1]);

        const minute =
            match[2];

        const period =
            match[3].toUpperCase();


        if (
            period === "PM" &&
            hour !== 12
        ) {
            hour += 12;
        }


        if (
            period === "AM" &&
            hour === 12
        ) {
            hour = 0;
        }


        return (
            String(hour).padStart(2, "0")
            +
            ":"
            +
            minute
        );
    }


    /* =====================================================
       TODAY DATE
    ===================================================== */

    function getTodayDateString() {

        const today =
            new Date();

        const year =
            today.getFullYear();

        const month =
            String(
                today.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                today.getDate()
            ).padStart(2, "0");


        return `${year}-${month}-${day}`;
    }


    /* =====================================================
       LOAD BOOKINGS
    ===================================================== */

    function loadBookings() {

        bookings =
            getStorageArray(
                "janataBookings"
            );


        /*
           Compatibility:
           যদি পুরনো booking page শুধু
           janataLastBooking save করে।
        */

        if (bookings.length === 0) {

            try {

                const lastBooking =
                    JSON.parse(
                        localStorage.getItem(
                            "janataLastBooking"
                        )
                    );


                if (
                    lastBooking &&
                    typeof lastBooking === "object"
                ) {

                    bookings = [
                        lastBooking
                    ];
                }

            } catch (error) {

                console.error(
                    "Unable to load last booking",
                    error
                );
            }
        }


        calculateStats();

        updateSidebarCounts();

        applyFilters();
    }


    /* =====================================================
       STATS
    ===================================================== */

    function calculateStats() {

        const today =
            getTodayDateString();


        const total =
            bookings.length;


        const todayBookings =
            bookings.filter(
                booking =>
                    getBookingDate(booking) ===
                    today
            ).length;


        const confirmed =
            bookings.filter(
                booking =>
                    normalize(
                        getBookingStatus(booking)
                    ) === "confirmed"
            ).length;


        const completed =
            bookings.filter(
                booking =>
                    normalize(
                        getBookingStatus(booking)
                    ) === "completed"
            ).length;


        const cancelled =
            bookings.filter(
                booking =>
                    normalize(
                        getBookingStatus(booking)
                    ) === "cancelled"
            ).length;


        if (totalCount) {
            totalCount.textContent =
                total;
        }

        if (todayCount) {
            todayCount.textContent =
                todayBookings;
        }

        if (confirmedCount) {
            confirmedCount.textContent =
                confirmed;
        }

        if (completedCount) {
            completedCount.textContent =
                completed;
        }

        if (cancelledCount) {
            cancelledCount.textContent =
                cancelled;
        }
    }


    /* =====================================================
       SIDEBAR COUNTS
    ===================================================== */

    function updateSidebarCounts() {

        if (sidebarBookingCount) {

            sidebarBookingCount.textContent =
                bookings.length;
        }


        if (sidebarOrderCount) {

            sidebarOrderCount.textContent =
                getStorageArray(
                    "janataOrders"
                ).length;
        }
    }


    /* =====================================================
       FILTER BOOKINGS
    ===================================================== */

    function applyFilters() {

        const search =
            normalize(
                searchInput?.value
            );


        const status =
            statusFilter?.value ||
            "all";


        const selectedDate =
            dateFilter?.value ||
            "";


        const sort =
            sortSelect?.value ||
            "upcoming";


        filteredBookings =
            bookings.filter(
                booking => {


                    /* SEARCH */

                    const searchText = [

                        getBookingId(booking),

                        getCustomerName(booking),

                        getCustomerPhone(booking),

                        getCustomerEmail(booking)

                    ]
                        .join(" ")
                        .toLowerCase();


                    const matchesSearch =
                        !search ||
                        searchText.includes(
                            search
                        );


                    /* STATUS */

                    const matchesStatus =
                        status === "all" ||
                        normalize(
                            getBookingStatus(
                                booking
                            )
                        ) ===
                        normalize(status);


                    /* DATE */

                    const matchesDate =
                        !selectedDate ||
                        getBookingDate(
                            booking
                        ) === selectedDate;


                    return (
                        matchesSearch &&
                        matchesStatus &&
                        matchesDate
                    );
                }
            );


        /* =================================================
           SORT
        ================================================= */

        filteredBookings.sort(
            (a, b) => {

                switch (sort) {


                    case "newest":

                        return (
                            getCreatedTimestamp(b)
                            -
                            getCreatedTimestamp(a)
                        );


                    case "oldest":

                        return (
                            getCreatedTimestamp(a)
                            -
                            getCreatedTimestamp(b)
                        );


                    case "guestsHigh":

                        return (
                            getGuests(b)
                            -
                            getGuests(a)
                        );


                    case "upcoming":

                    default:

                        return (
                            getReservationTimestamp(a)
                            -
                            getReservationTimestamp(b)
                        );
                }
            }
        );


        renderBookings();
    }


    /* =====================================================
       ELEMENT CREATOR
    ===================================================== */

    function createElement(
        tag,
        className = "",
        text = null
    ) {

        const element =
            document.createElement(tag);


        if (className) {

            element.className =
                className;
        }


        if (
            text !== null &&
            text !== undefined
        ) {

            element.textContent =
                text;
        }


        return element;
    }


    /* =====================================================
       RENDER TABLE
    ===================================================== */

    function renderBookings() {

        if (!tableBody) {
            return;
        }


        tableBody.innerHTML = "";


        emptyState?.classList.remove(
            "show"
        );

        noResult?.classList.remove(
            "show"
        );


        /* NO BOOKINGS */

        if (bookings.length === 0) {

            emptyState?.classList.add(
                "show"
            );


            if (showingCount) {

                showingCount.textContent =
                    "0";
            }

            return;
        }


        /* NO FILTER RESULT */

        if (
            filteredBookings.length === 0
        ) {

            noResult?.classList.add(
                "show"
            );


            if (showingCount) {

                showingCount.textContent =
                    "0";
            }

            return;
        }


        if (showingCount) {

            showingCount.textContent =
                filteredBookings.length;
        }


        /* =================================================
           CREATE ROWS
        ================================================= */

        filteredBookings.forEach(
            booking => {


                const row =
                    document.createElement(
                        "tr"
                    );


                /* =========================================
                   BOOKING ID
                ========================================= */

                const idCell =
                    createElement(
                        "td",
                        "booking-table-id",
                        `#${safe(
                            getBookingId(
                                booking
                            ),
                            "BOOKING"
                        )}`
                    );


                /* =========================================
                   CUSTOMER
                ========================================= */

                const customerCell =
                    document.createElement(
                        "td"
                    );


                const customer =
                    createElement(
                        "div",
                        "booking-customer"
                    );


                const avatar =
                    createElement(
                        "div",
                        "booking-customer-avatar"
                    );


                avatar.innerHTML =
                    '<i class="fa-regular fa-user"></i>';


                const info =
                    createElement(
                        "div",
                        "booking-customer-info"
                    );


                const name =
                    createElement(
                        "strong",
                        "",
                        getCustomerName(
                            booking
                        )
                    );


                const phone =
                    createElement(
                        "span",
                        "",
                        getCustomerPhone(
                            booking
                        )
                    );


                info.appendChild(name);
                info.appendChild(phone);

                customer.appendChild(
                    avatar
                );

                customer.appendChild(
                    info
                );

                customerCell.appendChild(
                    customer
                );


                /* =========================================
                   DATE
                ========================================= */

                const dateCell =
                    document.createElement(
                        "td"
                    );


                const dateContent =
                    createElement(
                        "span",
                        "booking-date-cell"
                    );


                dateContent.innerHTML =
                    '<i class="fa-regular fa-calendar"></i>';


                dateContent.append(
                    document.createTextNode(
                        formatBookingDate(
                            getBookingDate(
                                booking
                            )
                        )
                    )
                );


                dateCell.appendChild(
                    dateContent
                );


                /* =========================================
                   TIME
                ========================================= */

                const timeCell =
                    document.createElement(
                        "td"
                    );


                const timeContent =
                    createElement(
                        "span",
                        "booking-time-cell"
                    );


                timeContent.innerHTML =
                    '<i class="fa-regular fa-clock"></i>';


                timeContent.append(
                    document.createTextNode(
                        getBookingTime(
                            booking
                        )
                    )
                );


                timeCell.appendChild(
                    timeContent
                );


                /* =========================================
                   GUESTS
                ========================================= */

                const guestCell =
                    document.createElement(
                        "td"
                    );


                const guestContent =
                    createElement(
                        "span",
                        "booking-guest-cell"
                    );


                guestContent.innerHTML =
                    '<i class="fa-solid fa-users"></i>';


                const guestStrong =
                    createElement(
                        "strong",
                        "",
                        getGuests(
                            booking
                        )
                    );


                guestContent.appendChild(
                    guestStrong
                );


                guestCell.appendChild(
                    guestContent
                );


                /* =========================================
                   STATUS
                ========================================= */

                const statusCell =
                    document.createElement(
                        "td"
                    );


                const status =
                    getBookingStatus(
                        booking
                    );


                const statusBadge =
                    createElement(
                        "span",
                        `booking-status ${
                            getStatusClass(
                                status
                            )
                        }`,
                        status
                    );


                statusCell.appendChild(
                    statusBadge
                );


                /* =========================================
                   ACTION
                ========================================= */

                const actionCell =
                    document.createElement(
                        "td"
                    );


                const viewButton =
                    createElement(
                        "button",
                        "booking-view-btn"
                    );


                viewButton.type =
                    "button";


                viewButton.title =
                    "View Booking";


                viewButton.innerHTML =
                    '<i class="fa-regular fa-eye"></i>';


                viewButton.addEventListener(
                    "click",
                    () => {

                        openBooking(
                            booking
                        );
                    }
                );


                actionCell.appendChild(
                    viewButton
                );


                /* =========================================
                   APPEND
                ========================================= */

                row.appendChild(
                    idCell
                );

                row.appendChild(
                    customerCell
                );

                row.appendChild(
                    dateCell
                );

                row.appendChild(
                    timeCell
                );

                row.appendChild(
                    guestCell
                );

                row.appendChild(
                    statusCell
                );

                row.appendChild(
                    actionCell
                );


                tableBody.appendChild(
                    row
                );
            }
        );
    }


    /* =====================================================
       OPEN BOOKING MODAL
    ===================================================== */

    function openBooking(booking) {

        selectedBookingId =
            getBookingId(
                booking
            );


        /* ID */

        if (modalBookingId) {

            modalBookingId.textContent =
                `#${safe(
                    selectedBookingId,
                    "BOOKING"
                )}`;
        }


        /* STATUS */

        const status =
            getBookingStatus(
                booking
            );


        if (modalBookingStatus) {

            modalBookingStatus.textContent =
                status;


            modalBookingStatus.className =
                `booking-status ${
                    getStatusClass(
                        status
                    )
                }`;
        }


        if (modalStatusSelect) {

            modalStatusSelect.value =
                status;
        }


        /* CUSTOMER */

        if (modalName) {

            modalName.textContent =
                getCustomerName(
                    booking
                );
        }


        if (modalPhone) {

            modalPhone.textContent =
                getCustomerPhone(
                    booking
                );
        }


        if (modalEmail) {

            modalEmail.textContent =
                getCustomerEmail(
                    booking
                );
        }


        /* BOOKING */

        if (modalDate) {

            modalDate.textContent =
                formatBookingDate(
                    getBookingDate(
                        booking
                    )
                );
        }


        if (modalTime) {

            modalTime.textContent =
                getBookingTime(
                    booking
                );
        }


        if (modalGuests) {

            const guests =
                getGuests(
                    booking
                );


            modalGuests.textContent =
                `${guests} ${
                    guests === 1
                        ? "Guest"
                        : "Guests"
                }`;
        }


        /* OCCASION */

        if (modalOccasion) {

            modalOccasion.textContent =
                getOccasion(
                    booking
                );
        }


        /* REQUEST */

        if (modalRequest) {

            modalRequest.textContent =
                getRequest(
                    booking
                );
        }


        /* CREATED */

        if (modalCreated) {

            modalCreated.textContent =
                formatCreatedDate(
                    booking
                );
        }


        /* SHOW */

        modal?.classList.add(
            "show"
        );


        document.body.style.overflow =
            "hidden";
    }


    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    function closeModal() {

        modal?.classList.remove(
            "show"
        );


        document.body.style.overflow =
            "";


        selectedBookingId =
            null;
    }


    modalClose?.addEventListener(
        "click",
        closeModal
    );


    closeDetails?.addEventListener(
        "click",
        closeModal
    );


    modalOverlay?.addEventListener(
        "click",
        closeModal
    );


    /* =====================================================
       LIVE STATUS PREVIEW
    ===================================================== */

    modalStatusSelect?.addEventListener(
        "change",
        () => {

            if (!modalBookingStatus) {
                return;
            }


            const status =
                modalStatusSelect.value;


            modalBookingStatus.textContent =
                status;


            modalBookingStatus.className =
                `booking-status ${
                    getStatusClass(
                        status
                    )
                }`;
        }
    );


    /* =====================================================
       SAVE STATUS
    ===================================================== */

    saveStatusButton?.addEventListener(
        "click",
        () => {

            if (!selectedBookingId) {

                return;
            }


            const index =
                bookings.findIndex(
                    booking =>
                        getBookingId(
                            booking
                        ) ===
                        selectedBookingId
                );


            if (index === -1) {

                showToast(
                    "Booking Not Found",
                    "Unable to update this reservation."
                );

                return;
            }


            const newStatus =
                modalStatusSelect?.value ||
                "Pending";


            /* UPDATE */

            bookings[index].status =
                newStatus;


            bookings[index].updatedAt =
                new Date()
                    .toISOString();


            /* SAVE */

            saveBookings();


            /* SYNC LAST BOOKING */

            syncLastBooking(
                bookings[index]
            );


            /* UPDATE UI */

            if (modalBookingStatus) {

                modalBookingStatus.textContent =
                    newStatus;


                modalBookingStatus.className =
                    `booking-status ${
                        getStatusClass(
                            newStatus
                        )
                    }`;
            }


            calculateStats();

            applyFilters();


            showToast(
                "Booking Updated",
                `Reservation status changed to ${newStatus}.`
            );
        }
    );


    /* =====================================================
       SYNC LAST BOOKING
    ===================================================== */

    function syncLastBooking(
        updatedBooking
    ) {

        [
            "janataLastBooking",
            "janataCurrentBooking"
        ].forEach(
            key => {

                try {

                    const data =
                        JSON.parse(
                            localStorage.getItem(
                                key
                            )
                        );


                    if (
                        data &&
                        getBookingId(data) ===
                        getBookingId(
                            updatedBooking
                        )
                    ) {

                        localStorage.setItem(
                            key,
                            JSON.stringify(
                                updatedBooking
                            )
                        );
                    }

                } catch (error) {

                    console.error(
                        `Unable to sync ${key}`,
                        error
                    );
                }
            }
        );
    }


    /* =====================================================
       SEARCH
    ===================================================== */

    searchInput?.addEventListener(
        "input",
        applyFilters
    );


    /* =====================================================
       STATUS FILTER
    ===================================================== */

    statusFilter?.addEventListener(
        "change",
        applyFilters
    );


    /* =====================================================
       DATE FILTER
    ===================================================== */

    dateFilter?.addEventListener(
        "change",
        applyFilters
    );


    /* =====================================================
       SORT
    ===================================================== */

    sortSelect?.addEventListener(
        "change",
        applyFilters
    );


    /* =====================================================
       RESET FILTER
    ===================================================== */

    resetFilterButton?.addEventListener(
        "click",
        () => {

            if (searchInput) {
                searchInput.value = "";
            }


            if (statusFilter) {
                statusFilter.value =
                    "all";
            }


            if (dateFilter) {
                dateFilter.value =
                    "";
            }


            if (sortSelect) {
                sortSelect.value =
                    "upcoming";
            }


            applyFilters();


            showToast(
                "Filters Reset",
                "All booking filters have been cleared."
            );
        }
    );


    /* =====================================================
       REFRESH
    ===================================================== */

    function refreshBookings(
        button
    ) {

        button?.classList.add(
            "loading"
        );


        setTimeout(
            () => {

                loadBookings();


                button?.classList.remove(
                    "loading"
                );


                showToast(
                    "Bookings Refreshed",
                    "Latest reservation data loaded."
                );

            },
            400
        );
    }


    refreshButton?.addEventListener(
        "click",
        () => {

            refreshBookings(
                refreshButton
            );
        }
    );


    topRefreshButton?.addEventListener(
        "click",
        () => {

            topRefreshButton
                .classList.add(
                    "admin-refreshing"
                );


            setTimeout(
                () => {

                    loadBookings();


                    topRefreshButton
                        .classList.remove(
                            "admin-refreshing"
                        );


                    showToast(
                        "Bookings Refreshed",
                        "Latest bookings loaded."
                    );

                },
                400
            );
        }
    );


    /* =====================================================
       TOAST
    ===================================================== */

    function showToast(
        title,
        message
    ) {

        if (!toast) {
            return;
        }


        if (toastTitle) {

            toastTitle.textContent =
                title;
        }


        if (toastMessage) {

            toastMessage.textContent =
                message;
        }


        toast.classList.add(
            "show"
        );


        clearTimeout(
            toastTimer
        );


        toastTimer =
            setTimeout(
                () => {

                    toast.classList.remove(
                        "show"
                    );

                },
                2600
            );
    }


    /* =====================================================
       SIDEBAR
    ===================================================== */

    function openSidebar() {

        sidebar?.classList.add(
            "show"
        );


        overlay?.classList.add(
            "show"
        );


        document.body.style.overflow =
            "hidden";
    }


    function closeSidebar() {

        sidebar?.classList.remove(
            "show"
        );


        overlay?.classList.remove(
            "show"
        );


        document.body.style.overflow =
            "";
    }


    menuButton?.addEventListener(
        "click",
        openSidebar
    );


    sidebarClose?.addEventListener(
        "click",
        closeSidebar
    );


    overlay?.addEventListener(
        "click",
        closeSidebar
    );


    /* =====================================================
       ESC KEY
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key !== "Escape"
            ) {
                return;
            }


            if (
                modal?.classList.contains(
                    "show"
                )
            ) {

                closeModal();

            } else {

                closeSidebar();
            }
        }
    );


    /* =====================================================
       STORAGE CHANGE
    ===================================================== */

    window.addEventListener(
        "storage",
        event => {

            if (
                event.key ===
                "janataBookings"
            ) {

                loadBookings();


                showToast(
                    "Booking Activity",
                    "Reservation information has been updated."
                );
            }
        }
    );


    /* =====================================================
       YEAR
    ===================================================== */

    if (currentYear) {

        currentYear.textContent =
            new Date()
                .getFullYear();
    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    loadBookings();


    console.log(
        "Janata Admin Bookings:",
        bookings
    );

});