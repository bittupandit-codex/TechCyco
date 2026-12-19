// MOBILE MENU
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("show");
    menuBtn.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    menuBtn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("show");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        menuBtn.setAttribute("aria-expanded", "false");
    });
});

// AUTOMATIC BANNER SLIDER
const slides = document.querySelectorAll(".banner-slide");
const dotsContainer = document.getElementById("bannerDots");
let currentSlide = 0;
let bannerTimer;

slides.forEach((slide, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Show banner ${index + 1}`);
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => showSlide(index));
    dotsContainer.appendChild(dot);
});

const dots = dotsContainer.querySelectorAll("button");

function showSlide(index) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
    resetBannerTimer();
}

function resetBannerTimer() {
    clearInterval(bannerTimer);
    bannerTimer = setInterval(() => showSlide(currentSlide + 1), 5000);
}

document.getElementById("nextBanner").addEventListener("click", () => {
    showSlide(currentSlide + 1);
});
document.getElementById("prevBanner").addEventListener("click", () => {
    showSlide(currentSlide - 1);
});
resetBannerTimer();

// PRODUCT DATA
// Replace each link "#" with the correct affiliate product URL before publishing.
const products = [
    {  /* Laptop Aspire 14 */
        name: "Acer Aspire 14 (AS14-39) Laptop – AMD Ryzen 3 3200U, 8GB RAM, 512GB SSD",
        image: "indexImg/Acer Aspire 14 Product Showcase.png",
        price: "39990", oldPrice: "49480", discount: "53%", rating: "3.2", link: "Mainfolder/AlltypeLaptop/Aceralltype/Acer14/aspire14.html"
    },
    {  /* Dell Laptop */
        name: "Dell 14 D14260 AI PC Laptop (Intel Core Ultra 5 225U)",
        image: "Mainfolder/AlltypeLaptop/Aceralltype/DellLaptop –IntelCoreUltra5Processor(Windows11Home)/Dell Laptop Featuring Diwali Diya Display.png",
        price: "84990", oldPrice: "114828", discount: "26%", rating: "4.8", link: "Mainfolder/AlltypeLaptop/Aceralltype/DellLaptop –IntelCoreUltra5Processor(Windows11Home)/index.html"
    },
    { /*Mainfolder/AlltypeLaptop/Aceralltype/HP_Victus_Gaming_Laptop_(Intel_Core_i5_NVIDIA_GeForce_RTX_4050_6GB)*/
        name: "HP Victus 15-fa2375TX Gaming Laptop (Intel Core i5 13th Gen 13420H, RTX 4050 6GB).",
        image: "indexImg/Victus Gaming Laptop Product Showcase.png",
        price: "116990", oldPrice: "165874", discount: "29%", rating: "4.5", link: "Mainfolder/AlltypeLaptop/Aceralltype/HP_Victus_Gaming_Laptop_(Intel_Core_i5_NVIDIA_GeForce_RTX_4050_6GB)/index.html"
    },
    { /*Mainfolder/AlltypeLaptop/Aceralltype/ASUS_ExpertBook_P3_(P3606)*/
        name: " ASUS ExpertBook P3 (P3606) AI PC Laptop, Intel Core 5 Series 3 320, 16GB DDR5 RAM, 512GB SSD, 16-inch WUXGA Display, Windows 11 Home, MS Office 2024, Misty Grey",
        image: "indexImg/ASUS ExpertBook P3 Business Laptop.png",
        price: "87990", oldPrice: "173990", discount: "49%", rating: "4.4", link: "Mainfolder/AlltypeLaptop/Aceralltype/ASUS_ExpertBook_P3_(P3606)/index.html"
    },
    
{
    name: "Apple MacBook Air 15-inch (2026) Laptop with M5 Chip, 24GB Unified Memory, 1TB SSD, 15.3-inch Liquid Retina Display – Sky Blue",
    image: "Index-images/Sleek Laptop with Abstract Blue Display.png",
    price: "161900",
    oldPrice: "179900",
    discount: "10%",
    rating: "4.6",
    link: "Mainfolder/AlltypeLaptop/Apple 2026 MacBook Air 15-inch with M5 Chip – Sky Blue/index.html"
},

    {
        name: "Modern Home Decorative Table Lamp",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
        price: "899", oldPrice: "1799", discount: "50%", rating: "4.5", link: "#"
    },
    {
        name: "Stylish Women's Handbag For Everyday Use",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
        price: "699", oldPrice: "1499", discount: "53%", rating: "4.2", link: "#"
    },
    {
        name: "Wireless Portable Bluetooth Speaker",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
        price: "1199", oldPrice: "2299", discount: "48%", rating: "4.5", link: "#"
    }
];

// DISPLAY PRODUCTS
const productGrid = document.getElementById("productGrid");
const noResults = document.getElementById("noResults");

function displayProducts(productList) {
    productGrid.innerHTML = "";

    if (productList.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    productList.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img class="product-image"
                 src="${product.image}"
                 alt="${product.name}"
                 loading="lazy">

            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="rating">★★★★☆ <span>(${product.rating})</span></div>

                <div class="price">
                    <span class="current-price">₹${Number(product.price).toLocaleString("en-IN")}</span>
                    <span class="old-price">₹${Number(product.oldPrice).toLocaleString("en-IN")}</span>
                    <span class="discount">-${product.discount}</span>
                </div>

                <a href="${product.link}" class="offer-btn" target="_blank" rel="nofollow sponsored noopener">
                    Check Offer
                </a>
            </div>
        `;

        productGrid.appendChild(card);
    });
}

displayProducts(products);

// PRODUCT SEARCH
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchProducts() {
    const searchValue = searchInput.value.toLowerCase().trim();
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );
    displayProducts(filteredProducts);
}

searchBtn.addEventListener("click", searchProducts);
searchInput.addEventListener("input", searchProducts);
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") searchProducts();
});
