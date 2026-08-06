/* =========================================================
   JANATA RESTAURANT - INVOICE JS
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       GET ORDER FROM LOCAL STORAGE
    ===================================================== */

    const order = JSON.parse(
        localStorage.getItem("janataCurrentOrder")
    );


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const heroOrderId =
        document.getElementById("heroOrderId");

    const invoiceNumber =
        document.getElementById("invoiceNumber");

    const invoiceOrderId =
        document.getElementById("invoiceOrderId");

    const invoiceDate =
        document.getElementById("invoiceDate");

    const invoiceTime =
        document.getElementById("invoiceTime");


    /* CUSTOMER */

    const customerName =
        document.getElementById("invoiceCustomerName");

    const customerPhone =
        document.getElementById("invoiceCustomerPhone");

    const customerEmail =
        document.getElementById("invoiceCustomerEmail");

    const deliveryType =
        document.getElementById("invoiceDeliveryType");

    const invoiceAddress =
        document.getElementById("invoiceAddress");


    /* ITEMS */

    const invoiceItems =
        document.getElementById("invoiceItems");


    /* BILL */

    const invoiceSubtotal =
        document.getElementById("invoiceSubtotal");

    const invoiceDiscount =
        document.getElementById("invoiceDiscount");

    const invoiceDiscountRow =
        document.getElementById("invoiceDiscountRow");

    const invoiceDelivery =
        document.getElementById("invoiceDelivery");

    const invoiceGST =
        document.getElementById("invoiceGST");

    const invoiceGrandTotal =
        document.getElementById("invoiceGrandTotal");


    /* PAYMENT */

    const paymentMethod =
        document.getElementById("invoicePaymentMethod");

    const paymentStatus =
        document.getElementById("invoicePaymentStatus");

    const orderStatus =
        document.getElementById("invoiceOrderStatus");


    /* OTHER */

    const instruction =
        document.getElementById("invoiceInstruction");

    const estimatedDelivery =
        document.getElementById("estimatedDelivery");

    const cartCount =
        document.getElementById("cartCount");


    /* BUTTONS */

    const copyOrderId =
        document.getElementById("copyOrderId");

    const printInvoice =
        document.getElementById("printInvoice");

    const downloadInvoice =
        document.getElementById("downloadInvoice");

    const invoiceToast =
        document.getElementById("invoiceToast");


    /* =====================================================
       HELPER - MONEY
    ===================================================== */

    function money(value) {

        return `₹${Number(value || 0).toFixed(2)}`;

    }


    /* =====================================================
       HELPER - SAFE TEXT
    ===================================================== */

    function safeText(value, fallback = "-") {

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
       NO ORDER FOUND
    ===================================================== */

    if (!order) {

        console.warn(
            "No Janata order found."
        );


        if (invoiceItems) {

            invoiceItems.innerHTML = `

                <tr>

                    <td colspan="4"
                        style="
                            text-align:center;
                            padding:40px 15px;
                        ">

                        No order information found.

                    </td>

                </tr>

            `;

        }


        if (heroOrderId) {

            heroOrderId.textContent =
                "NO ORDER";

        }


        printInvoice?.setAttribute(
            "disabled",
            "disabled"
        );


        downloadInvoice?.setAttribute(
            "disabled",
            "disabled"
        );


        return;

    }


    /* =====================================================
       ORDER ID
    ===================================================== */

    const orderID =
        safeText(
            order.orderId,
            "JNT000000"
        );


    if (heroOrderId) {

        heroOrderId.textContent =
            `#${orderID}`;

    }


    if (invoiceOrderId) {

        invoiceOrderId.textContent =
            orderID;

    }


    /*
       Invoice number can be based on
       the order number.
    */

    if (invoiceNumber) {

        invoiceNumber.textContent =
            `INV-${orderID}`;

    }


    /* =====================================================
       DATE & TIME
    ===================================================== */

    const rawOrderDate =
        order.orderDate
            ? new Date(order.orderDate)
            : new Date();


    const formattedDate =
        rawOrderDate.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );


    const formattedTime =
        rawOrderDate.toLocaleTimeString(
            "en-IN",
            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            }
        );


    if (invoiceDate) {

        invoiceDate.textContent =
            formattedDate;

    }


    if (invoiceTime) {

        invoiceTime.textContent =
            formattedTime;

    }


    /* =====================================================
       CUSTOMER INFORMATION
    ===================================================== */

    const customer =
        order.customer || {};


    if (customerName) {

        customerName.textContent =
            safeText(customer.name);

    }


    if (customerPhone) {

        customerPhone.textContent =
            safeText(customer.phone);

    }


    if (customerEmail) {

        customerEmail.textContent =
            safeText(
                customer.email,
                "Not provided"
            );

    }


    /* =====================================================
       DELIVERY INFORMATION
    ===================================================== */

    const delivery =
        order.delivery || {};


    const type =
        delivery.type || "delivery";


    if (deliveryType) {

        deliveryType.textContent =
            type === "pickup"
                ? "Restaurant Pickup"
                : "Home Delivery";

    }


    /*
       BUILD FULL ADDRESS
    */

    function buildAddress() {

        if (type === "pickup") {

            return "Pickup from Janata Restaurant";

        }


        const parts = [];


        if (delivery.address) {

            parts.push(
                delivery.address
            );

        }


        if (delivery.landmark) {

            parts.push(
                `Near ${delivery.landmark}`
            );

        }


        if (delivery.city) {

            parts.push(
                delivery.city
            );

        }


        if (delivery.state) {

            parts.push(
                delivery.state
            );

        }


        if (delivery.pincode) {

            parts.push(
                delivery.pincode
            );

        }


        return parts.length
            ? parts.join(", ")
            : "Address not available";

    }


    if (invoiceAddress) {

        invoiceAddress.textContent =
            buildAddress();

    }


    /* =====================================================
       DELIVERY INSTRUCTION
    ===================================================== */

    if (instruction) {

        instruction.textContent =
            safeText(
                delivery.instruction,
                "No special instructions."
            );

    }


    /* =====================================================
       ESTIMATED TIME
    ===================================================== */

    if (estimatedDelivery) {

        estimatedDelivery.textContent =
            type === "pickup"
                ? "20 - 30 Minutes"
                : "30 - 45 Minutes";

    }


    /* =====================================================
       ITEMS
    ===================================================== */

    const items =
        Array.isArray(order.items)
            ? order.items
            : [];


    function renderItems() {

        if (!invoiceItems) {

            return;

        }


        invoiceItems.innerHTML = "";


        if (items.length === 0) {

            invoiceItems.innerHTML = `

                <tr>

                    <td colspan="4"
                        style="
                            text-align:center;
                            padding:30px;
                        ">

                        No ordered items found.

                    </td>

                </tr>

            `;

            return;

        }


        items.forEach(
            function (item) {

                const price =
                    Number(
                        item.price || 0
                    );


                const quantity =
                    Number(
                        item.quantity || 1
                    );


                const total =
                    price * quantity;


                const row =
                    document.createElement(
                        "tr"
                    );


                /*
                   textContent is used for item name
                   to avoid injecting HTML.
                */

                const nameCell =
                    document.createElement(
                        "td"
                    );

                nameCell.textContent =
                    safeText(
                        item.name,
                        "Food Item"
                    );


                const priceCell =
                    document.createElement(
                        "td"
                    );

                priceCell.textContent =
                    money(price);


                const quantityCell =
                    document.createElement(
                        "td"
                    );

                quantityCell.textContent =
                    quantity;


                const totalCell =
                    document.createElement(
                        "td"
                    );

                totalCell.textContent =
                    money(total);


                row.appendChild(
                    nameCell
                );

                row.appendChild(
                    priceCell
                );

                row.appendChild(
                    quantityCell
                );

                row.appendChild(
                    totalCell
                );


                invoiceItems.appendChild(
                    row
                );

            }
        );

    }


    /* =====================================================
       BILL
    ===================================================== */

    const bill =
        order.bill || {};


    const subtotal =
        Number(
            bill.subtotal || 0
        );


    const discount =
        Number(
            bill.discount || 0
        );


    const deliveryCharge =
        Number(
            bill.delivery || 0
        );


    const gst =
        Number(
            bill.gst || 0
        );


    const grandTotal =
        Number(
            bill.grandTotal || 0
        );


    if (invoiceSubtotal) {

        invoiceSubtotal.textContent =
            money(subtotal);

    }


    /* DISCOUNT */

    if (
        discount > 0 &&
        invoiceDiscountRow
    ) {

        invoiceDiscountRow.classList.add(
            "show"
        );


        if (invoiceDiscount) {

            invoiceDiscount.textContent =
                `-${money(discount)}`;

        }

    } else {

        invoiceDiscountRow?.classList.remove(
            "show"
        );

    }


    /* DELIVERY */

    if (invoiceDelivery) {

        if (
            deliveryCharge === 0
        ) {

            invoiceDelivery.textContent =
                "FREE";

        } else {

            invoiceDelivery.textContent =
                money(deliveryCharge);

        }

    }


    /* GST */

    if (invoiceGST) {

        invoiceGST.textContent =
            money(gst);

    }


    /* GRAND TOTAL */

    if (invoiceGrandTotal) {

        invoiceGrandTotal.textContent =
            money(grandTotal);

    }


    /* =====================================================
       PAYMENT
    ===================================================== */

    const payment =
        order.payment || {};


    if (paymentMethod) {

        paymentMethod.textContent =
            safeText(
                payment.method,
                "Cash on Delivery"
            );

    }


    if (paymentStatus) {

        const status =
            safeText(
                payment.status,
                "Pending"
            );


        paymentStatus.textContent =
            status;


        /*
           Status styling
        */

        if (
            status.toLowerCase() ===
            "paid"
        ) {

            paymentStatus.style.color =
                "#44c276";

        } else {

            paymentStatus.style.color =
                "#e5ae3c";

        }

    }


    /* =====================================================
       ORDER STATUS
    ===================================================== */

    if (orderStatus) {

        orderStatus.textContent =
            safeText(
                order.status,
                "Order Placed"
            );

    }


    /* =====================================================
       COPY ORDER ID
    ===================================================== */

    copyOrderId?.addEventListener(
        "click",
        async function () {

            try {

                await navigator.clipboard.writeText(
                    orderID
                );


                showToast();

            } catch (error) {

                /*
                   Fallback for localhost/browser
                   clipboard restrictions.
                */

                fallbackCopy(orderID);

            }

        }
    );


    /* =====================================================
       FALLBACK COPY
    ===================================================== */

    function fallbackCopy(text) {

        const textarea =
            document.createElement(
                "textarea"
            );


        textarea.value =
            text;


        textarea.style.position =
            "fixed";

        textarea.style.opacity =
            "0";


        document.body.appendChild(
            textarea
        );


        textarea.select();


        try {

            document.execCommand(
                "copy"
            );


            showToast();

        } catch (error) {

            console.error(
                "Unable to copy Order ID.",
                error
            );

        }


        textarea.remove();

    }


    /* =====================================================
       COPY TOAST
    ===================================================== */

    let toastTimer;


    function showToast() {

        if (!invoiceToast) {

            return;

        }


        invoiceToast.classList.add(
            "show"
        );


        clearTimeout(
            toastTimer
        );


        toastTimer =
            setTimeout(
                function () {

                    invoiceToast.classList.remove(
                        "show"
                    );

                },
                2500
            );

    }


    /* =====================================================
       PRINT INVOICE
    ===================================================== */

    printInvoice?.addEventListener(
        "click",
        function () {

            window.print();

        }
    );


    /* =====================================================
       SAVE AS PDF
    ===================================================== */

    downloadInvoice?.addEventListener(
        "click",
        function () {

            /*
               Browser print dialog will open.

               User can select:
               Destination -> Save as PDF

               This avoids needing an external
               PDF library.
            */

            window.print();

        }
    );


    /* =====================================================
       CART COUNT
    ===================================================== */

    function updateCartCount() {

        const currentCart =
            JSON.parse(
                localStorage.getItem(
                    "janataCart"
                )
            ) || [];


        const total =
            currentCart.reduce(
                function (
                    sum,
                    item
                ) {

                    return (
                        sum +
                        Number(
                            item.quantity || 1
                        )
                    );

                },
                0
            );


        if (cartCount) {

            cartCount.textContent =
                total;

        }

    }


    /* =====================================================
       MOBILE MENU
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

    }


    menuToggle?.addEventListener(
        "click",
        function () {

            navLinks?.classList.toggle(
                "active"
            );


            mobileOverlay?.classList.toggle(
                "active"
            );


            document.body.classList.toggle(
                "menu-open"
            );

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

    renderItems();

    updateCartCount();


    console.log(
        "Janata Restaurant Invoice Loaded",
        order
    );

});