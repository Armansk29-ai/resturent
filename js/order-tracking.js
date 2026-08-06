document.addEventListener("DOMContentLoaded", () => {

    const order = JSON.parse(
        localStorage.getItem("trackingOrder")
    );

    if (!order) {

        alert("No order found!");

        window.location.href = "my-orders.html";
        return;
    }

    document.getElementById("trackingOrderId").innerHTML =
        `Order ID : <strong>${order.orderId}</strong>`;

    const status = order.status;

    const steps = [
        "Order Placed",
        "Preparing",
        "Out For Delivery",
        "Delivered"
    ];

    const currentIndex = steps.indexOf(status);

    for (let i = 0; i <= currentIndex; i++) {

        const step = document.getElementById(
            "step" + (i + 1)
        );

        if (step) {

            step.classList.add("active");

        }

    }

});