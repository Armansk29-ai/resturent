// ==========================================
// JANATA RESTAURANT - MAIN JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // LOADING SCREEN
    // ======================================

    const loader = document.getElementById("loader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            if (loader) {
                loader.classList.add("hide");
            }

        }, 1200);

    });


    // ======================================
    // NAVBAR SCROLL EFFECT
    // ======================================

    const header = document.getElementById("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {
            header?.classList.add("scrolled");
        } else {
            header?.classList.remove("scrolled");
        }

    });


    // ======================================
    // MOBILE MENU
    // ======================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const mobileOverlay = document.getElementById("mobileOverlay");

    function openMenu() {

        navLinks?.classList.add("active");
        mobileOverlay?.classList.add("active");

        document.body.classList.add("menu-open");

        if (menuToggle) {
            menuToggle.innerHTML =
                '<i class="fa-solid fa-xmark"></i>';
        }

    }

    function closeMenu() {

        navLinks?.classList.remove("active");
        mobileOverlay?.classList.remove("active");

        document.body.classList.remove("menu-open");

        if (menuToggle) {
            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';
        }

    }

    menuToggle?.addEventListener("click", () => {

        if (navLinks.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    mobileOverlay?.addEventListener("click", closeMenu);


    // ======================================
    // SCROLL REVEAL
    // ======================================

    const revealElements =
        document.querySelectorAll(".reveal");

    const revealObserver =
        new IntersectionObserver((entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    revealObserver.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });


    revealElements.forEach((element) => {

        revealObserver.observe(element);

    });


    // ======================================
    // CART SYSTEM
    // ======================================

    let cart =
        JSON.parse(localStorage.getItem("janataCart")) || [];


    const cartCount =
        document.getElementById("cartCount");

    const floatingCartCount =
        document.getElementById("floatingCartCount");


    function updateCartCount() {

        const totalItems = cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

        if (cartCount) {
            cartCount.textContent = totalItems;
        }

        if (floatingCartCount) {
            floatingCartCount.textContent = totalItems;
        }

    }


    // ======================================
    // ADD TO CART
    // ======================================

    const addButtons =
        document.querySelectorAll(".add-cart-btn");


    addButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const name =
                button.dataset.name;

            const price =
                Number(button.dataset.price);


            const existingItem =
                cart.find(item => item.name === name);


            if (existingItem) {

                existingItem.quantity += 1;

            } else {

                cart.push({
                    name: name,
                    price: price,
                    quantity: 1
                });

            }


            localStorage.setItem(
                "janataCart",
                JSON.stringify(cart)
            );


            updateCartCount();

            showToast(name);


            // Button animation

            const oldHTML = button.innerHTML;

            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Added';

            button.classList.add("added");


            setTimeout(() => {

                button.innerHTML = oldHTML;

                button.classList.remove("added");

            }, 1000);

        });

    });


    // ======================================
    // TOAST
    // ======================================

    const toast =
        document.getElementById("toast");

    const toastProduct =
        document.getElementById("toastProduct");

    let toastTimer;


    function showToast(productName) {

        if (!toast) return;


        if (toastProduct) {

            toastProduct.textContent =
                productName;

        }


        toast.classList.add("show");


        clearTimeout(toastTimer);


        toastTimer = setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }


    // ======================================
    // CURRENT YEAR
    // ======================================

    const currentYear =
        document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }


    // Initial cart number

    updateCartCount();

});