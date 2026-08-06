/* =========================================================
   JANATA RESTAURANT
   CART SYSTEM
========================================================= */


/* =========================================================
   1. GET CART FROM LOCAL STORAGE
========================================================= */

let cart = JSON.parse(localStorage.getItem("janataCart")) || [];


/* =========================================================
   2. SETTINGS
========================================================= */

// Delivery fee
const DELIVERY_FEE = 40;

// Free delivery above this amount
const FREE_DELIVERY_AMOUNT = 500;

// GST percentage
const GST_PERCENT = 5;

// Coupon
let appliedCoupon = null;


/* =========================================================
   3. DOM ELEMENTS
========================================================= */

const cartItems = document.getElementById("cartItems");

const emptyCart = document.getElementById("emptyCart");

const cartCount = document.getElementById("cartCount");

const cartHeadingCount =
    document.getElementById("cartHeadingCount");

const clearCartBtn =
    document.getElementById("clearCart");

const subtotalElement =
    document.getElementById("subtotal");

const deliveryFeeElement =
    document.getElementById("deliveryFee");

const gstElement =
    document.getElementById("gst");

const grandTotalElement =
    document.getElementById("grandTotal");

const discountElement =
    document.getElementById("discount");

const discountRow =
    document.getElementById("discountRow");

const checkoutButton =
    document.getElementById("checkoutButton");

const couponInput =
    document.getElementById("couponInput");

const applyCouponButton =
    document.getElementById("applyCoupon");

const couponMessage =
    document.getElementById("couponMessage");


/* CLEAR CART MODAL */

const clearModal =
    document.getElementById("clearModal");

const clearModalOverlay =
    document.getElementById("clearModalOverlay");

const cancelClear =
    document.getElementById("cancelClear");

const confirmClear =
    document.getElementById("confirmClear");


/* TOAST */

const toast =
    document.getElementById("toast");

const toastTitle =
    document.getElementById("toastTitle");

const toastMessage =
    document.getElementById("toastMessage");


/* YEAR */

const currentYear =
    document.getElementById("currentYear");


/* =========================================================
   4. CATEGORY ICONS
========================================================= */

function getCategoryIcon(category) {

    const icons = {

        biryani: "🍚",
        chicken: "🍗",
        mutton: "🥩",
        fish: "🐟",
        veg: "🥬",
        tandoori: "🔥",
        chinese: "🥡",
        pizza: "🍕",
        roll: "🌯",
        soup: "🍲",
        bread: "🫓",
        rice: "🍚",
        egg: "🥚"

    };

    return icons[category] || "🍽️";
}


/* =========================================================
   5. CATEGORY NAME
========================================================= */

function getCategoryName(category) {

    const names = {

        biryani: "Biryani",
        chicken: "Chicken",
        mutton: "Mutton",
        fish: "Fish",
        veg: "Vegetarian",
        tandoori: "Tandoori",
        chinese: "Chinese",
        pizza: "Pizza",
        roll: "Roll",
        soup: "Soup",
        bread: "Indian Bread",
        rice: "Rice",
        egg: "Egg"

    };

    return names[category] || "Food";
}


/* =========================================================
   6. SAVE CART
========================================================= */

function saveCart() {

    localStorage.setItem(
        "janataCart",
        JSON.stringify(cart)
    );

}


/* =========================================================
   7. RENDER CART
========================================================= */

function renderCart() {

    cartItems.innerHTML = "";


    /* =========================
       EMPTY CART
    ========================== */

    if (cart.length === 0) {

        cartItems.style.display = "none";

        emptyCart.classList.add("show");

        clearCartBtn.style.display = "none";

        checkoutButton.classList.add("disabled");

        updateBill();

        updateCartCount();

        return;
    }


    /* =========================
       CART HAS ITEMS
    ========================== */

    cartItems.style.display = "flex";

    emptyCart.classList.remove("show");

    clearCartBtn.style.display = "flex";

    checkoutButton.classList.remove("disabled");


    cart.forEach((item, index) => {

        const itemTotal =
            Number(item.price) * Number(item.quantity);


        const card =
            document.createElement("div");


        card.className = "cart-item";

        card.dataset.id = item.id;

        card.style.animationDelay =
            `${Math.min(index * 0.05, 0.3)}s`;


        card.innerHTML = `

            <!-- IMAGE -->

            <div class="cart-item-image">

                ${getCategoryIcon(item.category)}

                <span class="cart-food-type ${item.type || "nonveg"}">
                </span>

            </div>


            <!-- DETAILS -->

            <div class="cart-item-info">

                <span class="cart-item-category">

                    ${getCategoryName(item.category)}

                </span>


                <h3>

                    ${item.name}

                </h3>


                <div class="cart-item-unit-price">

                    Price:

                    <strong>
                        ₹${Number(item.price).toFixed(2)}
                    </strong>

                </div>


                <!-- QUANTITY -->

                <div class="quantity-control">


                    <button
                        class="quantity-btn decrease-btn"
                        data-id="${item.id}"
                        aria-label="Decrease quantity"
                    >

                        <i class="fa-solid fa-minus"></i>

                    </button>


                    <span class="quantity-number">

                        ${item.quantity}

                    </span>


                    <button
                        class="quantity-btn increase-btn"
                        data-id="${item.id}"
                        aria-label="Increase quantity"
                    >

                        <i class="fa-solid fa-plus"></i>

                    </button>


                </div>

            </div>


            <!-- PRICE / REMOVE -->

            <div class="cart-item-right">


                <div class="cart-item-total">

                    <span>₹</span>

                    ${itemTotal.toFixed(2)}

                </div>


                <button
                    class="remove-item-btn"
                    data-id="${item.id}"
                    aria-label="Remove ${item.name}"
                >

                    <i class="fa-regular fa-trash-can"></i>

                </button>


            </div>

        `;


        cartItems.appendChild(card);

    });


    updateCartCount();

    updateBill();

}


/* =========================================================
   8. CART EVENT DELEGATION
========================================================= */

cartItems.addEventListener("click", function (event) {

    /* PLUS */

    const increaseButton =
        event.target.closest(".increase-btn");


    if (increaseButton) {

        const id =
            Number(increaseButton.dataset.id);

        increaseQuantity(id);

        return;

    }


    /* MINUS */

    const decreaseButton =
        event.target.closest(".decrease-btn");


    if (decreaseButton) {

        const id =
            Number(decreaseButton.dataset.id);

        decreaseQuantity(id);

        return;

    }


    /* REMOVE */

    const removeButton =
        event.target.closest(".remove-item-btn");


    if (removeButton) {

        const id =
            Number(removeButton.dataset.id);

        removeItem(id);

    }

});


/* =========================================================
   9. INCREASE QUANTITY
========================================================= */

function increaseQuantity(id) {

    const product =
        cart.find(item =>
            Number(item.id) === Number(id)
        );


    if (!product) {
        return;
    }


    product.quantity =
        Number(product.quantity) + 1;


    saveCart();

    renderCart();

}


/* =========================================================
   10. DECREASE QUANTITY
========================================================= */

function decreaseQuantity(id) {

    const product =
        cart.find(item =>
            Number(item.id) === Number(id)
        );


    if (!product) {
        return;
    }


    if (Number(product.quantity) > 1) {

        product.quantity =
            Number(product.quantity) - 1;

    } else {

        removeItem(id);

        return;

    }


    saveCart();

    renderCart();

}


/* =========================================================
   11. REMOVE ITEM
========================================================= */

function removeItem(id) {

    const product =
        cart.find(item =>
            Number(item.id) === Number(id)
        );


    if (!product) {
        return;
    }


    const productName =
        product.name;


    cart =
        cart.filter(item =>
            Number(item.id) !== Number(id)
        );


    /*
        If cart becomes empty,
        remove coupon as well
    */

    if (cart.length === 0) {

        appliedCoupon = null;

        resetCouponUI();

    }


    saveCart();

    renderCart();


    showToast(
        "Item Removed",
        `${productName} removed from your cart.`
    );

}


/* =========================================================
   12. UPDATE CART COUNT
========================================================= */

function updateCartCount() {

    const totalQuantity =
        cart.reduce(

            (total, item) =>
                total + Number(item.quantity),

            0

        );


    if (cartCount) {

        cartCount.textContent =
            totalQuantity;

    }


    if (cartHeadingCount) {

        cartHeadingCount.textContent =
            `(${totalQuantity})`;

    }

}


/* =========================================================
   13. CALCULATE SUBTOTAL
========================================================= */

function calculateSubtotal() {

    return cart.reduce(

        (total, item) => {

            return total +
                (
                    Number(item.price) *
                    Number(item.quantity)
                );

        },

        0

    );

}


/* =========================================================
   14. CALCULATE DISCOUNT
========================================================= */

function calculateDiscount(subtotal) {

    if (!appliedCoupon) {

        return 0;

    }


    /* JANATA10 = 10% OFF */

    if (appliedCoupon === "JANATA10") {

        return subtotal * 0.10;

    }


    /* WELCOME20 = 20% OFF, MAX ₹100 */

    if (appliedCoupon === "WELCOME20") {

        const discount =
            subtotal * 0.20;


        return Math.min(
            discount,
            100
        );

    }


    /* FOOD50 = Flat ₹50 off above ₹500 */

    if (
        appliedCoupon === "FOOD50" &&
        subtotal >= 500
    ) {

        return 50;

    }


    return 0;

}


/* =========================================================
   15. UPDATE BILL
========================================================= */

function updateBill() {

    const subtotal =
        calculateSubtotal();


    /* DISCOUNT */

    const discount =
        calculateDiscount(subtotal);


    const afterDiscount =
        Math.max(
            subtotal - discount,
            0
        );


    /* DELIVERY */

    let delivery = 0;


    if (subtotal > 0) {

        if (
            afterDiscount >=
            FREE_DELIVERY_AMOUNT
        ) {

            delivery = 0;

        } else {

            delivery =
                DELIVERY_FEE;

        }

    }


    /* GST */

    const gst =
        afterDiscount *
        (GST_PERCENT / 100);


    /* GRAND TOTAL */

    const grandTotal =
        afterDiscount +
        gst +
        delivery;


    /* =========================
       SHOW VALUES
    ========================== */

    subtotalElement.textContent =
        `₹${subtotal.toFixed(2)}`;


    gstElement.textContent =
        `₹${gst.toFixed(2)}`;


    /* Delivery */

    if (
        delivery === 0 &&
        subtotal > 0
    ) {

        deliveryFeeElement.textContent =
            "FREE";

    } else {

        deliveryFeeElement.textContent =
            `₹${delivery.toFixed(2)}`;

    }


    /* Discount */

    if (discount > 0) {

        discountRow.classList.add("show");

        discountElement.textContent =
            `- ₹${discount.toFixed(2)}`;

    } else {

        discountRow.classList.remove("show");

        discountElement.textContent =
            "- ₹0.00";

    }


    grandTotalElement.textContent =
        `₹${grandTotal.toFixed(2)}`;


    /* =========================
       SAVE CHECKOUT SUMMARY
    ========================== */

    const summary = {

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
            appliedCoupon

    };


    localStorage.setItem(
        "janataOrderSummary",
        JSON.stringify(summary)
    );

}


/* =========================================================
   16. COUPON
========================================================= */

applyCouponButton.addEventListener(
    "click",
    applyCoupon
);


couponInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            applyCoupon();

        }

    }
);


function applyCoupon() {

    if (cart.length === 0) {

        showCouponMessage(
            "Your cart is empty.",
            "error"
        );

        return;

    }


    const code =
        couponInput.value
            .trim()
            .toUpperCase();


    if (!code) {

        showCouponMessage(
            "Please enter a coupon code.",
            "error"
        );

        return;

    }


    const subtotal =
        calculateSubtotal();


    /* =========================
       JANATA10
    ========================== */

    if (code === "JANATA10") {

        appliedCoupon = code;

        showCouponMessage(
            "JANATA10 applied! You saved 10%.",
            "success"
        );


        updateBill();

        showToast(
            "Coupon Applied!",
            "10% discount added to your order."
        );

        return;

    }


    /* =========================
       WELCOME20
    ========================== */

    if (code === "WELCOME20") {

        appliedCoupon = code;

        showCouponMessage(
            "WELCOME20 applied! 20% off up to ₹100.",
            "success"
        );


        updateBill();

        showToast(
            "Coupon Applied!",
            "Your discount has been applied."
        );

        return;

    }


    /* =========================
       FOOD50
    ========================== */

    if (code === "FOOD50") {

        if (subtotal < 500) {

            appliedCoupon = null;

            showCouponMessage(
                "FOOD50 requires a minimum order of ₹500.",
                "error"
            );

            updateBill();

            return;

        }


        appliedCoupon = code;

        showCouponMessage(
            "FOOD50 applied! ₹50 discount added.",
            "success"
        );


        updateBill();

        showToast(
            "Coupon Applied!",
            "₹50 discount added to your order."
        );

        return;

    }


    /* INVALID */

    appliedCoupon = null;


    showCouponMessage(
        "Invalid coupon code.",
        "error"
    );


    updateBill();

}


/* =========================================================
   17. COUPON MESSAGE
========================================================= */

function showCouponMessage(
    message,
    type
) {

    couponMessage.textContent =
        message;


    couponMessage.classList.remove(
        "success",
        "error"
    );


    couponMessage.classList.add(type);

}


/* =========================================================
   18. RESET COUPON
========================================================= */

function resetCouponUI() {

    if (couponInput) {

        couponInput.value = "";

    }


    if (couponMessage) {

        couponMessage.textContent = "";

        couponMessage.classList.remove(
            "success",
            "error"
        );

    }


    if (discountRow) {

        discountRow.classList.remove(
            "show"
        );

    }

}


/* =========================================================
   19. CLEAR CART MODAL
========================================================= */

clearCartBtn.addEventListener(
    "click",
    function () {

        if (cart.length === 0) {

            return;

        }


        clearModal.classList.add(
            "show"
        );


        document.body.style.overflow =
            "hidden";

    }
);


/* CANCEL */

cancelClear.addEventListener(
    "click",
    closeClearModal
);


/* OVERLAY */

clearModalOverlay.addEventListener(
    "click",
    closeClearModal
);


/* ESCAPE KEY */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Escape" &&
            clearModal.classList.contains("show")
        ) {

            closeClearModal();

        }

    }
);


function closeClearModal() {

    clearModal.classList.remove(
        "show"
    );


    document.body.style.overflow =
        "";

}


/* =========================================================
   20. CONFIRM CLEAR CART
========================================================= */

confirmClear.addEventListener(
    "click",
    function () {

        cart = [];

        appliedCoupon = null;


        saveCart();


        localStorage.removeItem(
            "janataOrderSummary"
        );


        resetCouponUI();

        closeClearModal();

        renderCart();


        showToast(
            "Cart Cleared",
            "All items have been removed."
        );

    }
);


/* =========================================================
   21. CHECKOUT VALIDATION
========================================================= */

checkoutButton.addEventListener(
    "click",
    function (event) {

        if (cart.length === 0) {

            event.preventDefault();

            showToast(
                "Cart Empty",
                "Add some dishes before checkout."
            );

            return;

        }


        /*
            Update summary one last time
            before checkout page opens.
        */

        updateBill();

    }
);


/* =========================================================
   22. TOAST
========================================================= */

let toastTimer;


function showToast(
    title,
    message
) {

    if (!toast) {
        return;
    }


    toastTitle.textContent =
        title;


    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(toastTimer);


    toastTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 2500);

}


/* =========================================================
   23. MOBILE NAVIGATION
========================================================= */

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

const mobileOverlay =
    document.getElementById("mobileOverlay");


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
    function () {

        const isOpen =
            navLinks?.classList.contains(
                "active"
            );


        if (isOpen) {

            closeMobileMenu();

            return;

        }


        navLinks?.classList.add(
            "active"
        );


        mobileOverlay?.classList.add(
            "active"
        );


        document.body.classList.add(
            "menu-open"
        );


        menuToggle.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    }
);


mobileOverlay?.addEventListener(
    "click",
    closeMobileMenu
);


/* =========================================================
   24. CURRENT YEAR
========================================================= */

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   25. INITIALIZE
========================================================= */

renderCart();