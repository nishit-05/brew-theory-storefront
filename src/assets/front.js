const productsContainer = document.getElementById("products-container");
const cartContainer = document.getElementById("cart-container");
const cartTotalElement = document.getElementById("cart-total");
const cashInput = document.getElementById("cash-input");
const submitButton = document.getElementById("submit-payment");
const receiptContainer = document.getElementById("receipt-container");

function renderProducts() {

    productsContainer.innerHTML = "";

    products.forEach((product) => {

        productsContainer.innerHTML += `

            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                />

                <div class="product-card-content">

                    <h3>${product.name}</h3>

                    <p>$${product.price}</p>

                    <button
                        onclick="handleAddToCart(${product.productId})"
                    >
                        ADD TO CART
                    </button>

                </div>

            </div>

        `;
    });
}

function renderCart() {

    cartContainer.innerHTML = "";

    cart.forEach((product) => {

        cartContainer.innerHTML += `

            <div class="cart-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                />

                <div class="cart-card-content">

                    <h3>${product.name}</h3>

                    <p>Price: $${product.price}</p>

                    <p>Quantity: ${product.quantity}</p>

                    <p>
                        Total:
                        $${product.price * product.quantity}
                    </p>

                    <div class="quantity-buttons">

                        <button
                            onclick="handleIncrease(${product.productId})"
                        >
                            +
                        </button>

                        <button
                            onclick="handleDecrease(${product.productId})"
                        >
                            -
                        </button>

                        <button
                            onclick="handleRemove(${product.productId})"
                        >
                            REMOVE
                        </button>

                    </div>

                </div>

            </div>

        `;
    });

    cartTotalElement.innerText = cartTotal();
}

function handleAddToCart(productId) {
    addProductToCart(productId);
    renderCart();
}

function handleIncrease(productId) {
    increaseQuantity(productId);
    renderCart();
}

function handleDecrease(productId) {
    decreaseQuantity(productId);
    renderCart();
}

function handleRemove(productId) {
    removeProductFromCart(productId);
    renderCart();
}

submitButton.addEventListener("click", () => {

    const amount = Number(cashInput.value);

    const balance = pay(amount);

    if (balance >= 0) {

        receiptContainer.innerHTML = `
            <p>Cash Received: $${totalPaid}</p>
            <p>Cash Returned: $${balance}</p>
            <h3>Thank you!</h3>
        `;

    } else {

        receiptContainer.innerHTML = `
            <p>Cash Received: $${totalPaid}</p>
            <p>Remaining Balance: $${balance}</p>
            <h3>Please pay additional amount.</h3>
        `;
    }
});

renderProducts();
renderCart();