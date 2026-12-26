
const tg = window.Telegram.WebApp;

tg.ready();
tg.expand();

const products = [
    {id: 1, name: "Classic Popcorn", price: 15000, emoji: "🍿", desc: "Klassik mazali popkorn"},
    {id: 2, name: "Caramel Popcorn", price: 20000, emoji: "🍯", desc: "Shirin karamel ta'mi"},
    {id: 3, name: "Cheese Popcorn", price: 18000, emoji: "🧀", desc: "Pishloqli popkorn"},
    {id: 4, name: "Chocolate Popcorn", price: 22000, emoji: "🍫", desc: "Shokoladli popkorn"}
];

let cart = [];

function renderProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(p => `
        <div class="product">
            <div class="product-image">${p.emoji}</div>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <div class="price">${p.price.toLocaleString("uz-UZ")} so'm</div>
            <button onclick="addToCart(${p.id})">+ Savatga</button>
        </div>
    `).join("");
}

function addToCart(id) {
    const item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            ...products.find(p => p.id === id),
            quantity: 1
        });
    }

    renderCart();
}

function renderCart() {
    const container = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    if (cart.length === 0) {
        container.textContent = "Hozircha savat bo'sh";
    } else {
        container.innerHTML = cart.map(p => `
            <div>
                ${p.emoji} ${p.name} × ${p.quantity}
                — ${(p.price * p.quantity).toLocaleString("uz-UZ")} so'm
                <button onclick="removeFromCart(${p.id})">−</button>
            </div>
        `).join("");
    }

    const total = cart.reduce(
        (sum, p) => sum + p.price * p.quantity, 0
    );

    totalElement.textContent = total.toLocaleString("uz-UZ");
}

function removeFromCart(id) {
    const item = cart.find(p => p.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(p => p.id !== id);
    }

    renderCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Avval savatga mahsulot qo'shing!");
        return;
    }

    const order = {
        items: cart.map(p => ({
            id: p.id,
            name: p.name,
            quantity: p.quantity,
            price: p.price
        })),
        total: cart.reduce(
            (sum, p) => sum + p.price * p.quantity, 0
        )
    };

    if (tg.initData) {
        tg.sendData(JSON.stringify(order));
    } else {
        alert("Buyurtma tayyor! Telegram orqali ochib sinab ko'ring.");
        console.log(order);
    }
}

renderProducts();
renderCart();
