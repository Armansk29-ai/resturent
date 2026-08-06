/* =========================================================
   JANATA RESTAURANT - ADMIN ORDERS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const tableBody = document.getElementById("ordersTableBody");

    const searchInput = document.getElementById("orderSearch");
    const statusFilter = document.getElementById("orderStatusFilter");
    const paymentFilter = document.getElementById("orderPaymentFilter");
    const sortSelect = document.getElementById("orderSort");

    const totalCount = document.getElementById("ordersTotalCount");
    const pendingCount = document.getElementById("ordersPendingCount");
    const preparingCount = document.getElementById("ordersPreparingCount");
    const deliveredCount = document.getElementById("ordersDeliveredCount");
    const cancelledCount = document.getElementById("ordersCancelledCount");

    const showingCount = document.getElementById("ordersShowingCount");

    const emptyState = document.getElementById("ordersEmpty");
    const noResult = document.getElementById("ordersNoResult");

    const sidebarOrderCount = document.getElementById("sidebarOrderCount");
    const sidebarBookingCount = document.getElementById("sidebarBookingCount");

    const refreshButton = document.getElementById("ordersRefreshButton");
    const topRefreshButton = document.getElementById("refreshOrders");

    /* MODAL */

    const modal = document.getElementById("orderDetailsModal");
    const modalOverlay = document.getElementById("orderModalOverlay");
    const modalClose = document.getElementById("orderModalClose");
    const closeDetails = document.getElementById("closeOrderDetails");

    const modalOrderId = document.getElementById("modalOrderId");
    const modalCurrentStatus = document.getElementById("modalCurrentStatus");
    const modalStatusSelect = document.getElementById("modalStatusSelect");

    const modalCustomerName = document.getElementById("modalCustomerName");
    const modalCustomerPhone = document.getElementById("modalCustomerPhone");
    const modalCustomerEmail = document.getElementById("modalCustomerEmail");

    const modalAddress = document.getElementById("modalAddress");
    const modalCity = document.getElementById("modalCity");
    const modalPincode = document.getElementById("modalPincode");

    const modalOrderItems = document.getElementById("modalOrderItems");

    const modalPaymentMethod = document.getElementById("modalPaymentMethod");
    const modalPaymentStatus = document.getElementById("modalPaymentStatus");

    const modalSubtotal = document.getElementById("modalSubtotal");
    const modalDelivery = document.getElementById("modalDelivery");
    const modalTax = document.getElementById("modalTax");
    const modalGrandTotal = document.getElementById("modalGrandTotal");

    const modalCreatedAt = document.getElementById("modalCreatedAt");

    const saveStatusButton = document.getElementById("saveOrderStatus");

    /* TOAST */

    const toast = document.getElementById("adminToast");
    const toastTitle = document.getElementById("adminToastTitle");
    const toastMessage = document.getElementById("adminToastMessage");

    /* MOBILE */

    const sidebar = document.getElementById("adminSidebar");
    const overlay = document.getElementById("adminOverlay");
    const menuButton = document.getElementById("adminMenuButton");
    const sidebarClose = document.getElementById("sidebarClose");

    const currentYear = document.getElementById("adminCurrentYear");


    /* =====================================================
       STATE
    ===================================================== */

    let orders = [];
    let filteredOrders = [];
    let selectedOrderId = null;
    let toastTimer;


    /* =====================================================
       SAFE STORAGE
    ===================================================== */

    function getStorageArray(key) {

        try {

            const data = JSON.parse(
                localStorage.getItem(key)
            );

            return Array.isArray(data)
                ? data
                : [];

        } catch (error) {

            console.error(
                `Cannot read ${key}`,
                error
            );

            return [];
        }
    }


    /* =====================================================
       LOAD ORDERS
    ===================================================== */

    function loadOrders() {

        orders = getStorageArray("janataOrders");

        /*
           Compatibility with old checkout system.
        */

        if (orders.length === 0) {

            try {

                const lastOrder = JSON.parse(
                    localStorage.getItem("janataLastOrder")
                );

                if (
                    lastOrder &&
                    typeof lastOrder === "object"
                ) {
                    orders = [lastOrder];
                }

            } catch (error) {

                console.error(
                    "Cannot read janataLastOrder",
                    error
                );
            }
        }

        updateSidebarCounts();

        calculateStats();

        applyFilters();
    }


    /* =====================================================
       SAVE ORDERS
    ===================================================== */

    function saveOrders() {

        localStorage.setItem(
            "janataOrders",
            JSON.stringify(orders)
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


    function money(value) {

        return Number(value || 0)
            .toLocaleString(
                "en-IN",
                {
                    maximumFractionDigits: 2
                }
            );
    }


    function getOrderId(order) {

        return String(
            order.orderId ||
            order.id ||
            order.orderNumber ||
            ""
        );
    }


    function getStatus(order) {

        return safe(
            order.status,
            "Order Placed"
        );
    }


    function getStatusClass(status) {

        return normalize(status)
            .replace(/\s+/g, "-");
    }


    /* =====================================================
       ORDER TOTAL
    ===================================================== */

    function getOrderTotal(order) {

        const bill = order.bill || {};

        return Number(
            bill.grandTotal ??
            bill.total ??
            order.grandTotal ??
            order.total ??
            0
        );
    }


    function getSubtotal(order) {

        return Number(
            order.bill?.subtotal ??
            order.subtotal ??
            0
        );
    }


    function getDelivery(order) {

        return Number(
            order.bill?.delivery ??
            order.bill?.deliveryCharge ??
            order.delivery ??
            order.deliveryCharge ??
            0
        );
    }


    function getTax(order) {

        return Number(
            order.bill?.tax ??
            order.bill?.gst ??
            order.tax ??
            order.gst ??
            0
        );
    }


    /* =====================================================
       PAYMENT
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
            order.paymentMethod ||
            order.payment,
            "COD"
        );
    }


    function getPaymentStatus(order) {

        if (
            order.payment &&
            typeof order.payment === "object"
        ) {

            return safe(
                order.payment.status,
                getPaymentMethod(order) === "COD"
                    ? "Pending"
                    : "Paid"
            );
        }

        return safe(
            order.paymentStatus,
            getPaymentMethod(order) === "COD"
                ? "Pending"
                : "Paid"
        );
    }


    /* =====================================================
       ORDER ITEMS
    ===================================================== */

    function getItems(order) {

        if (Array.isArray(order.items)) {
            return order.items;
        }

        if (Array.isArray(order.cart)) {
            return order.cart;
        }

        return [];
    }


    function getItemQuantity(item) {

        return Number(
            item.quantity ??
            item.qty ??
            1
        );
    }


    function getItemPrice(item) {

        return Number(
            item.price ??
            item.itemPrice ??
            0
        );
    }


    function getTotalItemQuantity(order) {

        return getItems(order).reduce(
            (total, item) => {
                return total + getItemQuantity(item);
            },
            0
        );
    }


    /* =====================================================
       DATE
    ===================================================== */

    function getOrderTimestamp(order) {

        const value =
            order.createdAt ||
            order.orderDate ||
            order.date;

        if (!value) {
            return 0;
        }

        const timestamp =
            new Date(value).getTime();

        return Number.isNaN(timestamp)
            ? 0
            : timestamp;
    }


    function formatDate(order) {

        const value =
            order.createdAt ||
            order.orderDate ||
            order.date;

        if (!value) {
            return "-";
        }

        const date = new Date(value);

        if (
            Number.isNaN(
                date.getTime()
            )
        ) {
            return value;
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


    function formatDateTime(order) {

        const value =
            order.createdAt ||
            order.orderDate ||
            order.date;

        if (!value) {
            return "-";
        }

        const date = new Date(value);

        if (
            Number.isNaN(
                date.getTime()
            )
        ) {
            return value;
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
       CUSTOMER ADDRESS
    ===================================================== */

    function getAddress(order) {

        const delivery =
            order.delivery ||
            order.address ||
            {};

        if (
            typeof delivery === "string"
        ) {
            return delivery;
        }

        return safe(
            delivery.address ||
            delivery.street ||
            order.customer?.address
        );
    }


    function getCity(order) {

        const delivery =
            order.delivery ||
            order.address ||
            {};

        return safe(
            delivery.city ||
            order.customer?.city
        );
    }


    function getPincode(order) {

        const delivery =
            order.delivery ||
            order.address ||
            {};

        return safe(
            delivery.pincode ||
            delivery.pin ||
            order.customer?.pincode
        );
    }


    /* =====================================================
       STATS
    ===================================================== */

    function calculateStats() {

        const pendingStatuses = [
            "order placed",
            "pending",
            "confirmed"
        ];

        const total = orders.length;

        const pending = orders.filter(
            order =>
                pendingStatuses.includes(
                    normalize(
                        getStatus(order)
                    )
                )
        ).length;

        const preparing = orders.filter(
            order =>
                normalize(
                    getStatus(order)
                ) === "preparing"
        ).length;

        const delivered = orders.filter(
            order =>
                normalize(
                    getStatus(order)
                ) === "delivered"
        ).length;

        const cancelled = orders.filter(
            order =>
                normalize(
                    getStatus(order)
                ) === "cancelled"
        ).length;


        if (totalCount) {
            totalCount.textContent = total;
        }

        if (pendingCount) {
            pendingCount.textContent = pending;
        }

        if (preparingCount) {
            preparingCount.textContent = preparing;
        }

        if (deliveredCount) {
            deliveredCount.textContent = delivered;
        }

        if (cancelledCount) {
            cancelledCount.textContent = cancelled;
        }
    }


    /* =====================================================
       SIDEBAR COUNTS
    ===================================================== */

    function updateSidebarCounts() {

        if (sidebarOrderCount) {

            sidebarOrderCount.textContent =
                orders.length;
        }

        if (sidebarBookingCount) {

            sidebarBookingCount.textContent =
                getStorageArray(
                    "janataBookings"
                ).length;
        }
    }


    /* =====================================================
       FILTER
    ===================================================== */

    function applyFilters() {

        const search =
            normalize(
                searchInput?.value
            );

        const status =
            statusFilter?.value || "all";

        const payment =
            paymentFilter?.value || "all";

        const sort =
            sortSelect?.value || "newest";


        filteredOrders =
            orders.filter(order => {

                /* SEARCH */

                const searchText = [
                    getOrderId(order),
                    order.customer?.name,
                    order.customer?.phone,
                    order.customer?.email
                ]
                    .join(" ")
                    .toLowerCase();


                const matchesSearch =
                    !search ||
                    searchText.includes(search);


                /* STATUS */

                const matchesStatus =
                    status === "all" ||
                    normalize(
                        getStatus(order)
                    ) === normalize(status);


                /* PAYMENT */

                const matchesPayment =
                    payment === "all" ||
                    normalize(
                        getPaymentMethod(order)
                    ) === normalize(payment);


                return (
                    matchesSearch &&
                    matchesStatus &&
                    matchesPayment
                );

            });


        /* SORT */

        filteredOrders.sort(
            (a, b) => {

                switch (sort) {

                    case "oldest":
                        return (
                            getOrderTimestamp(a) -
                            getOrderTimestamp(b)
                        );

                    case "high":
                        return (
                            getOrderTotal(b) -
                            getOrderTotal(a)
                        );

                    case "low":
                        return (
                            getOrderTotal(a) -
                            getOrderTotal(b)
                        );

                    default:
                        return (
                            getOrderTimestamp(b) -
                            getOrderTimestamp(a)
                        );
                }
            }
        );


        renderOrders();
    }


    /* =====================================================
       CREATE TEXT ELEMENT
    ===================================================== */

    function createElement(
        tag,
        className,
        text
    ) {

        const element =
            document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (
            text !== undefined &&
            text !== null
        ) {
            element.textContent = text;
        }

        return element;
    }


    /* =====================================================
       RENDER ORDERS
    ===================================================== */

    function renderOrders() {

        if (!tableBody) {
            return;
        }

        tableBody.innerHTML = "";

        emptyState?.classList.remove("show");
        noResult?.classList.remove("show");


        if (orders.length === 0) {

            emptyState?.classList.add("show");

            if (showingCount) {
                showingCount.textContent = "0";
            }

            return;
        }


        if (
            filteredOrders.length === 0
        ) {

            noResult?.classList.add("show");

            if (showingCount) {
                showingCount.textContent = "0";
            }

            return;
        }


        if (showingCount) {

            showingCount.textContent =
                filteredOrders.length;
        }


        filteredOrders.forEach(order => {

            const row =
                document.createElement("tr");


            /* =============================
               ORDER ID
            ============================= */

            const idCell =
                createElement(
                    "td",
                    "order-table-id",
                    `#${safe(
                        getOrderId(order),
                        "ORDER"
                    )}`
                );


            /* =============================
               CUSTOMER
            ============================= */

            const customerCell =
                document.createElement("td");

            const customer =
                createElement(
                    "div",
                    "order-customer"
                );

            const avatar =
                createElement(
                    "div",
                    "order-customer-avatar"
                );

            avatar.innerHTML =
                '<i class="fa-regular fa-user"></i>';

            const info =
                createElement(
                    "div",
                    "order-customer-info"
                );

            const name =
                createElement(
                    "strong",
                    "",
                    safe(
                        order.customer?.name,
                        "Customer"
                    )
                );

            const phone =
                createElement(
                    "span",
                    "",
                    safe(
                        order.customer?.phone
                    )
                );

            info.appendChild(name);
            info.appendChild(phone);

            customer.appendChild(avatar);
            customer.appendChild(info);

            customerCell.appendChild(customer);


            /* =============================
               DATE
            ============================= */

            const dateCell =
                createElement(
                    "td",
                    "",
                    formatDate(order)
                );


            /* =============================
               ITEMS
            ============================= */

            const itemsCell =
                document.createElement("td");

            const itemsCount =
                createElement(
                    "span",
                    "order-items-count"
                );

            itemsCount.innerHTML =
                '<i class="fa-solid fa-utensils"></i>';

            itemsCount.append(
                document.createTextNode(
                    `${getTotalItemQuantity(order)} items`
                )
            );

            itemsCell.appendChild(
                itemsCount
            );


            /* =============================
               AMOUNT
            ============================= */

            const amountCell =
                createElement(
                    "td",
                    "order-table-amount",
                    `₹${money(
                        getOrderTotal(order)
                    )}`
                );


            /* =============================
               PAYMENT
            ============================= */

            const paymentCell =
                document.createElement("td");

            const paymentBadge =
                createElement(
                    "span",
                    "order-payment-badge"
                );

            paymentBadge.innerHTML =
                '<i class="fa-regular fa-credit-card"></i>';

            paymentBadge.append(
                document.createTextNode(
                    getPaymentMethod(order)
                )
            );

            paymentCell.appendChild(
                paymentBadge
            );


            /* =============================
               STATUS
            ============================= */

            const statusCell =
                document.createElement("td");

            const orderStatus =
                getStatus(order);

            const statusBadge =
                createElement(
                    "span",
                    `admin-status ${getStatusClass(
                        orderStatus
                    )}`,
                    orderStatus
                );

            statusCell.appendChild(
                statusBadge
            );


            /* =============================
               ACTION
            ============================= */

            const actionCell =
                document.createElement("td");

            const viewButton =
                createElement(
                    "button",
                    "order-view-btn"
                );

            viewButton.type = "button";

            viewButton.title =
                "View Order";

            viewButton.innerHTML =
                '<i class="fa-regular fa-eye"></i>';

            viewButton.addEventListener(
                "click",
                () => {
                    openOrder(order);
                }
            );

            actionCell.appendChild(
                viewButton
            );


            /* APPEND */

            row.appendChild(idCell);
            row.appendChild(customerCell);
            row.appendChild(dateCell);
            row.appendChild(itemsCell);
            row.appendChild(amountCell);
            row.appendChild(paymentCell);
            row.appendChild(statusCell);
            row.appendChild(actionCell);

            tableBody.appendChild(row);
        });
    }


    /* =====================================================
       OPEN ORDER MODAL
    ===================================================== */

    function openOrder(order) {

        selectedOrderId =
            getOrderId(order);

        if (modalOrderId) {

            modalOrderId.textContent =
                `#${safe(
                    selectedOrderId,
                    "ORDER"
                )}`;
        }


        /* STATUS */

        const status =
            getStatus(order);

        if (modalCurrentStatus) {

            modalCurrentStatus.textContent =
                status;

            modalCurrentStatus.className =
                `admin-status ${
                    getStatusClass(status)
                }`;
        }

        if (modalStatusSelect) {
            modalStatusSelect.value = status;
        }


        /* CUSTOMER */

        if (modalCustomerName) {

            modalCustomerName.textContent =
                safe(
                    order.customer?.name
                );
        }

        if (modalCustomerPhone) {

            modalCustomerPhone.textContent =
                safe(
                    order.customer?.phone
                );
        }

        if (modalCustomerEmail) {

            modalCustomerEmail.textContent =
                safe(
                    order.customer?.email
                );
        }


        /* DELIVERY */

        if (modalAddress) {
            modalAddress.textContent =
                getAddress(order);
        }

        if (modalCity) {
            modalCity.textContent =
                getCity(order);
        }

        if (modalPincode) {
            modalPincode.textContent =
                getPincode(order);
        }


        /* PAYMENT */

        if (modalPaymentMethod) {

            modalPaymentMethod.textContent =
                getPaymentMethod(order);
        }

        if (modalPaymentStatus) {

            modalPaymentStatus.textContent =
                getPaymentStatus(order);
        }


        /* BILL */

        if (modalSubtotal) {
            modalSubtotal.textContent =
                money(
                    getSubtotal(order)
                );
        }

        if (modalDelivery) {
            modalDelivery.textContent =
                money(
                    getDelivery(order)
                );
        }

        if (modalTax) {
            modalTax.textContent =
                money(
                    getTax(order)
                );
        }

        if (modalGrandTotal) {

            modalGrandTotal.textContent =
                money(
                    getOrderTotal(order)
                );
        }


        /* DATE */

        if (modalCreatedAt) {

            modalCreatedAt.textContent =
                formatDateTime(order);
        }


        renderModalItems(order);


        modal?.classList.add("show");

        document.body.style.overflow =
            "hidden";
    }


    /* =====================================================
       MODAL ITEMS
    ===================================================== */

    function renderModalItems(order) {

        if (!modalOrderItems) {
            return;
        }

        modalOrderItems.innerHTML = "";

        const items =
            getItems(order);


        if (items.length === 0) {

            const empty =
                createElement(
                    "p",
                    "",
                    "No item information available."
                );

            empty.style.color = "#666";
            empty.style.fontSize = "8px";

            modalOrderItems.appendChild(
                empty
            );

            return;
        }


        items.forEach(item => {

            const quantity =
                getItemQuantity(item);

            const price =
                getItemPrice(item);

            const itemTotal =
                price * quantity;


            const itemRow =
                createElement(
                    "div",
                    "modal-order-item"
                );


            const info =
                createElement(
                    "div",
                    "modal-order-item-info"
                );


            const name =
                createElement(
                    "strong",
                    "",
                    safe(
                        item.name ||
                        item.title,
                        "Food Item"
                    )
                );


            const unitPrice =
                createElement(
                    "span",
                    "",
                    `₹${money(price)} each`
                );


            info.appendChild(name);
            info.appendChild(unitPrice);


            const qty =
                createElement(
                    "span",
                    "modal-order-item-qty",
                    `Qty: ${quantity}`
                );


            const total =
                createElement(
                    "strong",
                    "modal-order-item-price",
                    `₹${money(itemTotal)}`
                );


            itemRow.appendChild(info);
            itemRow.appendChild(qty);
            itemRow.appendChild(total);


            modalOrderItems.appendChild(
                itemRow
            );
        });
    }


    /* =====================================================
       CLOSE MODAL
    ===================================================== */

    function closeModal() {

        modal?.classList.remove("show");

        document.body.style.overflow = "";

        selectedOrderId = null;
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
       SAVE ORDER STATUS
    ===================================================== */

    saveStatusButton?.addEventListener(
        "click",
        () => {

            if (!selectedOrderId) {
                return;
            }

            const newStatus =
                modalStatusSelect?.value;

            const orderIndex =
                orders.findIndex(
                    order =>
                        getOrderId(order) ===
                        selectedOrderId
                );


            if (orderIndex === -1) {

                showToast(
                    "Order Not Found",
                    "Unable to update this order."
                );

                return;
            }


            orders[orderIndex].status =
                newStatus;

            orders[orderIndex].updatedAt =
                new Date().toISOString();


            /*
               Automatically update payment
               status for COD after delivery.
            */

            if (
                normalize(
                    getPaymentMethod(
                        orders[orderIndex]
                    )
                ) === "cod" &&
                newStatus === "Delivered"
            ) {

                if (
                    orders[orderIndex].payment &&
                    typeof orders[orderIndex].payment === "object"
                ) {

                    orders[orderIndex]
                        .payment.status = "Paid";

                } else {

                    orders[orderIndex]
                        .paymentStatus = "Paid";
                }
            }


            saveOrders();


            /*
               Keep last/current order synced
               when same order is updated.
            */

            syncSpecialOrderStorage(
                orders[orderIndex]
            );


            if (modalCurrentStatus) {

                modalCurrentStatus.textContent =
                    newStatus;

                modalCurrentStatus.className =
                    `admin-status ${
                        getStatusClass(
                            newStatus
                        )
                    }`;
            }


            calculateStats();

            applyFilters();


            showToast(
                "Order Updated",
                `Order status changed to ${newStatus}.`
            );
        }
    );


    /* =====================================================
       SYNC LAST/CURRENT ORDER
    ===================================================== */

    function syncSpecialOrderStorage(
        updatedOrder
    ) {

        [
            "janataLastOrder",
            "janataCurrentOrder"
        ].forEach(key => {

            try {

                const stored =
                    JSON.parse(
                        localStorage.getItem(key)
                    );

                if (
                    stored &&
                    getOrderId(stored) ===
                    getOrderId(updatedOrder)
                ) {

                    localStorage.setItem(
                        key,
                        JSON.stringify(
                            updatedOrder
                        )
                    );
                }

            } catch (error) {

                console.error(
                    `Cannot sync ${key}`,
                    error
                );
            }

        });
    }


    /* =====================================================
       LIVE MODAL STATUS PREVIEW
    ===================================================== */

    modalStatusSelect?.addEventListener(
        "change",
        () => {

            if (!modalCurrentStatus) {
                return;
            }

            const status =
                modalStatusSelect.value;

            modalCurrentStatus.textContent =
                status;

            modalCurrentStatus.className =
                `admin-status ${
                    getStatusClass(status)
                }`;
        }
    );


    /* =====================================================
       SEARCH + FILTER EVENTS
    ===================================================== */

    searchInput?.addEventListener(
        "input",
        applyFilters
    );

    statusFilter?.addEventListener(
        "change",
        applyFilters
    );

    paymentFilter?.addEventListener(
        "change",
        applyFilters
    );

    sortSelect?.addEventListener(
        "change",
        applyFilters
    );


    /* =====================================================
       REFRESH
    ===================================================== */

    function refreshOrders(button) {

        button?.classList.add("loading");

        setTimeout(
            () => {

                loadOrders();

                button?.classList.remove(
                    "loading"
                );

                showToast(
                    "Orders Refreshed",
                    "Latest order data has been loaded."
                );

            },
            400
        );
    }


    refreshButton?.addEventListener(
        "click",
        () => {
            refreshOrders(
                refreshButton
            );
        }
    );


    topRefreshButton?.addEventListener(
        "click",
        () => {

            topRefreshButton.classList.add(
                "admin-refreshing"
            );

            setTimeout(
                () => {

                    loadOrders();

                    topRefreshButton.classList.remove(
                        "admin-refreshing"
                    );

                    showToast(
                        "Orders Refreshed",
                        "Latest orders loaded."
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
            toastTitle.textContent = title;
        }

        if (toastMessage) {
            toastMessage.textContent = message;
        }

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(
            () => {
                toast.classList.remove(
                    "show"
                );
            },
            2500
        );
    }


    /* =====================================================
       MOBILE SIDEBAR
    ===================================================== */

    function openSidebar() {

        sidebar?.classList.add("show");

        overlay?.classList.add("show");

        document.body.style.overflow =
            "hidden";
    }


    function closeSidebar() {

        sidebar?.classList.remove("show");

        overlay?.classList.remove("show");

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

            if (event.key === "Escape") {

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
        }
    );


    /* =====================================================
       STORAGE UPDATE
    ===================================================== */

    window.addEventListener(
        "storage",
        event => {

            if (
                event.key === "janataOrders"
            ) {

                loadOrders();

                showToast(
                    "New Order Activity",
                    "Order information has been updated."
                );
            }
        }
    );


    /* =====================================================
       YEAR
    ===================================================== */

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();
    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    loadOrders();

    console.log(
        "Janata Admin Orders Loaded:",
        orders
    );

});
function changeStatus(orderId, status) {

    let orders = JSON.parse(
        localStorage.getItem("janataOrders")
    ) || [];

    orders.forEach(order => {

        if (order.orderId === orderId) {

            order.status = status;

        }

    });

    localStorage.setItem(
        "janataOrders",
        JSON.stringify(orders)
    );

    alert("Status Updated");

    location.reload();

}