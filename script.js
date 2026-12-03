// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", function () {

    mobileMenu.classList.toggle("show");

    if (mobileMenu.classList.contains("show")) {
        menuBtn.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    }

});

document.querySelectorAll(".mobile-menu a").forEach(link => {

    link.addEventListener("click", function () {

        mobileMenu.classList.remove("show");
        menuBtn.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


// AUTOMATIC MOVING BANNER

const slides = document.querySelectorAll(".banner-slide");
const dotsContainer = document.getElementById("bannerDots");

let currentSlide = 0;
let bannerTimer;

slides.forEach((slide, index) => {

    const dot = document.createElement("button");

    if (index === 0) {
        dot.classList.add("active");
    }

    dot.addEventListener("click", function () {
        showSlide(index);
    });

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

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function resetBannerTimer() {

    clearInterval(bannerTimer);

    bannerTimer = setInterval(function () {
        showSlide(currentSlide + 1);
    }, 4000);

}

document.getElementById("nextBanner").addEventListener("click", nextSlide);

document.getElementById("prevBanner").addEventListener("click", prevSlide);

resetBannerTimer();


// PRODUCT DATA

const products = [

    {
        name: "Portable USB Charger Secret Storage Box with Hidden Compartment",
        image: "https://images.unsplash.com/photo-1609592806596-b43bada6f4c5?auto=format&fit=crop&w=700&q=85",
        price: "3094",
        oldPrice: "4948",
        discount: "38%",
        rating: "3.2",
        link: "#"
    },

    {
        name: "Remote Control Stunt Car 4WD 360 Degree Rotating High Speed",
        image: "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?auto=format&fit=crop&w=700&q=85",
        price: "990",
        oldPrice: "2499",
        discount: "60%",
        rating: "4.6",
        link: "#"
    },

    {
        name: "Modern Stylish Men's Fashion Watch",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
        price: "799",
        oldPrice: "1499",
        discount: "47%",
        rating: "4.5",
        link: "#"
    },

    {
        name: "Wireless Bluetooth Headphones With Premium Sound",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
        price: "1299",
        oldPrice: "2499",
        discount: "48%",
        rating: "4.4",
        link: "#"
    },

    {
        name: "Stylish Sunglasses For Men And Women",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
        price: "499",
        oldPrice: "999",
        discount: "50%",
        rating: "4.3",
        link: "#"
    },

    {
        name: "Modern Home Decorative Table Lamp",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=85",
        price: "899",
        oldPrice: "1799",
        discount: "50%",
        rating: "4.5",
        link: "#"
    },

    {
        name: "Stylish Women's Handbag For Everyday Use",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
        price: "699",
        oldPrice: "1499",
        discount: "53%",
        rating: "4.2",
        link: "#"
    },

    {
        name: "Wireless Portable Bluetooth Speaker",
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
        price: "1199",
        oldPrice: "2299",
        discount: "48%",
        rating: "4.5",
        link: "#"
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

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img
                class="product-image"
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <div class="rating">
                    ★★★★☆
                    <span>(${product.rating})</span>
                </div>

                <div class="price">

                    <span class="current-price">
                        ₹${Number(product.price).toLocaleString("en-IN")}
                    </span>

                    <span class="old-price">
                        ₹${Number(product.oldPrice).toLocaleString("en-IN")}
                    </span>

                    <span class="discount">
                        -${product.discount}
                    </span>

                </div>

                <a href="${product.link}" class="offer-btn">
                    Check Offer
                </a>

            </div>

        `;

        productGrid.appendChild(card);

    });

}


// INITIAL PRODUCTS

displayProducts(products);


// PRODUCT SEARCH

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

function searchProducts() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        return product.name.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);

}

searchBtn.addEventListener("click", searchProducts);

searchInput.addEventListener("input", searchProducts);

searchInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchProducts();
    }

});