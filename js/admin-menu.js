/* =========================================================
   JANATA RESTAURANT
   ADMIN MENU MANAGEMENT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
    ===================================================== */

    const tableBody =
        document.getElementById("adminMenuTableBody");

    const searchInput =
        document.getElementById("adminMenuSearch");

    const categoryFilter =
        document.getElementById("adminCategoryFilter");

    const availabilityFilter =
        document.getElementById("adminAvailabilityFilter");

    const sortSelect =
        document.getElementById("adminMenuSort");


    /* STATS */

    const totalItems =
        document.getElementById("menuTotalItems");

    const totalCategories =
        document.getElementById("menuTotalCategories");

    const availableItems =
        document.getElementById("menuAvailableItems");

    const unavailableItems =
        document.getElementById("menuUnavailableItems");

    const showingCount =
        document.getElementById("menuShowingCount");


    /* EMPTY */

    const emptyState =
        document.getElementById("menuAdminEmpty");

    const noResult =
        document.getElementById("menuAdminNoResult");


    /* BUTTONS */

    const openAddButton =
        document.getElementById("openAddMenu");

    const refreshButton =
        document.getElementById("menuRefreshButton");

    const topRefreshButton =
        document.getElementById("refreshMenu");


    /* =====================================================
       FORM MODAL
    ===================================================== */

    const formModal =
        document.getElementById("menuFormModal");

    const formOverlay =
        document.getElementById("menuFormOverlay");

    const formClose =
        document.getElementById("menuFormClose");

    const cancelFormButton =
        document.getElementById("cancelMenuForm");

    const menuForm =
        document.getElementById("adminMenuForm");


    const formEyebrow =
        document.getElementById("menuFormEyebrow");

    const formTitle =
        document.getElementById("menuFormTitle");

    const saveButtonText =
        document.getElementById("menuSaveButtonText");


    /* FORM INPUTS */

    const editIdInput =
        document.getElementById("menuEditId");

    const nameInput =
        document.getElementById("menuItemName");

    const categoryInput =
        document.getElementById("menuItemCategory");

    const typeInput =
        document.getElementById("menuItemType");

    const priceInput =
        document.getElementById("menuItemPrice");

    const halfPriceInput =
        document.getElementById("menuItemHalfPrice");

    const descriptionInput =
        document.getElementById("menuItemDescription");

    const imageInput =
        document.getElementById("menuItemImage");

    const availableInput =
        document.getElementById("menuItemAvailable");

    const featuredInput =
        document.getElementById("menuItemFeatured");

    const imagePreview =
        document.getElementById("menuImagePreview");


    /* =====================================================
       DELETE MODAL
    ===================================================== */

    const deleteModal =
        document.getElementById("menuDeleteModal");

    const deleteOverlay =
        document.getElementById("menuDeleteOverlay");

    const cancelDeleteButton =
        document.getElementById("cancelMenuDelete");

    const confirmDeleteButton =
        document.getElementById("confirmMenuDelete");

    const deleteItemName =
        document.getElementById("deleteMenuItemName");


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
       SIDEBAR
    ===================================================== */

    const sidebar =
        document.getElementById("adminSidebar");

    const overlay =
        document.getElementById("adminOverlay");

    const menuButton =
        document.getElementById("adminMenuButton");

    const sidebarClose =
        document.getElementById("sidebarClose");

    const sidebarOrderCount =
        document.getElementById("sidebarOrderCount");

    const sidebarBookingCount =
        document.getElementById("sidebarBookingCount");

    const currentYear =
        document.getElementById("adminCurrentYear");


    /* =====================================================
       STATE
    ===================================================== */

    let menuItems = [];

    let filteredItems = [];

    let deleteTargetId = null;

    let toastTimer = null;


    /* =====================================================
       STORAGE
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


    function saveMenu() {

        localStorage.setItem(
            "janataMenu",
            JSON.stringify(menuItems)
        );

        /*
            This event is useful for other
            code running on this page.
        */

        window.dispatchEvent(
            new CustomEvent(
                "janataMenuUpdated",
                {
                    detail: menuItems
                }
            )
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


    function safe(value, fallback = "") {

        if (
            value === undefined ||
            value === null ||
            value === ""
        ) {

            return fallback;
        }

        return value;
    }


    function generateId() {

        return (
            "MENU-" +
            Date.now() +
            "-" +
            Math.random()
                .toString(36)
                .slice(2, 7)
                .toUpperCase()
        );
    }


    function formatPrice(price) {

        const number =
            Number(price);

        if (
            Number.isNaN(number)
        ) {

            return "₹0";
        }

        return (
            "₹" +
            number.toLocaleString(
                "en-IN"
            )
        );
    }


    function getItemId(item) {

        return String(
            item.id ||
            item.menuId ||
            ""
        );
    }


    function isAvailable(item) {

        /*
            Default true for old items
            without available property.
        */

        return item.available !== false;
    }


    function getTypeClass(type) {

        const value =
            normalize(type);

        if (
            value === "non-veg" ||
            value === "non veg" ||
            value === "nonveg"
        ) {

            return "non-veg";
        }

        if (value === "egg") {

            return "egg";
        }

        return "veg";
    }


    /* =====================================================
       ESCAPE HTML
    ===================================================== */

    function escapeHTML(value) {

        const div =
            document.createElement("div");

        div.textContent =
            String(value ?? "");

        return div.innerHTML;
    }


    /* =====================================================
       LOAD MENU
    ===================================================== */

    function loadMenu() {

        menuItems =
            getStorageArray(
                "janataMenu"
            );

        updateStats();

        populateCategories();

        updateSidebarCounts();

        applyFilters();
    }


    /* =====================================================
       STATS
    ===================================================== */

    function updateStats() {

        const categories =
            new Set(
                menuItems
                    .map(
                        item =>
                            String(
                                item.category || ""
                            ).trim()
                    )
                    .filter(Boolean)
            );


        const available =
            menuItems.filter(
                item =>
                    isAvailable(item)
            ).length;


        const unavailable =
            menuItems.length -
            available;


        if (totalItems) {

            totalItems.textContent =
                menuItems.length;
        }


        if (totalCategories) {

            totalCategories.textContent =
                categories.size;
        }


        if (availableItems) {

            availableItems.textContent =
                available;
        }


        if (unavailableItems) {

            unavailableItems.textContent =
                unavailable;
        }
    }


    /* =====================================================
       SIDEBAR COUNTS
    ===================================================== */

    function updateSidebarCounts() {

        if (sidebarOrderCount) {

            sidebarOrderCount.textContent =
                getStorageArray(
                    "janataOrders"
                ).length;
        }


        if (sidebarBookingCount) {

            sidebarBookingCount.textContent =
                getStorageArray(
                    "janataBookings"
                ).length;
        }
    }


    /* =====================================================
       CATEGORY FILTER
    ===================================================== */

    function populateCategories() {

        if (!categoryFilter) {
            return;
        }


        const currentValue =
            categoryFilter.value;


        const categories =
            [
                ...new Set(
                    menuItems
                        .map(
                            item =>
                                String(
                                    item.category || ""
                                ).trim()
                        )
                        .filter(Boolean)
                )
            ]
                .sort(
                    (a, b) =>
                        a.localeCompare(b)
                );


        categoryFilter.innerHTML = "";


        const allOption =
            document.createElement(
                "option"
            );

        allOption.value =
            "all";

        allOption.textContent =
            "All Categories";

        categoryFilter.appendChild(
            allOption
        );


        categories.forEach(
            category => {

                const option =
                    document.createElement(
                        "option"
                    );

                option.value =
                    category;

                option.textContent =
                    category;

                categoryFilter.appendChild(
                    option
                );
            }
        );


        const exists =
            categories.includes(
                currentValue
            );


        categoryFilter.value =
            exists
                ? currentValue
                : "all";
    }


    /* =====================================================
       FILTER + SORT
    ===================================================== */

    function applyFilters() {

        const search =
            normalize(
                searchInput?.value
            );


        const category =
            categoryFilter?.value ||
            "all";


        const availability =
            availabilityFilter?.value ||
            "all";


        const sort =
            sortSelect?.value ||
            "default";


        filteredItems =
            menuItems.filter(
                item => {

                    const searchText = [

                        item.name,

                        item.category,

                        item.type,

                        item.description

                    ]
                        .join(" ")
                        .toLowerCase();


                    const matchesSearch =
                        !search ||
                        searchText.includes(
                            search
                        );


                    const matchesCategory =
                        category === "all" ||
                        normalize(
                            item.category
                        ) ===
                        normalize(category);


                    let matchesAvailability =
                        true;


                    if (
                        availability ===
                        "available"
                    ) {

                        matchesAvailability =
                            isAvailable(item);
                    }


                    if (
                        availability ===
                        "unavailable"
                    ) {

                        matchesAvailability =
                            !isAvailable(item);
                    }


                    return (
                        matchesSearch &&
                        matchesCategory &&
                        matchesAvailability
                    );
                }
            );


        /* SORT */

        filteredItems.sort(
            (a, b) => {

                switch (sort) {


                    case "nameAZ":

                        return String(
                            a.name || ""
                        ).localeCompare(
                            String(
                                b.name || ""
                            )
                        );


                    case "nameZA":

                        return String(
                            b.name || ""
                        ).localeCompare(
                            String(
                                a.name || ""
                            )
                        );


                    case "priceLow":

                        return (
                            Number(a.price || 0)
                            -
                            Number(b.price || 0)
                        );


                    case "priceHigh":

                        return (
                            Number(b.price || 0)
                            -
                            Number(a.price || 0)
                        );


                    default:

                        return 0;
                }
            }
        );


        renderMenu();
    }


    /* =====================================================
       RENDER MENU
    ===================================================== */

    function renderMenu() {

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


        if (
            menuItems.length === 0
        ) {

            emptyState?.classList.add(
                "show"
            );


            if (showingCount) {

                showingCount.textContent =
                    "0";
            }

            return;
        }


        if (
            filteredItems.length === 0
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
                filteredItems.length;
        }


        filteredItems.forEach(
            item => {

                const row =
                    document.createElement(
                        "tr"
                    );


                /* =========================================
                   FOOD
                ========================================= */

                const foodCell =
                    document.createElement(
                        "td"
                    );


                const foodWrap =
                    document.createElement(
                        "div"
                    );

                foodWrap.className =
                    "admin-food-item";


                const imageWrap =
                    document.createElement(
                        "div"
                    );

                imageWrap.className =
                    "admin-food-image";


                if (item.image) {

                    const img =
                        document.createElement(
                            "img"
                        );

                    img.src =
                        item.image;

                    img.alt =
                        item.name || "Food";


                    img.onerror =
                        function () {

                            this.remove();

                            imageWrap.innerHTML =
                                `
                                <div class="admin-food-image-placeholder">
                                    <i class="fa-solid fa-utensils"></i>
                                </div>
                                `;
                        };


                    imageWrap.appendChild(
                        img
                    );

                } else {

                    imageWrap.innerHTML =
                        `
                        <div class="admin-food-image-placeholder">
                            <i class="fa-solid fa-utensils"></i>
                        </div>
                        `;
                }


                const foodInfo =
                    document.createElement(
                        "div"
                    );

                foodInfo.className =
                    "admin-food-info";


                const name =
                    document.createElement(
                        "strong"
                    );

                name.textContent =
                    safe(
                        item.name,
                        "Unnamed Item"
                    );


                const description =
                    document.createElement(
                        "span"
                    );

                description.textContent =
                    safe(
                        item.description,
                        "No description"
                    );


                foodInfo.appendChild(
                    name
                );

                foodInfo.appendChild(
                    description
                );


                foodWrap.appendChild(
                    imageWrap
                );

                foodWrap.appendChild(
                    foodInfo
                );


                foodCell.appendChild(
                    foodWrap
                );


                /* =========================================
                   CATEGORY
                ========================================= */

                const categoryCell =
                    document.createElement(
                        "td"
                    );


                const categoryBadge =
                    document.createElement(
                        "span"
                    );

                categoryBadge.className =
                    "admin-category-badge";

                categoryBadge.textContent =
                    safe(
                        item.category,
                        "Other"
                    );


                categoryCell.appendChild(
                    categoryBadge
                );


                /* =========================================
                   TYPE
                ========================================= */

                const typeCell =
                    document.createElement(
                        "td"
                    );


                const type =
                    document.createElement(
                        "span"
                    );


                type.className =
                    `admin-food-type ${
                        getTypeClass(
                            item.type
                        )
                    }`;


                type.textContent =
                    safe(
                        item.type,
                        "Veg"
                    );


                typeCell.appendChild(
                    type
                );


                /* =========================================
                   PRICE
                ========================================= */

                const priceCell =
                    document.createElement(
                        "td"
                    );

                priceCell.className =
                    "admin-menu-price";

                priceCell.textContent =
                    formatPrice(
                        item.price
                    );


                /* =========================================
                   HALF PRICE
                ========================================= */

                const halfPriceCell =
                    document.createElement(
                        "td"
                    );


                if (
                    item.halfPrice !== "" &&
                    item.halfPrice !== null &&
                    item.halfPrice !== undefined
                ) {

                    halfPriceCell.className =
                        "admin-menu-half-price";

                    halfPriceCell.textContent =
                        formatPrice(
                            item.halfPrice
                        );

                } else {

                    halfPriceCell.className =
                        "admin-menu-no-half";

                    halfPriceCell.textContent =
                        "—";
                }


                /* =========================================
                   STATUS
                ========================================= */

                const statusCell =
                    document.createElement(
                        "td"
                    );


                const statusBadge =
                    document.createElement(
                        "span"
                    );


                if (isAvailable(item)) {

                    statusBadge.className =
                        "menu-status-badge available";

                    statusBadge.textContent =
                        "Available";

                } else {

                    statusBadge.className =
                        "menu-status-badge unavailable";

                    statusBadge.textContent =
                        "Unavailable";
                }


                statusCell.appendChild(
                    statusBadge
                );


                /* =========================================
                   ACTIONS
                ========================================= */

                const actionCell =
                    document.createElement(
                        "td"
                    );


                const actions =
                    document.createElement(
                        "div"
                    );

                actions.className =
                    "admin-menu-actions";


                /* EDIT */

                const editButton =
                    createActionButton(
                        "edit",
                        "Edit Item",
                        "fa-regular fa-pen-to-square"
                    );


                editButton.addEventListener(
                    "click",
                    () => {

                        openEditModal(
                            getItemId(item)
                        );
                    }
                );


                /* TOGGLE */

                const toggleButton =
                    createActionButton(
                        "toggle",
                        isAvailable(item)
                            ? "Make Unavailable"
                            : "Make Available",
                        isAvailable(item)
                            ? "fa-solid fa-eye-slash"
                            : "fa-solid fa-eye"
                    );


                toggleButton.addEventListener(
                    "click",
                    () => {

                        toggleAvailability(
                            getItemId(item)
                        );
                    }
                );


                /* DELETE */

                const deleteButton =
                    createActionButton(
                        "delete",
                        "Delete Item",
                        "fa-regular fa-trash-can"
                    );


                deleteButton.addEventListener(
                    "click",
                    () => {

                        openDeleteModal(
                            getItemId(item)
                        );
                    }
                );


                actions.appendChild(
                    editButton
                );

                actions.appendChild(
                    toggleButton
                );

                actions.appendChild(
                    deleteButton
                );


                actionCell.appendChild(
                    actions
                );


                /* APPEND */

                row.appendChild(
                    foodCell
                );

                row.appendChild(
                    categoryCell
                );

                row.appendChild(
                    typeCell
                );

                row.appendChild(
                    priceCell
                );

                row.appendChild(
                    halfPriceCell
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
       ACTION BUTTON
    ===================================================== */

    function createActionButton(
        type,
        title,
        icon
    ) {

        const button =
            document.createElement(
                "button"
            );


        button.type =
            "button";


        button.className =
            `admin-menu-action-btn ${type}`;


        button.title =
            title;


        button.innerHTML =
            `<i class="${icon}"></i>`;


        return button;
    }


    /* =====================================================
       OPEN ADD MODAL
    ===================================================== */

    function openAddModal() {

        resetForm();


        if (formEyebrow) {

            formEyebrow.textContent =
                "NEW FOOD ITEM";
        }


        if (formTitle) {

            formTitle.textContent =
                "Add Menu Item";
        }


        if (saveButtonText) {

            saveButtonText.textContent =
                "Save Menu Item";
        }


        formModal?.classList.add(
            "show"
        );


        document.body.style.overflow =
            "hidden";


        setTimeout(
            () => {

                nameInput?.focus();

            },
            200
        );
    }


    openAddButton?.addEventListener(
        "click",
        openAddModal
    );


    /* =====================================================
       OPEN EDIT MODAL
    ===================================================== */

    function openEditModal(id) {

        const item =
            menuItems.find(
                menuItem =>
                    getItemId(menuItem) ===
                    String(id)
            );


        if (!item) {

            showToast(
                "Item Not Found",
                "Unable to edit this menu item."
            );

            return;
        }


        resetForm();


        editIdInput.value =
            getItemId(item);


        nameInput.value =
            safe(item.name);


        categoryInput.value =
            safe(item.category);


        typeInput.value =
            safe(
                item.type,
                "Veg"
            );


        priceInput.value =
            safe(
                item.price
            );


        halfPriceInput.value =
            safe(
                item.halfPrice
            );


        descriptionInput.value =
            safe(
                item.description
            );


        imageInput.value =
            safe(
                item.image
            );


        availableInput.checked =
            isAvailable(item);


        featuredInput.checked =
            item.featured === true;


        updateImagePreview();


        if (formEyebrow) {

            formEyebrow.textContent =
                "EDIT FOOD ITEM";
        }


        if (formTitle) {

            formTitle.textContent =
                "Edit Menu Item";
        }


        if (saveButtonText) {

            saveButtonText.textContent =
                "Update Menu Item";
        }


        formModal?.classList.add(
            "show"
        );


        document.body.style.overflow =
            "hidden";
    }


    /* =====================================================
       RESET FORM
    ===================================================== */

    function resetForm() {

        menuForm?.reset();


        if (editIdInput) {
            editIdInput.value = "";
        }


        if (availableInput) {
            availableInput.checked = true;
        }


        if (featuredInput) {
            featuredInput.checked = false;
        }


        resetImagePreview();
    }


    /* =====================================================
       CLOSE FORM MODAL
    ===================================================== */

    function closeFormModal() {

        formModal?.classList.remove(
            "show"
        );


        document.body.style.overflow =
            "";
    }


    formClose?.addEventListener(
        "click",
        closeFormModal
    );


    cancelFormButton?.addEventListener(
        "click",
        closeFormModal
    );


    formOverlay?.addEventListener(
        "click",
        closeFormModal
    );


    /* =====================================================
       IMAGE PREVIEW
    ===================================================== */

    imageInput?.addEventListener(
        "input",
        updateImagePreview
    );


    function updateImagePreview() {

        if (!imagePreview) {
            return;
        }


        const image =
            imageInput?.value.trim();


        if (!image) {

            resetImagePreview();

            return;
        }


        imagePreview.innerHTML = "";


        const img =
            document.createElement(
                "img"
            );


        img.src =
            image;


        img.alt =
            "Food Preview";


        img.onerror =
            () => {

                resetImagePreview(
                    "Image could not be loaded"
                );
            };


        imagePreview.appendChild(
            img
        );
    }


    function resetImagePreview(
        message = "Food image preview"
    ) {

        if (!imagePreview) {
            return;
        }


        imagePreview.innerHTML =
            `
            <div class="menu-preview-placeholder">
                <i class="fa-regular fa-image"></i>
                <span>${escapeHTML(message)}</span>
            </div>
            `;
    }


    /* =====================================================
       SAVE / UPDATE MENU ITEM
    ===================================================== */

    menuForm?.addEventListener(
        "submit",
        event => {

            event.preventDefault();


            const name =
                nameInput.value.trim();


            const category =
                categoryInput.value.trim();


            const price =
                Number(
                    priceInput.value
                );


            if (!name) {

                showToast(
                    "Food Name Required",
                    "Please enter the food item name."
                );

                nameInput.focus();

                return;
            }


            if (!category) {

                showToast(
                    "Category Required",
                    "Please enter a food category."
                );

                categoryInput.focus();

                return;
            }


            if (
                priceInput.value === "" ||
                Number.isNaN(price) ||
                price < 0
            ) {

                showToast(
                    "Invalid Price",
                    "Please enter a valid menu price."
                );

                priceInput.focus();

                return;
            }


            const halfPrice =
                halfPriceInput.value === ""
                    ? ""
                    : Number(
                        halfPriceInput.value
                    );


            if (
                halfPrice !== "" &&
                (
                    Number.isNaN(halfPrice) ||
                    halfPrice < 0
                )
            ) {

                showToast(
                    "Invalid Half Price",
                    "Please enter a valid half price."
                );

                halfPriceInput.focus();

                return;
            }


            const editId =
                editIdInput.value.trim();


            /* =============================================
               EDIT
            ============================================= */

            if (editId) {

                const index =
                    menuItems.findIndex(
                        item =>
                            getItemId(item) ===
                            editId
                    );


                if (index === -1) {

                    showToast(
                        "Item Not Found",
                        "Unable to update this item."
                    );

                    return;
                }


                menuItems[index] = {

                    ...menuItems[index],

                    name: name,

                    category: category,

                    type:
                        typeInput.value,

                    price: price,

                    halfPrice:
                        halfPrice,

                    description:
                        descriptionInput.value.trim(),

                    image:
                        imageInput.value.trim(),

                    available:
                        availableInput.checked,

                    featured:
                        featuredInput.checked,

                    updatedAt:
                        new Date()
                            .toISOString()
                };


                saveMenu();

                updateStats();

                populateCategories();

                applyFilters();

                closeFormModal();


                showToast(
                    "Menu Item Updated",
                    `${name} has been updated successfully.`
                );


                return;
            }


            /* =============================================
               ADD
            ============================================= */

            const newItem = {

                id:
                    generateId(),

                name:
                    name,

                category:
                    category,

                type:
                    typeInput.value,

                price:
                    price,

                halfPrice:
                    halfPrice,

                description:
                    descriptionInput.value.trim(),

                image:
                    imageInput.value.trim(),

                available:
                    availableInput.checked,

                featured:
                    featuredInput.checked,

                createdAt:
                    new Date()
                        .toISOString(),

                updatedAt:
                    new Date()
                        .toISOString()
            };


            menuItems.push(
                newItem
            );


            saveMenu();

            updateStats();

            populateCategories();

            applyFilters();

            closeFormModal();


            showToast(
                "Menu Item Added",
                `${name} has been added to your menu.`
            );
        }
    );


    /* =====================================================
       AVAILABILITY
    ===================================================== */

    function toggleAvailability(id) {

        const index =
            menuItems.findIndex(
                item =>
                    getItemId(item) ===
                    String(id)
            );


        if (index === -1) {
            return;
        }


        const current =
            isAvailable(
                menuItems[index]
            );


        menuItems[index].available =
            !current;


        menuItems[index].updatedAt =
            new Date()
                .toISOString();


        saveMenu();

        updateStats();

        applyFilters();


        showToast(
            menuItems[index].available
                ? "Item Available"
                : "Item Unavailable",

            `${menuItems[index].name} is now ${
                menuItems[index].available
                    ? "available for ordering."
                    : "hidden from ordering."
            }`
        );
    }


    /* =====================================================
       DELETE MODAL
    ===================================================== */

    function openDeleteModal(id) {

        const item =
            menuItems.find(
                menuItem =>
                    getItemId(menuItem) ===
                    String(id)
            );


        if (!item) {
            return;
        }


        deleteTargetId =
            getItemId(item);


        if (deleteItemName) {

            deleteItemName.textContent =
                safe(
                    item.name,
                    "this item"
                );
        }


        deleteModal?.classList.add(
            "show"
        );


        document.body.style.overflow =
            "hidden";
    }


    function closeDeleteModal() {

        deleteModal?.classList.remove(
            "show"
        );


        deleteTargetId =
            null;


        document.body.style.overflow =
            "";
    }


    cancelDeleteButton?.addEventListener(
        "click",
        closeDeleteModal
    );


    deleteOverlay?.addEventListener(
        "click",
        closeDeleteModal
    );


    /* =====================================================
       CONFIRM DELETE
    ===================================================== */

    confirmDeleteButton?.addEventListener(
        "click",
        () => {

            if (!deleteTargetId) {
                return;
            }


            const index =
                menuItems.findIndex(
                    item =>
                        getItemId(item) ===
                        deleteTargetId
                );


            if (index === -1) {

                closeDeleteModal();

                return;
            }


            const name =
                menuItems[index].name;


            menuItems.splice(
                index,
                1
            );


            saveMenu();

            updateStats();

            populateCategories();

            applyFilters();

            closeDeleteModal();


            showToast(
                "Menu Item Deleted",
                `${name} has been removed from the menu.`
            );
        }
    );


    /* =====================================================
       SEARCH
    ===================================================== */

    searchInput?.addEventListener(
        "input",
        applyFilters
    );


    /* =====================================================
       CATEGORY FILTER
    ===================================================== */

    categoryFilter?.addEventListener(
        "change",
        applyFilters
    );


    /* =====================================================
       AVAILABILITY FILTER
    ===================================================== */

    availabilityFilter?.addEventListener(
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
       REFRESH
    ===================================================== */

    function refreshMenu(button) {

        button?.classList.add(
            "loading"
        );


        setTimeout(
            () => {

                loadMenu();


                button?.classList.remove(
                    "loading"
                );


                showToast(
                    "Menu Refreshed",
                    "Latest menu information loaded."
                );

            },
            400
        );
    }


    refreshButton?.addEventListener(
        "click",
        () => {

            refreshMenu(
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

                    loadMenu();


                    topRefreshButton
                        .classList.remove(
                            "admin-refreshing"
                        );


                    showToast(
                        "Menu Refreshed",
                        "Latest menu loaded."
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
       ESCAPE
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
                deleteModal?.classList.contains(
                    "show"
                )
            ) {

                closeDeleteModal();

                return;
            }


            if (
                formModal?.classList.contains(
                    "show"
                )
            ) {

                closeFormModal();

                return;
            }


            closeSidebar();
        }
    );


    /* =====================================================
       STORAGE SYNC
    ===================================================== */

    window.addEventListener(
        "storage",
        event => {

            if (
                event.key ===
                "janataMenu"
            ) {

                loadMenu();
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

    loadMenu();


    console.log(
        "Janata Menu:",
        menuItems
    );

});
const imageInput = document.getElementById("menuItemImage");

const preview = document.getElementById("menuImagePreview");

let uploadedImage = "";

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        uploadedImage = e.target.result;

        preview.innerHTML = `
            <img
                src="${uploadedImage}"
                alt="Food Image"
                style="
                    width:100%;
                    height:100%;
                    object-fit:cover;
                    border-radius:12px;
                ">
        `;

    };

    reader.readAsDataURL(file);

});