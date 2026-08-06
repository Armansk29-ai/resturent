document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("ordersContainer");

    /* ===========================
       LOGIN CHECK
    =========================== */

    const currentUser = JSON.parse(
        localStorage.getItem("janataCurrentUser")
    );

    if (!currentUser) {

        window.location.href = "login.html";
        return;

    }

    /* ===========================
       LOAD ORDERS
    =========================== */

    const allOrders = JSON.parse(
        localStorage.getItem("janataOrders")
    ) || [];

    const orders = allOrders.filter(order =>

        order.customer &&
        order.customer.email === currentUser.email

    );

    /* ===========================
       NO ORDER
    =========================== */

    if (orders.length === 0) {

        container.innerHTML = `

        <div class="empty-order">

            <h2>No Orders Found</h2>

            <p>You haven't placed any orders yet.</p>

        </div>

        `;

        return;

    }

    /* ===========================
       LATEST FIRST
    =========================== */

    orders.reverse();

    /* ===========================
       SHOW ORDERS
    =========================== */

    orders.forEach(order => {

        const items = order.items.map(item => `

            <li>

                ${item.name}

                ×

                ${item.quantity}

            </li>

        `).join("");

        const paymentMethod =
            order.payment
            ? order.payment.method
            : "Cash On Delivery";

        const total =
            order.bill
            ? order.bill.grandTotal
            : 0;

        container.innerHTML += `

        <div class="order-card">

            <div class="order-top">

                <div>

                    <div class="order-id">

                        ${order.orderId}

                    </div>

                    <div>

                        ${order.date}

                    </div>

                </div>

                <div class="order-status">

                    ${order.status}

                </div>

            </div>

            <ul class="order-items">

                ${items}

            </ul>

            <div class="order-bottom">

                <div>

                    Payment :

                    <strong>

                        ${paymentMethod}

                    </strong>

                </div>

                <div class="price">

                    ₹${total}

                </div>

                <button
                    class="track-btn"
                    onclick="trackOrder('${order.orderId}')">

                    Track Order

                </button>

            </div>

        </div>

        `;

    });

});


/* ==========================================
   TRACK ORDER
========================================== */

function trackOrder(orderId){

    const orders = JSON.parse(
        localStorage.getItem("janataOrders")
    ) || [];

    const order = orders.find(item =>

        item.orderId === orderId

    );

    if(!order){

        alert("Order Not Found");

        return;

    }

    localStorage.setItem(

        "trackingOrder",

        JSON.stringify(order)

    );

    window.location.href = "order-tracking.html";

}