const products = [

    {
        name: "Cappuccino",
        price: 8,
        quantity: 0,
        productId: 1,
        image: "https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80"
    },
    {
        name: "Caramel Latte",
        price: 10,
        quantity: 0,
        productId: 2,
        image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80"

    },

    {
        name: "Cold Brew",
        price: 12,
        quantity: 0,
        productId: 3,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735"
    },

    {
        name: "Espresso",
        price: 6,
        quantity: 0,
        productId: 4,
        image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80"

    },

    {
        name: "Mocha",
        price: 11,
        quantity: 0,
        productId: 5,
        image: "https://images.unsplash.com/photo-1504753793650-d4a2b783c15e"
    },

    {
        name: "Vanilla Frappe",
        price: 14,
        quantity: 0,
        productId: 6,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80"
    },


];

const cart = [];

let totalPaid = 0;

function addProductToCart(productId) {

    const product = products.find(
        product => product.productId === productId
    );

    const productInCart = cart.find(
        product => product.productId === productId
    );

    if (productInCart) {

        productInCart.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

}

function increaseQuantity(productId) {

    const product = cart.find(
        product => product.productId === productId
    );

    if (product) {

        product.quantity++;

    }

}

function decreaseQuantity(productId) {

    const product = cart.find(
        product => product.productId === productId
    );

    if (product) {

        product.quantity--;

        if (product.quantity === 0) {

            removeProductFromCart(productId);

        }

    }

}

function removeProductFromCart(productId) {

    const index = cart.findIndex(
        product => product.productId === productId
    );

    if (index !== -1) {

        cart.splice(index, 1);

    }

}

function cartTotal() {

    let total = 0;

    cart.forEach(product => {

        total += product.price * product.quantity;

    });

    return total;

}

function pay(amount) {

    totalPaid += amount;

    return totalPaid - cartTotal();

}

module.exports = {
    products,
    cart,
    totalPaid,
    addProductToCart,
    increaseQuantity,
    decreaseQuantity,
    removeProductFromCart,
    cartTotal,
    pay
};