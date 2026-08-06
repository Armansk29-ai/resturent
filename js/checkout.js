/* =========================================================
   JANATA RESTAURANT - CHECKOUT SYSTEM
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       DATA
    ===================================================== */

    let cart = JSON.parse(
        localStorage.getItem("janataCart")
    ) || [];

    let orderSummary = JSON.parse(
        localStorage.getItem("janataOrderSummary")
    ) || null;


    /* =====================================================
       ELEMENTS
    ===================================================== */

    const checkoutForm =
        document.getElementById("checkoutForm");

    const checkoutItems =
        document.getElementById("checkoutItems");

    const cartCount =
        document.getElementById("cartCount");

    const checkoutSubtotal =
        document.getElementById("checkoutSubtotal");

    const checkoutDiscount =
        document.getElementById("checkoutDiscount");

    const checkoutDiscountRow =
        document.getElementById("checkoutDiscountRow");

    const checkoutDelivery =
        document.getElementById("checkoutDelivery");

    const checkoutGST =
        document.getElementById("checkoutGST");

    const checkoutGrandTotal =
        document.getElementById("checkoutGrandTotal");

    const placeOrderPrice =
        document.getElementById("placeOrderPrice");

    const placeOrderButton =
        document.getElementById("placeOrderButton");

    const deliveryStatus =
        document.getElementById("deliveryStatus");

    const showMoreItems =
        document.getElementById("showMoreItems");

    const orderProcessing =
        document.getElementById("orderProcessing");

    const deliveryInstruction =
        document.getElementById("deliveryInstruction");

    const instructionCount =
        document.getElementById("instructionCount");

    const currentYear =
        document.getElementById("currentYear");


    /* =====================================================
       INPUTS
    ===================================================== */

    const customerName =
        document.getElementById("customerName");

    const customerPhone =
        document.getElementById("customerPhone");

    const customerEmail =
        document.getElementById("customerEmail");

    const address =
        document.getElementById("address");

    const landmark =
        document.getElementById("landmark");

    const city =
        document.getElementById("city");

    const pincode =
        document.getElementById("pincode");

    const state =
        document.getElementById("state");


    /* =====================================================
       EMPTY CART PROTECTION
    ===================================================== */

    if (cart.length === 0) {

        alert("Your cart is empty.");

        window.location.href = "menu.html";

        return;
    }


    /* =====================================================
       HELPERS
    ===================================================== */

    function money(value) {

        return `₹${Number(value || 0).toFixed(2)}`;

    }


    function getCategoryIcon(category = "") {

        const value =
            category.toLowerCase();

        const icons = {

            biryani: "🍚",
            chicken: "🍗",
            mutton: "🥩",
            fish: "🐟",
            veg: "🥬",
            vegetarian: "🥬",
            tandoori: "🔥",
            chinese: "🥡",
            pizza: "🍕",
            roll: "🌯",
            soup: "🍲",
            bread: "🫓",
            rice: "🍚",
            egg: "🥚",
            momo: "🥟",
            pasta: "🍝",
            burger: "🍔"

        };

        return icons[value] || "🍽️";

    }


    /* =====================================================
       CART COUNT
    ===================================================== */

    function updateCartCount() {

        const count =
            cart.reduce(
                (total, item) =>
                    total + Number(item.quantity || 1),
                0
            );

        if (cartCount) {

            cartCount.textContent = count;

        }

    }


    /* =====================================================
       ORDER SUMMARY FALLBACK
    ===================================================== */

    function createSummaryIfMissing() {

        const subtotal =
            cart.reduce(
                (total, item) =>
                    total +
                    (
                        Number(item.price) *
                        Number(item.quantity || 1)
                    ),
                0
            );


        if (!orderSummary) {

            const delivery =
                subtotal >= 500 ? 0 : 40;

            const gst =
                subtotal * 0.05;

            orderSummary = {

                subtotal:
                    Number(subtotal.toFixed(2)),

                discount: 0,

                delivery:
                    Number(delivery.toFixed(2)),

                gst:
                    Number(gst.toFixed(2)),

                grandTotal:
                    Number(
                        (
                            subtotal +
                            delivery +
                            gst
                        ).toFixed(2)
                    ),

                coupon: null

            };

        }

    }


    createSummaryIfMissing();


    /* =====================================================
       RENDER ITEMS
    ===================================================== */

    function renderCheckoutItems() {

        checkoutItems.innerHTML = "";


        cart.forEach((item) => {

            const quantity =
                Number(item.quantity || 1);

            const price =
                Number(item.price || 0);

            const total =
                price * quantity;


            const element =
                document.createElement("div");


            element.className =
                "checkout-item";


            element.innerHTML = `

                <div class="checkout-item-icon">

                    ${getCategoryIcon(item.category)}

                    <span class="checkout-item-qty">
                        ${quantity}
                    </span>

                </div>


                <div class="checkout-item-info">

                    <strong>
                        ${item.name}
                    </strong>

                    <span>
                        ${money(price)} × ${quantity}
                    </span>

                </div>


                <div class="checkout-item-price">

                    ${money(total)}

                </div>

            `;


            checkoutItems.appendChild(element);

        });


        if (cart.length > 4) {

            showMoreItems.classList.add("show");

        } else {

            showMoreItems.classList.remove("show");

        }

    }


    /* =====================================================
       SHOW ALL ITEMS
    ===================================================== */

    showMoreItems?.addEventListener(
        "click",
        () => {

            const expanded =
                checkoutItems.classList.toggle(
                    "expanded"
                );


            showMoreItems.classList.toggle(
                "active",
                expanded
            );


            showMoreItems.childNodes[0].nodeValue =
                expanded
                    ? "Show less "
                    : "View all items ";

        }
    );


    /* =====================================================
       DELIVERY TYPE
    ===================================================== */

    let selectedDeliveryType =
        document.querySelector(
            'input[name="deliveryType"]:checked'
        )?.value || "delivery";


    const deliveryOptions =
        document.querySelectorAll(
            ".delivery-option"
        );


    deliveryOptions.forEach((option) => {

        const radio =
            option.querySelector(
                'input[name="deliveryType"]'
            );


        radio.addEventListener(
            "change",
            () => {

                selectedDeliveryType =
                    radio.value;


                deliveryOptions.forEach(
                    item =>
                        item.classList.remove(
                            "active"
                        )
                );


                option.classList.add(
                    "active"
                );


                updateBill();

            }
        );

    });


    /* =====================================================
       PAYMENT METHOD
    ===================================================== */

    let selectedPaymentMethod =
        document.querySelector(
            'input[name="paymentMethod"]:checked'
        )?.value || "Cash on Delivery";


    const paymentOptions =
        document.querySelectorAll(
            ".payment-option"
        );


    paymentOptions.forEach((option) => {

        const radio =
            option.querySelector(
                'input[name="paymentMethod"]'
            );


        radio.addEventListener(
            "change",
            () => {

                selectedPaymentMethod =
                    radio.value;


                paymentOptions.forEach(
                    item =>
                        item.classList.remove(
                            "active"
                        )
                );


                option.classList.add(
                    "active"
                );

            }
        );

    });


    /* =====================================================
       UPDATE BILL
    ===================================================== */

    function updateBill() {

        const subtotal =
            Number(orderSummary.subtotal || 0);

        const discount =
            Number(orderSummary.discount || 0);

        const gst =
            Number(orderSummary.gst || 0);


        let delivery =
            Number(orderSummary.delivery || 0);


        /*
            Pickup = no delivery fee
        */

        if (
            selectedDeliveryType ===
            "pickup"
        ) {

            delivery = 0;

        }


        const grandTotal =
            subtotal -
            discount +
            gst +
            delivery;


        checkoutSubtotal.textContent =
            money(subtotal);


        checkoutGST.textContent =
            money(gst);


        /* DISCOUNT */

        if (discount > 0) {

            checkoutDiscountRow.classList.add(
                "show"
            );

            checkoutDiscount.textContent =
                `-${money(discount)}`;

        } else {

            checkoutDiscountRow.classList.remove(
                "show"
            );

        }


        /* DELIVERY */

        if (
            selectedDeliveryType ===
            "pickup"
        ) {

            checkoutDelivery.textContent =
                "FREE";

            deliveryStatus.textContent =
                "Restaurant Pickup";

        } else if (delivery === 0) {

            checkoutDelivery.textContent =
                "FREE";

            deliveryStatus.textContent =
                "Free Delivery";

        } else {

            checkoutDelivery.textContent =
                money(delivery);

            deliveryStatus.textContent =
                money(delivery);

        }


        checkoutGrandTotal.textContent =
            money(grandTotal);


        placeOrderPrice.textContent =
            money(grandTotal);


        return {

            subtotal:
                Number(subtotal.toFixed(2)),

            discount:
                Number(discount.toFixed(2)),

            delivery:
                Number(delivery.toFixed(2)),

            gst:
                Number(gst.toFixed(2)),

            grandTotal:
                Number(grandTotal.toFixed(2)),

            coupon:
                orderSummary.coupon || null

        };

    }


    /* =====================================================
       CHARACTER COUNTER
    ===================================================== */

    deliveryInstruction?.addEventListener(
        "input",
        () => {

            instructionCount.textContent =
                deliveryInstruction.value.length;

        }
    );


    /* =====================================================
       ONLY NUMBERS
    ===================================================== */

    customerPhone?.addEventListener(
        "input",
        () => {

            customerPhone.value =
                customerPhone.value
                    .replace(/\D/g, "")
                    .slice(0, 10);

        }
    );


    pincode?.addEventListener(
        "input",
        () => {

            pincode.value =
                pincode.value
                    .replace(/\D/g, "")
                    .slice(0, 6);

        }
    );


    /* =====================================================
       VALIDATION HELPERS
    ===================================================== */

    function setError(
        input,
        errorElementId,
        message
    ) {

        const group =
            input.closest(".form-group");


        const errorElement =
            document.getElementById(
                errorElementId
            );


        group?.classList.add("error");


        if (errorElement) {

            errorElement.textContent =
                message;

            errorElement.classList.add(
                "show"
            );

        }

    }


    function clearError(
        input,
        errorElementId
    ) {

        const group =
            input.closest(".form-group");


        const errorElement =
            document.getElementById(
                errorElementId
            );


        group?.classList.remove("error");


        if (errorElement) {

            errorElement.textContent = "";

            errorElement.classList.remove(
                "show"
            );

        }

    }


    /* =====================================================
       CLEAR ERROR WHILE TYPING
    ===================================================== */

    const validationInputs = [

        [
            customerName,
            "nameError"
        ],

        [
            customerPhone,
            "phoneError"
        ],

        [
            customerEmail,
            "emailError"
        ],

        [
            address,
            "addressError"
        ],

        [
            city,
            "cityError"
        ],

        [
            pincode,
            "pincodeError"
        ],

        [
            state,
            "stateError"
        ]

    ];


    validationInputs.forEach(
        ([input, errorId]) => {

            input?.addEventListener(
                "input",
                () =>
                    clearError(
                        input,
                        errorId
                    )
            );


            input?.addEventListener(
                "change",
                () =>
                    clearError(
                        input,
                        errorId
                    )
            );

        }
    );


    /* =====================================================
       FORM VALIDATION
    ===================================================== */

    function validateForm() {

        let valid = true;

        let firstInvalid = null;


        /* NAME */

        if (
            customerName.value
                .trim()
                .length < 2
        ) {

            setError(
                customerName,
                "nameError",
                "Please enter your full name."
            );

            firstInvalid ||= customerName;

            valid = false;

        } else {

            clearError(
                customerName,
                "nameError"
            );

        }


        /* PHONE */

        const phoneRegex =
            /^[6-9]\d{9}$/;


        if (
            !phoneRegex.test(
                customerPhone.value.trim()
            )
        ) {

            setError(
                customerPhone,
                "phoneError",
                "Enter a valid 10 digit Indian mobile number."
            );

            firstInvalid ||= customerPhone;

            valid = false;

        } else {

            clearError(
                customerPhone,
                "phoneError"
            );

        }


        /* EMAIL */

        const email =
            customerEmail.value.trim();


        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            email &&
            !emailRegex.test(email)
        ) {

            setError(
                customerEmail,
                "emailError",
                "Please enter a valid email address."
            );

            firstInvalid ||= customerEmail;

            valid = false;

        } else {

            clearError(
                customerEmail,
                "emailError"
            );

        }


        /*
           Address is required only for
           Home Delivery.
        */

        if (
            selectedDeliveryType ===
            "delivery"
        ) {

            /* ADDRESS */

            if (
                address.value
                    .trim()
                    .length < 5
            ) {

                setError(
                    address,
                    "addressError",
                    "Please enter your delivery address."
                );

                firstInvalid ||= address;

                valid = false;

            } else {

                clearError(
                    address,
                    "addressError"
                );

            }


            /* CITY */

            if (
                city.value
                    .trim()
                    .length < 2
            ) {

                setError(
                    city,
                    "cityError",
                    "Please enter your city."
                );

                firstInvalid ||= city;

                valid = false;

            } else {

                clearError(
                    city,
                    "cityError"
                );

            }


            /* PINCODE */

            if (
                !/^[1-9][0-9]{5}$/.test(
                    pincode.value.trim()
                )
            ) {

                setError(
                    pincode,
                    "pincodeError",
                    "Enter a valid 6 digit pincode."
                );

                firstInvalid ||= pincode;

                valid = false;

            } else {

                clearError(
                    pincode,
                    "pincodeError"
                );

            }


            /* STATE */

            if (!state.value) {

                setError(
                    state,
                    "stateError",
                    "Please select your state."
                );

                firstInvalid ||= state;

                valid = false;

            } else {

                clearError(
                    state,
                    "stateError"
                );

            }

        }


        if (firstInvalid) {

            firstInvalid.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });


            setTimeout(
                () =>
                    firstInvalid.focus(),
                400
            );

        }


        return valid;

    }


    /* =====================================================
       GENERATE ORDER ID
    ===================================================== */

    function generateOrderId() {

        const date =
            new Date();


        const year =
            String(
                date.getFullYear()
            ).slice(-2);


        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");


        const day =
            String(
                date.getDate()
            ).padStart(2, "0");


        const random =
            Math.floor(
                1000 +
                Math.random() * 9000
            );


        return `JAN${year}${month}${day}${random}`;

    }


    /* =====================================================
       ORDER NUMBER
    ===================================================== */

    function getNextOrderNumber() {

        let number =
            Number(
                localStorage.getItem(
                    "janataOrderNumber"
                )
            ) || 1000;


        number++;


        localStorage.setItem(
            "janataOrderNumber",
            number
        );


        return number;

    }


    /* =====================================================
       FORM SUBMIT
    ===================================================== */

    checkoutForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            if (!validateForm()) {

                return;

            }


            /*
               For now online payment is
               only UI.

               We should NOT pretend that
               Card / UPI payment succeeded.
            */

            if (
                selectedPaymentMethod !==
                "Cash on Delivery"
            ) {

                alert(
                    `${selectedPaymentMethod} payment gateway is not connected yet. Please choose Cash on Delivery for now.`
                );

                return;

            }


            const finalBill =
                updateBill();


            const orderId =
                generateOrderId();


            const orderNumber =
                getNextOrderNumber();


            const now =
                new Date();


            /* =============================================
               CREATE ORDER
            ============================================== */

            const order = {

                orderId,

                orderNumber,

                createdAt:
                    now.toISOString(),

                date:
                    now.toLocaleDateString(
                        "en-IN",
                        {
                            day: "2-digit",
                            month: "short",
                            year: "numeric"
                        }
                    ),

                time:
                    now.toLocaleTimeString(
                        "en-IN",
                        {
                            hour: "2-digit",
                            minute: "2-digit"
                        }
                    ),


                customer: {

                    name:
                        customerName.value.trim(),

                    phone:
                        customerPhone.value.trim(),

                    email:
                        customerEmail.value.trim()

                },


                address: {

                    house:
                        address.value.trim(),

                    landmark:
                        landmark.value.trim(),

                    city:
                        city.value.trim(),

                    pincode:
                        pincode.value.trim(),

                    state:
                        state.value

                },


                deliveryType:
                    selectedDeliveryType,


                instruction:
                    deliveryInstruction.value.trim(),


                payment: {

                    method:
                        selectedPaymentMethod,

                    status:
                        "Pending"

                },


                items:
                    cart.map(item => ({

                        id:
                            item.id,

                        name:
                            item.name,

                        category:
                            item.category || "",

                        type:
                            item.type || "",

                        price:
                            Number(item.price),

                        quantity:
                            Number(
                                item.quantity || 1
                            ),

                        total:
                            Number(
                                (
                                    Number(item.price) *
                                    Number(
                                        item.quantity || 1
                                    )
                                ).toFixed(2)
                            )

                    })),


                bill:
                    finalBill,


                status:
                    "Order Placed"

            };


            /* =============================================
               SAVE CURRENT ORDER
            ============================================== */

            localStorage.setItem(
                "janataLastOrder",
                JSON.stringify(order)
            );
            localStorage.setItem(
            "janataCurrentOrder",
             JSON.stringify(order)
         );

            /* =============================================
               SAVE ORDER HISTORY
            ============================================== */

            const orderHistory =
                JSON.parse(
                    localStorage.getItem(
                        "janataOrders"
                    )
                ) || [];


            orderHistory.unshift(
                order
            );


            localStorage.setItem(
                "janataOrders",
                JSON.stringify(
                    orderHistory
                )
            );


            /* =============================================
               PROCESSING SCREEN
            ============================================== */

            placeOrderButton.disabled =
                true;


            orderProcessing.classList.add(
                "show"
            );


            document.body.style.overflow =
                "hidden";


            /* =============================================
               CLEAR CART
            ============================================== */

            localStorage.removeItem(
                "janataCart"
            );


            localStorage.removeItem(
                "janataOrderSummary"
            );


            /* =============================================
               GO TO INVOICE
            ============================================== */

            setTimeout(
                () => {

                    window.location.href =
                        "invoice.html";

                },
                1800
            );

        }
    );


    /* =====================================================
       MOBILE NAVIGATION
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


    function closeMenu() {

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

            const open =
                navLinks.classList.toggle(
                    "active"
                );


            mobileOverlay?.classList.toggle(
                "active",
                open
            );


            document.body.classList.toggle(
                "menu-open",
                open
            );


            menuToggle.innerHTML =
                open
                    ? '<i class="fa-solid fa-xmark"></i>'
                    : '<i class="fa-solid fa-bars"></i>';

        }
    );


    mobileOverlay?.addEventListener(
        "click",
        closeMenu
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

    updateCartCount();

    renderCheckoutItems();

    updateBill();

});