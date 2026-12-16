
function getCart() {
    return JSON.parse(localStorage.getItem("foodCart")) || [];
}

function addToCart(name, price) {
    let cart = getCart();

    cart.push({
        name: name,
        price: price
    });

    localStorage.setItem("foodCart", JSON.stringify(cart));

    alert(name + " added to cart!");
}

function displayCart() {
    let cart = getCart();

    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    if (!cartItems || !totalElement) {
        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {
        let div = document.createElement("div");

        let img = document.createElement("img");

        if (item.name === "beef Burger") {
            img.src = "images/beef burger.jpg";
        } else if (item.name === "pizza") {
            img.src = "images/pizza.jpg";
        } else if (item.name === "Crinkle cut fries") {
            img.src = "images/Crinkle cut fries.jpg";
        } else if (item.name === "pepsi") {
            img.src = "images/Pepsi (345ml).jpg";
        }

        img.style.width = "120px";
        img.style.height = "100px";
        img.style.objectFit = "cover";

        let p = document.createElement("p");
        p.textContent = item.name + " - Rs. " + item.price;

        let removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.onclick = function() {
            removeItem(index);
        };

        div.appendChild(img);
        div.appendChild(p);
        div.appendChild(removeButton);

        cartItems.appendChild(div);

        total += Number(item.price);
    });

    totalElement.innerText = "Total: Rs. " + total;
}

function removeItem(index) {
    let cart = getCart();

    cart.splice(index, 1);

    localStorage.setItem("foodCart", JSON.stringify(cart));
updateCartCount();
    displayCart();
}

document.addEventListener("DOMContentLoaded", displayCart);



function placeOrder() {
    let cart = getCart();

    let name = document.getElementById("customerName").value.trim();
    let phone = document.getElementById("customerPhone").value.trim();
    let address = document.getElementById("customerAddress").value.trim();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (name === "" || phone === "" || address === "") {
        alert("Please fill in all customer details!");
        return;
    }

    // Display customer details
    document.getElementById("confirm-name").textContent =
        "Customer Name: " + name;

    document.getElementById("confirm-phone").textContent =
        "Phone Number: " + phone;

    document.getElementById("confirm-address").textContent =
        "Delivery Address: " + address;

    // Display food items
    let itemsBox = document.getElementById("confirm-items");
    itemsBox.innerHTML = "";

    let total = 0;

    cart.forEach(function(item) {
        let itemLine = document.createElement("p");

        itemLine.textContent = item.name + " - Rs. " + item.price;

        itemsBox.appendChild(itemLine);

        total += Number(item.price);
    });

    // Display total
    document.getElementById("confirm-total").textContent =
        "Total Bill: Rs. " + total;

    // Show confirmation slip
    document.getElementById("order-success").style.display = "flex";

    // Clear cart after showing the details
    localStorage.removeItem("foodCart");

    displayCart();
    updateCartCount();
}

function updateCartCount() {
    let cart = getCart();

    let countElement = document.getElementById("cart-count");

    if (countElement) {
        countElement.innerText = cart.length;
    }
}
document.addEventListener("DOMContentLoaded", updateCartCount);
