/* =========================================
   BLOODLINE.WEARS - PRODUCT FUNCTIONALITY
========================================= */

// 1. GET MODAL ELEMENTS

const overlay = document.getElementById("quickViewOverlay");
const closeButton = document.getElementById("closeQuickView");

const mainImage = document.getElementById("quickViewMainImage");
const thumbnails = document.getElementById("quickViewThumbnails");

const productName = document.getElementById("quickViewName");
const productPrice = document.getElementById("quickViewPrice");
const productCategory = document.getElementById("quickViewCategory");

const productDescription = document.getElementById("quickViewDescription");
const productStory = document.getElementById("quickViewStory");
const productFabric = document.getElementById("quickViewFabric");

const wishlistButton = document.getElementById("addToWishlist");
const cartButton = document.getElementById("addToCart");

let currentProduct = null;


// 2. PRODUCT INFORMATION

const productInformation = {

    //Oversized Collection

    "doom edition": {
        description: "A golden-yellow oversized tee featuring a bold Doctor Doom graphic.",
        story: "Inspired by Marvel's Doctor Doom, symbolizing power, ambition and dominance.",
        fabric: "Soft cotton-blend oversized tee with detailed 3D-style artwork."
    },

    "anime edition": {
        description: "A statement piece inspired by anime culture, designed for those who carry their interests with confidence.",
        story: "Some designs are more than graphics. They represent the characters, stories and energy that stay with you.",
        fabric: "Comfortable cotton-blend fabric with a distinctive graphic finish."
    },

    "signature harrypotter-blue edition": {
        description: "A distinctive oversized piece inspired by the magical world of Harry Potter.",
        story: "A tribute to a world of imagination, mystery and unforgettable adventures.",
        fabric: "Soft, breathable cotton-blend fabric with a statement graphic."
    },

    "signature harrypotter edition": {
        description: "A relaxed streetwear essential featuring a design inspired by the Harry Potter universe.",
        story: "For those who know that some stories never lose their magic.",
        fabric: "Comfortable cotton-blend fabric with a graphic-focused finish."
    },

    "formula 1": {
        description: "A motorsport-inspired streetwear piece for those who live for speed, precision and performance.",
        story: "Inspired by the intensity of racing, where every second and every detail matters.",
        fabric: "Comfortable cotton-blend fabric with a sporty graphic finish."
    },

    "the king": {
        description: "A minimal statement piece with a bold identity and an effortless streetwear attitude.",
        story: "Confidence doesn't need an introduction. Sometimes, the presence says everything.",
        fabric: "Soft, breathable cotton-blend fabric for everyday comfort."
    },


    //Polos collection

    "imperial ember": {
        description: "A polo designed to bring a refined touch to everyday streetwear.",
        story: "A balance of classic styling and a confident modern identity.",
        fabric: "Comfortable polo fabric with a clean, structured appearance."
    },

    "premium wear polo": {
        description: "A Retro Half-Zip Pullover blending vintage elegance with a refined modern silhouette.",
        story: "Inspired by timeless heritage, crafted for understated distinction.",
        fabric: "Premium textured fabric with a soft feel and structured finish."
    },

    "the nobel": {
        description: "A versatile polo that brings a clean and composed look to your wardrobe.",
        story: "Understated style. Lasting presence.",
        fabric: "Comfortable polo fabric suitable for everyday wear."
    },

    "v-max": {
        description: "A contemporary polo with a confident and sporty identity.",
        story: "Inspired by movement, energy and the mindset of always pushing forward.",
        fabric: "Comfortable polo fabric with a clean finish."
    },

    "wild bloom": {
        description: "A distinctive polo combining a relaxed feel with expressive design.",
        story: "A reminder that individuality is always worth expressing.",
        fabric: "Comfortable polo fabric with a distinctive design finish."
    },

    //Jackets collection

    "rosso corsa": {
        description: "For those who never settle for second.",
        story: "Inspired by the spirit of Scuderia Ferrari, where heritage meets speed and every turn tells a story.",
        fabric: "Premium faux leather exterior with a soft inner lining, quilted shoulder detailing and durable metal zippers."
    },

    "joyboy": {
        description: "A crimson statement jacket featuring bold Gear 5 Luffy artwork, vintage Japanese-inspired graphics and striking flame details.",
        story: "Inspired by Joyboy, the legendary symbol of freedom, laughter and rebellion. A tribute to the spirit of living without limits.",
        fabric: "Comfortable jacket fabric with a distinctive design finish."
    },

    "premium jacket": {
        description: "A distressed denim jacket featuring bold red and ivory abstract flame-inspired artwork.",
        story: "Inspired by rebellion and self-expression, made for those who refuse to blend in.",
        fabric: "Premium denim with a rugged texture and artistic distressed finish."
    },

    "the nine tails": {
        description: "A bomber jacket featuring intricate wave artwork and a bold red sun motif.",
        story: "Inspired by the beauty of Japanese art, where tradition meets fearless individuality.",
        fabric: "Premium satin-finish fabric with a smooth feel and structured silhouette."
    }
};


// 3. DEFAULT PRODUCT DETAILS BY CATEGORY

function getDefaultInformation(category) {

    const details = {

        oversized: {
            description: "An easygoing oversized essential made for everyday comfort and effortless styling.",
            story: "Your style speaks before you do. Keep it authentic, keep it yours.",
            fabric: "Soft, breathable cotton-blend fabric with a relaxed fit."
        },

        jackets: {
            description: "A statement outerwear piece designed to add character to your everyday look.",
            story: "Made for those who don't need to follow the crowd to stand out.",
            fabric: "Structured outerwear fabric with a distinctive finish."
        },

        polos: {
            description: "A versatile polo that brings together everyday comfort and a refined appearance.",
            story: "Classic style, carried with a modern attitude.",
            fabric: "Comfortable polo fabric with a clean finish."
        },

        shirts: {
            description: "An everyday shirt designed for a relaxed yet put-together appearance.",
            story: "Simple choices. Strong presence.",
            fabric: "Comfortable shirt fabric suitable for everyday styling."
        }

    };

    return details[category] || {
        description: "Discover a distinctive piece from the Bloodline.wears collection.",
        story: "Wear your identity. Carry your presence.",
        fabric: "Comfortable fabric selected for everyday wear."
    };

}


// 4. GET PRODUCT INFORMATION FROM A CARD

function getProductData(card) {

    const image = card.querySelector(".product-image img");
    const name = card.querySelector(".product-details h3");
    const price = card.querySelector(".product-details p");

    if (!image || !name || !price) return null;

    const section = card.closest(".collection-section");

    const category = section ? section.id.toLowerCase() : "oversized";

    const nameText = name.textContent.trim();
    const imagePath = image.getAttribute("src");
    const priceText = price.textContent.trim();

    const specificInfo =
        productInformation[nameText.toLowerCase()];

    const defaultInfo = getDefaultInformation(category);

    // Additional product images
    const productGalleries = {

        // Oversized Collection 

        "Drops/Oversized/doom.jpeg": [
            "Drops/Oversized/Dr.Doom/front.jpeg",
            "Drops/Oversized/Dr.Doom/back.jpeg",
            "Drops/Oversized/Dr.Doom/idol_front.jpeg",
            "Drops/Oversized/Dr.Doom/idol_back.jpeg"
        ],

        "Drops/Oversized/Luffy-Maroon.jpeg": [
            "Drops/Oversized/Luffy-Maroon/back.jpeg",
            "Drops/Oversized/Luffy-Maroon/front.jpeg",
            "Drops/Oversized/Luffy-Maroon/backdesign.jpeg"
        ],


        // Jackets Collection

        "Drops/Jackets/5th drop.jpeg": [
            "Drops/Jackets/RossoCorsa/front.jpeg",
            "Drops/Jackets/RossoCorsa/back.jpeg",
            "Drops/Jackets/RossoCorsa/idolfront.jpeg"
        ],
        "Drops/Jackets/4th drop.jpeg": [
            "Drops/Jackets/JoyBoy/front.jpeg",
            "Drops/Jackets/JoyBoy/front2.jpeg",
            "Drops/Jackets/JoyBoy/back.jpeg"
        ],
        "Drops/Jackets/3rd drop.jpeg": [
            "Drops/Jackets/Nine-Tails/Front.jpeg",
            "Drops/Jackets/Nine-Tails/Back.jpeg"
        ]
    };

    return {
        name: nameText,
        price: priceText,
        image: imagePath,
        category: category,
        description: specificInfo?.description || defaultInfo.description,
        story: specificInfo?.story || defaultInfo.story,
        fabric: specificInfo?.fabric || defaultInfo.fabric,
        images: productGalleries[imagePath] || [imagePath]
    };

}


// 5. OPEN QUICK VIEW

function openQuickView(product) {

    if (!product) return;

    currentProduct = product;

    productName.textContent = product.name;
    productPrice.textContent = product.price;

    productCategory.textContent = product.category;

    productDescription.textContent = product.description;
    productStory.textContent = product.story;
    productFabric.textContent = product.fabric;

    mainImage.src = product.image;
    mainImage.alt = product.name;

    thumbnails.innerHTML = "";

    product.images.forEach((image, index) => {

        const thumbnail = document.createElement("img");

        thumbnail.src = image;
        thumbnail.alt = product.name + " view " + (index + 1);

        if (index === 0) {
            thumbnail.classList.add("active");
        }

        thumbnail.addEventListener("click", () => {

            mainImage.src = image;
            
            // Restart the animation
            mainImage.classList.remove("image-change");
            void mainImage.offsetWidth;
            mainImage.classList.add("image-change");

            document.querySelectorAll(".product-thumbnails img")
                .forEach(img => img.classList.remove("active"));

            thumbnail.classList.add("active");

        });

        thumbnails.appendChild(thumbnail);

    });

    updateWishlistButton();

    overlay.classList.add("active");
    document.body.classList.add("quick-view-open");

}


// 6. CLOSE QUICK VIEW

function closeQuickView() {

    overlay.classList.remove("active");
    document.body.classList.remove("quick-view-open");

    currentProduct = null;

    const returnTo = new URLSearchParams(
        window.location.search
    ).get("returnTo");

    if (returnTo === "wishlist.html") {
        window.location.href = "wishlist.html";
    }

}

closeButton.addEventListener("click", closeQuickView);

overlay.addEventListener("click", function (event) {

    if (event.target === overlay) {
        closeQuickView();
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeQuickView();
    }

});


// 7. LOCAL STORAGE FUNCTIONS

function getSavedProducts(key) {

    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }

}

function saveProducts(key, products) {

    localStorage.setItem(key, JSON.stringify(products));

}

// UPDATE WISHLIST COUNT

function updateWishlistCount() {

    const countElement = document.getElementById("wishlistCount");

    if (!countElement) return;

    const wishlist = getSavedProducts("bloodlineWishlist");

    countElement.textContent = wishlist.length;

    countElement.classList.toggle(
        "has-items",
        wishlist.length > 0
    );

}


// 8. WISHLIST FUNCTIONALITY

function updateWishlistButton() {

    if (!currentProduct) return;

    const wishlist = getSavedProducts("bloodlineWishlist");

    const alreadySaved = wishlist.some(
        item => item.name === currentProduct.name
    );

    wishlistButton.textContent = alreadySaved
        ? "♥ Added to Wishlist"
        : "♡ Add to Wishlist";

}

function toggleWishlist(product) {

    const wishlist = getSavedProducts("bloodlineWishlist");

    const index = wishlist.findIndex(
        item => item.name === product.name
    );

    if (index !== -1) {

        wishlist.splice(index, 1);

        saveProducts("bloodlineWishlist", wishlist);

        showMessage("Removed from Wishlist");

    } else {

        wishlist.push(product);

        saveProducts("bloodlineWishlist", wishlist);

        showMessage("Added to Wishlist ♡");

    }

    updateWishlistCount();

}

wishlistButton.addEventListener("click", function () {

    if (!currentProduct) return;

    toggleWishlist(currentProduct);

    updateWishlistButton();

});


// 9. PRODUCT CARD WISHLIST BUTTONS

document.querySelectorAll(".wishlist-btn").forEach(button => {

    button.addEventListener("click", function (event) {

        event.stopPropagation();

        const card = button.closest(".product-card");

        const product = getProductData(card);

        if (!product) return;

        toggleWishlist(product);

        const wishlist = getSavedProducts("bloodlineWishlist");

        const isSaved = wishlist.some(
            item => item.name === product.name
        );

        button.textContent = isSaved ? "♥" : "♡";

    });

});


// 10. ADD TO CART

cartButton.addEventListener("click", function () {

    if (!currentProduct) return;

    const cart = getSavedProducts("bloodlineCart");

    const existingProduct = cart.find(
        item => item.name === currentProduct.name
    );

    if (existingProduct) {

        existingProduct.quantity += 1;

    } else {

        cart.push({
            ...currentProduct,
            quantity: 1
        });

    }

    saveProducts("bloodlineCart", cart);

    showMessage("Added to Cart 🛍");

});


// 11. CLICK ANY PRODUCT TO OPEN QUICK VIEW

document.querySelectorAll(".product-card").forEach(card => {

    card.addEventListener("click", function (event) {

        if (event.target.closest(".wishlist-btn")) return;

        if (event.target.closest("a")) return;

        const product = getProductData(card);

        openQuickView(product);

    });

});


// 12. SMALL NOTIFICATION MESSAGE

function showMessage(message) {

    let notification = document.getElementById("bloodlineNotification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "bloodlineNotification";

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.classList.add("show");

    clearTimeout(window.bloodlineToastTimer);

    window.bloodlineToastTimer = setTimeout(() => {

        notification.classList.remove("show");

    }, 2200);

}

// 13. OPEN QUICK VIEW FROM WISHLIST PAGE

const wishlistProductName =
    new URLSearchParams(window.location.search).get("quickView");

if (wishlistProductName) {

    const matchingCard = [...document.querySelectorAll(".product-card")]
        .find(card => {
            const name = card.querySelector(".product-details h3");

            return name &&
                name.textContent.trim() === wishlistProductName;
        });

    if (matchingCard) {

        const product = getProductData(matchingCard);

        openQuickView(product);

    } else {

        showMessage("Product not found in collection");

    }

}

updateWishlistCount();