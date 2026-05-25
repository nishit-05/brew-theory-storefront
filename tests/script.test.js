const {
    products,
    cart,
    addProductToCart,
    increaseQuantity,
    decreaseQuantity,
    removeProductFromCart,
    cartTotal,
    pay
} = require("../src/assets/script");

beforeEach(() => {
    cart.length = 0;

    products.forEach(product => {
        product.quantity = 0;
    });
});

test("Add product to cart", () => {

    addProductToCart(1);

    expect(cart.length).toBe(1);

    expect(cart[0].name).toBe("Cappuccino");

    expect(cart[0].quantity).toBe(1);

});

test("Increase product quantity", () => {

    addProductToCart(1);

    increaseQuantity(1);

    expect(cart[0].quantity).toBe(2);

});

test("Decrease product quantity", () => {

    addProductToCart(1);

    increaseQuantity(1);

    decreaseQuantity(1);

    expect(cart[0].quantity).toBe(1);

});

test("Remove product from cart", () => {

    addProductToCart(1);

    removeProductFromCart(1);

    expect(cart.length).toBe(0);

});

test("Calculate cart total", () => {

    addProductToCart(1);

    addProductToCart(2);

    const total = cartTotal();

    expect(total).toBe(18);

});

test("Pay function", () => {

    addProductToCart(1);

    const remainingBalance = pay(20);

    expect(remainingBalance).toBe(12);

});