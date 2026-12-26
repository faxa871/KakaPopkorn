
/* TELEGRAM */
const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

/* MAHSULOTLAR */
const products = [
    {
        id: 1,
        name: "Classic Popcorn",
        price: 15000,
        emoji: "🍿",
        desc: "Klassik mazali popkorn"
    },
    {
        id: 2,
        name: "Caramel Popcorn",
        price: 20000,
        emoji: "🍯",
        desc: "Shirin karamel ta'mi"
    },
    {
        id: 3,
        name: "Cheese Popcorn",
        price: 18000,
        emoji: "🧀",
        desc: "Pishloqli popkorn"
    },
    {
        id: 4,
        name: "Chocolate Popcorn",
        price: 22000,
        emoji: "🍫",
        desc: "Shokoladli popkorn"
    }
];

let cart = [];

/* MAHSULOTLARNI CHIQARISH */
function renderProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map(p => `
        <div class="product">
            <div class="product-image">${p.emoji}</div>
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <div class="price">
                ${p.price.toLocaleString("uz-UZ")} so'm
            </div>
            <button onclick="addToCart(${p.id})">
                + Savatga
            </button>
        </div>
    `).join("");
}

/* SAVATGA QO‘SHISH */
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

/* SAVATNI YANGILASH */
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
        (sum, p) => sum + p.price * p.quantity,
        0
    );

    totalElement.textContent = total.toLocaleString("uz-UZ");
}

/* SAVATDAN KAMAYTIRISH */
function removeFromCart(id) {
    const item = cart.find(p => p.id === id);

    if (!item) return;

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        cart = cart.filter(p => p.id !== id);
    }

    renderCart();
}

/* BUYURTMA */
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
            (sum, p) => sum + p.price * p.quantity,
            0
        )
    };

    if (tg && tg.initData) {
        tg.sendData(JSON.stringify(order));
    } else {
        alert(
            "Buyurtma tayyor! Telegram orqali ochib sinab ko'ring."
        );
        console.log(order);
    }
}

/* POPKORN ANIMATSIYASI */
const popcornBackground = document.getElementById(
    "popcorn-background"
);

for (let i = 0; i < 18; i++) {
    const popcorn = document.createElement("div");

    popcorn.className = "popcorn-kernel";
    popcorn.textContent = "🍿";

    popcorn.style.left = Math.random() * 100 + "%";
    popcorn.style.fontSize = (15 + Math.random() * 22) + "px";
    popcorn.style.animationDuration = (12 + Math.random() * 18) + "s";
    popcorn.style.animationDelay = (-Math.random() * 25) + "s";

    popcornBackground.appendChild(popcorn);
}

/* QOR ANIMATSIYASI */
const canvas = document.getElementById("snow-canvas");
const ctx = canvas.getContext("2d");

let flakes = [];
let snowLevel = 0;

function resizeSnow() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeSnow);
resizeSnow();

function createFlake(randomY = false) {
    return {
        x: Math.random() * window.innerWidth,
        y: randomY
            ? Math.random() * window.innerHeight
            : -10,
        size: 1.5 + Math.random() * 3.5,
        speed: 0.6 + Math.random() * 1.5,
        drift: Math.random() * 0.8 - 0.4,
        phase: Math.random() * Math.PI * 2
    };
}

for (let i = 0; i < 110; i++) {
    flakes.push(createFlake(true));
}

/* QORNI CHIZISH */
function drawSnowGround() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    const ground = height - snowLevel;

    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, ground);

    for (let x = 0; x <= width; x += 8) {
        const curve = Math.sin(x * 0.025) * 3;
        ctx.lineTo(x, ground + curve);
    }

    ctx.lineTo(width, height);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(
        0,
        ground,
        0,
        height
    );

    gradient.addColorStop(0, "#ffffff");
    gradient.addColorStop(0.5, "#e9f7ff");
    gradient.addColorStop(1, "#b9d9ed");

    ctx.fillStyle = gradient;
    ctx.shadowColor = "#d9f4ff";
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
}

/* QOR PARChALARINI HARAKATLANTIRISH */
function animateSnow() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.clearRect(0, 0, width, height);

    flakes.forEach(flake => {
        flake.phase += 0.015;

        flake.y += flake.speed;
        flake.x += flake.drift + Math.sin(flake.phase) * 0.35;

        // Qor parchasi ko‘rinishi
        ctx.beginPath();

        ctx.arc(
            flake.x,
            flake.y,
            flake.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(255,255,255,0.9)";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#ffffff";
        ctx.fill();
        ctx.shadowBlur = 0;

        // Qor pastga yetganda yig‘iladi
        if (flake.y >= height - snowLevel) {
            snowLevel = Math.min(snowLevel + 0.025, 100);

            Object.assign(flake, createFlake());
        }

        // Ekran chetidan chiqib ketmasligi
        if (flake.x < 0) flake.x = width;
        if (flake.x > width) flake.x = 0;
    });

    drawSnowGround();

    requestAnimationFrame(animateSnow);
}

animateSnow();

/* QOR ODAM YASASH */
const snowmanButton = document.getElementById("snowman-btn");
const snowman = document.getElementById("snowman");

snowmanButton.addEventListener("click", () => {
    snowman.classList.remove("hidden");

    snowmanButton.textContent = "☃️ Qor odam tayyor!";
});

/* BOSHLASH */
renderProducts();
renderCart();
