/* =========================================================
   JANATA RESTAURANT - ADMIN DASHBOARD
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const totalOrders = document.getElementById("totalOrders");
    const totalRevenue = document.getElementById("totalRevenue");
    const totalBookings = document.getElementById("totalBookings");
    const totalCustomers = document.getElementById("totalCustomers");

    const todayOrders = document.getElementById("todayOrders");
    const todayRevenue = document.getElementById("todayRevenue");
    const todayBookings = document.getElementById("todayBookings");
    const pendingOrders = document.getElementById("pendingOrders");

    const sidebarOrderCount =
        document.getElementById("sidebarOrderCount");

    const sidebarBookingCount =
        document.getElementById("sidebarBookingCount");

    const recentOrdersTable =
        document.getElementById("recentOrdersTable");

    const recentBookings =
        document.getElementById("recentBookings");

    const ordersEmptyState =
        document.getElementById("ordersEmptyState");

    const bookingsEmptyState =
        document.getElementById("bookingsEmptyState");

    const dashboardDate =
        document.getElementById("dashboardDate");

    const adminCurrentYear =
        document.getElementById("adminCurrentYear");

    const refreshDashboard =
        document.getElementById("refreshDashboard");

    const notificationDot =
        document.getElementById("notificationDot");

    const adminToast =
        document.getElementById("adminToast");

    const adminToastTitle =
        document.getElementById("adminToastTitle");

    const adminToastMessage =
        document.getElementById("adminToastMessage");


    /* SIDEBAR */

    const adminSidebar =
        document.getElementById("adminSidebar");

    const adminOverlay =
        document.getElementById("adminOverlay");

    const adminMenuButton =
        document.getElementById("adminMenuButton");

    const sidebarClose =
        document.getElementById("sidebarClose");


    /* =====================================================
       HELPERS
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
                `Invalid localStorage data: ${key}`,
                error
            );

            return [];
        }
    }


    function money(value) {

        return Number(value || 0)
            .toLocaleString(
                "en-IN",
                {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2
                }
            );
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


    /* =====================================================
       LOCAL DATE STRING
    ===================================================== */

    function getLocalDateString(date = new Date()) {

        const year =
            date.getFullYear();

        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                date.getDate()
            ).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    /* =====================================================
       FORMAT DATE
    ===================================================== */

    function formatDate(dateString) {

        if (!dateString) {
            return "-";
        }


        /*
           Handles YYYY-MM-DD safely without
           UTC date shifting.
        */

        if (
            /^\d{4}-\d{2}-\d{2}$/.test(
                dateString
            )
        ) {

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


        const date =
            new Date(dateString);


        if (
            Number.isNaN(
                date.getTime()
            )
        ) {

            return dateString;
        }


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
       ORDER DATE
    ===================================================== */

    function getOrderDate(order) {

        /*
           Our checkout may store:
           date = formatted/display date
           createdAt = ISO timestamp

           createdAt is best for date comparisons.
        */

        if (order.createdAt) {

            const date =
                new Date(order.createdAt);

            if (
                !Number.isNaN(
                    date.getTime()
                )
            ) {

                return getLocalDateString(date);
            }
        }


        if (
            order.date &&
            /^\d{4}-\d{2}-\d{2}$/.test(
                order.date
            )
        ) {

            return order.date;
        }


        return "";
    }


    /* =====================================================
       GET ORDER TOTAL
    ===================================================== */

    function getOrderTotal(order) {

        const bill =
            order.bill || {};


        /*
           Support different possible property
           names used during development.
        */

        return Number(
            bill.grandTotal ??
            bill.total ??
            order.grandTotal ??
            order.total ??
            0
        );
    }


    /* =====================================================
       NORMALIZE STATUS
    ===================================================== */

    function normalizeStatus(status) {

        return String(
            status || "Pending"
        )
            .trim()
            .toLowerCase();
    }


    function statusClass(status) {

        return normalizeStatus(status)
            .replace(/\s+/g, "-");
    }


    /* =====================================================
       PAYMENT METHOD
    ===================================================== */

    function getPaymentMethod(order) {

        if (
            order.payment &&
            typeof order.payment === "object"
        ) {

            return safe(
                order.payment.method,
                "COD"
            );
        }


        return safe(
            order.payment,
            "COD"
        );
    }


    /* =====================================================
       LOAD DATA
    ===================================================== */

    function getDashboardData() {

        let orders =
            getStorageArray(
                "janataOrders"
            );


        /*
           Compatibility fallback.

           If old checkout saved only
           janataLastOrder, show it too.
        */

        if (orders.length === 0) {

            try {

                const lastOrder =
                    JSON.parse(
                        localStorage.getItem(
                            "janataLastOrder"
                        )
                    );


                if (
                    lastOrder &&
                    typeof lastOrder === "object"
                ) {

                    orders = [
                        lastOrder
                    ];
                }

            } catch (error) {

                console.error(
                    "Unable to load last order.",
                    error
                );
            }
        }


        const bookings =
            getStorageArray(
                "janataBookings"
            );


        return {
            orders,
            bookings
        };
    }


    /* =====================================================
       CUSTOMERS
    ===================================================== */

    function getUniqueCustomers(
        orders,
        bookings
    ) {

        const customers =
            new Map();


        function addCustomer(customer) {

            if (!customer) return;


            const phone =
                String(
                    customer.phone || ""
                ).trim();


            const email =
                String(
                    customer.email || ""
                )
                    .trim()
                    .toLowerCase();


            /*
               Phone preferred as unique ID.
            */

            const key =
                phone ||
                email;


            if (!key) {
                return;
            }


            if (
                !customers.has(key)
            ) {

                customers.set(
                    key,
                    customer
                );
            }
        }


        orders.forEach(order => {

            addCustomer(
                order.customer
            );

        });


        bookings.forEach(booking => {

            addCustomer(
                booking.customer
            );

        });


        return customers.size;
    }


    /* =====================================================
       COUNTER ANIMATION
    ===================================================== */

    function animateNumber(
        element,
        target
    ) {

        if (!element) return;


        target =
            Number(target || 0);


        const duration = 450;

        const startTime =
            performance.now();


        function update(currentTime) {

            const elapsed =
                currentTime -
                startTime;


            const progress =
                Math.min(
                    elapsed / duration,
                    1
                );


            const value =
                Math.floor(
                    target * progress
                );


            element.textContent =
                value.toLocaleString(
                    "en-IN"
                );


            if (progress < 1) {

                requestAnimationFrame(
                    update
                );

            } else {

                element.textContent =
                    target.toLocaleString(
                        "en-IN"
                    );
            }
        }


        requestAnimationFrame(
            update
        );
    }


    /* =====================================================
       CALCULATE DASHBOARD
    ===================================================== */

    function calculateDashboard(
        orders,
        bookings
    ) {

        const today =
            getLocalDateString();


        /* TOTAL REVENUE */

        const revenue =
            orders.reduce(
                (total, order) => {

                    /*
                       Cancelled orders shouldn't
                       count as revenue.
                    */

                    if (
                        normalizeStatus(
                            order.status
                        ) === "cancelled"
                    ) {

                        return total;
                    }


                    return (
                        total +
                        getOrderTotal(order)
                    );

                },
                0
            );


        /* TODAY ORDERS */

        const todaysOrders =
            orders.filter(order => {

                return (
                    getOrderDate(order)
                    === today
                );

            });


        /* TODAY REVENUE */

        const todaysRevenue =
            todaysOrders.reduce(
                (total, order) => {

                    if (
                        normalizeStatus(
                            order.status
                        ) === "cancelled"
                    ) {

                        return total;
                    }


                    return (
                        total +
                        getOrderTotal(order)
                    );

                },
                0
            );


        /* TODAY BOOKINGS */

        const todaysBookings =
            bookings.filter(
                booking => {

                    return (
                        booking.date === today &&
                        normalizeStatus(
                            booking.status
                        ) !== "cancelled"
                    );

                }
            );


        /* PENDING ORDERS */

        const pending =
            orders.filter(order => {

                const status =
                    normalizeStatus(
                        order.status
                    );


                return [
                    "pending",
                    "order placed",
                    "confirmed",
                    "preparing",
                    "processing"
                ].includes(status);

            });


        /* CUSTOMERS */

        const customers =
            getUniqueCustomers(
                orders,
                bookings
            );


        /* RENDER */

        animateNumber(
            totalOrders,
            orders.length
        );


        if (totalRevenue) {

            totalRevenue.textContent =
                money(revenue);
        }


        animateNumber(
            totalBookings,
            bookings.length
        );


        animateNumber(
            totalCustomers,
            customers
        );


        animateNumber(
            todayOrders,
            todaysOrders.length
        );


        if (todayRevenue) {

            todayRevenue.textContent =
                money(todaysRevenue);
        }


        animateNumber(
            todayBookings,
            todaysBookings.length
        );


        animateNumber(
            pendingOrders,
            pending.length
        );


        /* SIDEBAR */

        if (sidebarOrderCount) {

            sidebarOrderCount.textContent =
                orders.length;
        }


        if (sidebarBookingCount) {

            sidebarBookingCount.textContent =
                bookings.length;
        }


        /* NOTIFICATION */

        const notifications =
            pending.length +
            todaysBookings.length;


        notificationDot?.classList.toggle(
            "hidden",
            notifications === 0
        );

    }


    /* =====================================================
       RECENT ORDERS
    ===================================================== */

    function renderRecentOrders(orders) {

        if (!recentOrdersTable) {
            return;
        }


        recentOrdersTable.innerHTML = "";


        if (orders.length === 0) {

            ordersEmptyState
                ?.classList.add("show");

            return;
        }


        ordersEmptyState
            ?.classList.remove("show");


        /*
           Sort newest first.
        */

        const sortedOrders =
            [...orders]
                .sort(
                    (a, b) => {

                        const aTime =
                            new Date(
                                a.createdAt || 0
                            ).getTime();

                        const bTime =
                            new Date(
                                b.createdAt || 0
                            ).getTime();


                        return bTime - aTime;
                    }
                )
                .slice(0, 6);


        sortedOrders.forEach(order => {

            const row =
                document.createElement(
                    "tr"
                );


            /* ORDER */

            const orderCell =
                document.createElement(
                    "td"
                );


            orderCell.className =
                "admin-order-id";


            orderCell.textContent =
                `#${safe(
                    order.orderId ||
                    order.orderNumber,
                    "ORDER"
                )}`;


            /* CUSTOMER */

            const customerCell =
                document.createElement(
                    "td"
                );


            const customerWrapper =
                document.createElement(
                    "div"
                );


            customerWrapper.className =
                "admin-customer-cell";


            const customerName =
                document.createElement(
                    "strong"
                );


            customerName.textContent =
                safe(
                    order.customer?.name,
                    "Customer"
                );


            const customerPhone =
                document.createElement(
                    "span"
                );


            customerPhone.textContent =
                safe(
                    order.customer?.phone
                );


            customerWrapper.appendChild(
                customerName
            );


            customerWrapper.appendChild(
                customerPhone
            );


            customerCell.appendChild(
                customerWrapper
            );


            /* AMOUNT */

            const amountCell =
                document.createElement(
                    "td"
                );


            amountCell.className =
                "admin-amount";


            amountCell.textContent =
                `₹${money(
                    getOrderTotal(order)
                )}`;


            /* PAYMENT */

            const paymentCell =
                document.createElement(
                    "td"
                );


            paymentCell.textContent =
                getPaymentMethod(order);


            /* STATUS */

            const statusCell =
                document.createElement(
                    "td"
                );


            const status =
                safe(
                    order.status,
                    "Order Placed"
                );


            const statusBadge =
                document.createElement(
                    "span"
                );


            statusBadge.className =
                `admin-status ${
                    statusClass(status)
                }`;


            statusBadge.textContent =
                status;


            statusCell.appendChild(
                statusBadge
            );


            /* APPEND */

            row.appendChild(
                orderCell
            );

            row.appendChild(
                customerCell
            );

            row.appendChild(
                amountCell
            );

            row.appendChild(
                paymentCell
            );

            row.appendChild(
                statusCell
            );


            recentOrdersTable.appendChild(
                row
            );

        });

    }


    /* =====================================================
       UPCOMING BOOKINGS
    ===================================================== */

    function renderBookings(bookings) {

        if (!recentBookings) {
            return;
        }


        recentBookings.innerHTML = "";


        const today =
            getLocalDateString();


        /*
           Only active future/current
           reservations.
        */

        const upcoming =
            bookings
                .filter(booking => {

                    return (
                        booking.date >= today &&
                        normalizeStatus(
                            booking.status
                        ) !== "cancelled"
                    );

                })
                .sort(
                    (a, b) => {

                        const dateA =
                            `${a.date} ${
                                a.time || ""
                            }`;

                        const dateB =
                            `${b.date} ${
                                b.time || ""
                            }`;


                        return dateA.localeCompare(
                            dateB
                        );
                    }
                )
                .slice(0, 6);


        if (upcoming.length === 0) {

            bookingsEmptyState
                ?.classList.add("show");

            return;
        }


        bookingsEmptyState
            ?.classList.remove("show");


        upcoming.forEach(booking => {

            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "dashboard-booking-item";


            /* TOP */

            const top =
                document.createElement(
                    "div"
                );


            top.className =
                "dashboard-booking-top";


            const id =
                document.createElement(
                    "span"
                );


            id.className =
                "dashboard-booking-id";


            id.textContent =
                `#${safe(
                    booking.bookingId,
                    "BOOKING"
                )}`;


            const badge =
                document.createElement(
                    "span"
                );


            const status =
                safe(
                    booking.status,
                    "Confirmed"
                );


            badge.className =
                `admin-status ${
                    statusClass(status)
                }`;


            badge.textContent =
                status;


            top.appendChild(id);
            top.appendChild(badge);


            /* CUSTOMER */

            const name =
                document.createElement(
                    "h4"
                );


            name.textContent =
                safe(
                    booking.customer?.name,
                    "Guest"
                );


            const phone =
                document.createElement(
                    "p"
                );


            phone.textContent =
                safe(
                    booking.customer?.phone
                );


            /* INFO */

            const info =
                document.createElement(
                    "div"
                );


            info.className =
                "dashboard-booking-info";


            const dateInfo =
                document.createElement(
                    "span"
                );


            dateInfo.innerHTML =
                '<i class="fa-regular fa-calendar"></i>';


            dateInfo.append(
                document.createTextNode(
                    formatDate(
                        booking.date
                    )
                )
            );


            const timeInfo =
                document.createElement(
                    "span"
                );


            timeInfo.innerHTML =
                '<i class="fa-regular fa-clock"></i>';


            timeInfo.append(
                document.createTextNode(
                    safe(
                        booking.time
                    )
                )
            );


            const guestInfo =
                document.createElement(
                    "span"
                );


            guestInfo.innerHTML =
                '<i class="fa-solid fa-users"></i>';


            guestInfo.append(
                document.createTextNode(
                    `${Number(
                        booking.guests || 0
                    )} Guests`
                )
            );


            info.appendChild(
                dateInfo
            );

            info.appendChild(
                timeInfo
            );

            info.appendChild(
                guestInfo
            );


            /* CARD */

            card.appendChild(top);
            card.appendChild(name);
            card.appendChild(phone);
            card.appendChild(info);


            recentBookings.appendChild(
                card
            );

        });

    }


    /* =====================================================
       DASHBOARD DATE
    ===================================================== */

    function renderDashboardDate() {

        if (!dashboardDate) {
            return;
        }


        dashboardDate.textContent =
            new Date()
                .toLocaleDateString(
                    "en-IN",
                    {
                        weekday: "short",
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );

    }


    /* =====================================================
       TOAST
    ===================================================== */

    let toastTimer;


    function showToast(
        title,
        message
    ) {

        if (!adminToast) {
            return;
        }


        if (adminToastTitle) {

            adminToastTitle.textContent =
                title;
        }


        if (adminToastMessage) {

            adminToastMessage.textContent =
                message;
        }


        adminToast.classList.add(
            "show"
        );


        clearTimeout(
            toastTimer
        );


        toastTimer =
            setTimeout(
                () => {

                    adminToast.classList.remove(
                        "show"
                    );

                },
                2500
            );

    }


    /* =====================================================
       LOAD DASHBOARD
    ===================================================== */

    function loadDashboard(
        showMessage = false
    ) {

        const {
            orders,
            bookings
        } = getDashboardData();


        calculateDashboard(
            orders,
            bookings
        );


        renderRecentOrders(
            orders
        );


        renderBookings(
            bookings
        );


        renderDashboardDate();


        console.log(
            "Admin Dashboard Data:",
            {
                orders,
                bookings
            }
        );


        if (showMessage) {

            showToast(
                "Dashboard Updated",
                "Latest orders and bookings loaded."
            );
        }

    }


    /* =====================================================
       REFRESH BUTTON
    ===================================================== */

    refreshDashboard
        ?.addEventListener(
            "click",
            () => {

                refreshDashboard
                    .classList.add(
                        "admin-refreshing"
                    );


                setTimeout(
                    () => {

                        loadDashboard(
                            true
                        );


                        refreshDashboard
                            .classList.remove(
                                "admin-refreshing"
                            );

                    },
                    450
                );

            }
        );


    /* =====================================================
       MOBILE SIDEBAR
    ===================================================== */

    function openSidebar() {

        adminSidebar
            ?.classList.add("show");

        adminOverlay
            ?.classList.add("show");

        document.body.style.overflow =
            "hidden";

    }


    function closeSidebarMenu() {

        adminSidebar
            ?.classList.remove("show");

        adminOverlay
            ?.classList.remove("show");

        document.body.style.overflow =
            "";

    }


    adminMenuButton
        ?.addEventListener(
            "click",
            openSidebar
        );


    sidebarClose
        ?.addEventListener(
            "click",
            closeSidebarMenu
        );


    adminOverlay
        ?.addEventListener(
            "click",
            closeSidebarMenu
        );


    /* =====================================================
       ESCAPE CLOSE SIDEBAR
    ===================================================== */

    document.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Escape"
            ) {

                closeSidebarMenu();
            }

        }
    );


    /* =====================================================
       AUTO UPDATE IF STORAGE CHANGES
    ===================================================== */

    window.addEventListener(
        "storage",
        event => {

            if (
                event.key ===
                    "janataOrders" ||
                event.key ===
                    "janataBookings"
            ) {

                loadDashboard();


                showToast(
                    "New Activity",
                    "Restaurant data has been updated."
                );
            }

        }
    );


    /* =====================================================
       CURRENT YEAR
    ===================================================== */

    if (adminCurrentYear) {

        adminCurrentYear.textContent =
            new Date().getFullYear();
    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    loadDashboard();


    console.log(
        "Janata Admin Dashboard Loaded"
    );

});