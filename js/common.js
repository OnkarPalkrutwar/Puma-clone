let announcements = [
    "EXTRA 5% OFF AND FREE SHIPPING ON ALL ONLINE PAYMENTS*",
    "FREE RETURNS AND EXCHANGES",
    "SOLVE YOUR QUERIES FASTER! SEND US A 'HI' ON WHATSAPP AT 8792968173",
    "⚡️ 1-DAY EXPRESS DELIVERY IN BANGALORE, DELHI NCR & KOLKATA! *TnC Applied",
    "🚚 2-DAY DELIVERY IN MUMBAI, PUNE, HYDERABAD, CHENNAI, CHANDIGARH & LUCKNOW!"
];

let index = 0;

setInterval(function () {

    $("#header-text").fadeOut(500, function () {

        index++;

        if (index >= announcements.length) {
            index = 0;
        }

        $(this).text(announcements[index]).fadeIn(500);

    });

}, 3000);

$("#openSearch").click(function () {

    $("#searchOverlay").slideDown(250);

});

$("#closeSearch").click(function () {

    $("#searchOverlay").slideUp(250);

});



$("#searchInput").on("input", function () {

    if ($(this).val().trim() !== "") {
        $("#clearBtn").show();
    }
    else {
        $("#clearBtn").hide();
    }

});

$("#clearBtn").click(function () {

    $("#searchInput").val("");

    $(this).hide();

    $("#searchInput").focus();

});
let hideTimer;
const menus = {

    new: `
<div class="row">

    <div class="col-md-2">
        <p>Men's New Arrivals</p>
        <p>Women's New Arrivals</p>
        <p>Kid's New Arrivals</p>
        <p>PUMA x SUPERKICKS</p>
    </div>

    <div class="col-md-2">
        <p>PUMA x RCB</p>
        <p>NITRO ⚡</p>
        <p>Ballet Flats</p>
        <p>Run Clubs</p>
    </div>

</div>
`,

    sports: `
<div class="row">

    <div class="col">
        <h5>Running</h5>
        <p>Running Store</p>
        <p>NITRO™ ⚡</p>
        <p>Road Running</p>
        <p>Race Day</p>
        <p>Trail Running</p>
        <p>Track & Field</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

    <div class="col">
        <h5>Training</h5>
        <p>Gym Wear</p>
        <p>PUMA x HYROX</p>
        <p>Shoes</p>
        <p>Gym Bags & Accessories</p>
        <p>Training Store</p>
        <p>Yoga</p>
    </div>

    <div class="col">
        <h5>Football</h5>
        <p>Bengaluru FC</p>
        <p>Manchester City FC</p>
        <p>Portugal</p>
        <p>AC Milan</p>
        <p>BVB</p>
        <p>Mumbai City FC</p>
        <p>Turf Trainers</p>
        <p>Football Store</p>
    </div>

    <div class="col">
        <h5>Cricket</h5>
        <p>PUMA x RCB</p>
        <p>PUMA x Delhi Capitals</p>
        <p>Cricket Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
        <p>Cricket Store</p>
    </div>

    <div class="col">
        <h5>Basketball</h5>
        <p>Shoes</p>
        <p>Clothing</p>
    </div>

    <div class="col">
        <h5>Badminton</h5>
        <p>Non-Marking Shoes</p>
        <p>Badminton Clothing</p>
    </div>

</div>
`,

    men: `
<div class="row">

    <div class="col">
        <p style="color:#A78B55;font-weight:bold;">New & Trending</p>
        <p style="color:#d14c1f;font-weight:bold;">Sale</p>
    </div>

    <div class="col">
        <h5>Highlights</h5>
        <p>PUMA x RCB</p>
        <p>Classics</p>
        <p>Fade Nitro</p>
        <p>Speedcat</p>
        <p>Palermo</p>
        <p>NITRO™</p>
    </div>

    <div class="col">
        <h5>Shoes</h5>
        <p>Sneakers</p>
        <p>Running</p>
        <p>Motorsport</p>
        <p>Walking</p>
        <p>Training & Gym</p>
        <p>Football</p>
        <p>Cricket</p>
        <p>Basketball</p>
    </div>

    <div class="col">
        <h5>Clothing</h5>
        <p>T-Shirts & Jerseys</p>
        <p>Pants & Joggers</p>
        <p>Jackets</p>
        <p>Sweatshirts</p>
        <p>Shorts</p>
        <p>Tracksuits</p>
    </div>

    <div class="col">
        <h5>Accessories</h5>
        <p>Bags & Backpacks</p>
        <p>Caps & Beanies</p>
        <p>Wallets</p>
        <p>Socks</p>
        <p>Water Bottles</p>
    </div>

    <div class="col">
        <h5>Sports</h5>
        <p>Running</p>
        <p>Training & Gym</p>
        <p>Football</p>
        <p>Cricket</p>
        <p>Basketball</p>
        <p>Badminton</p>
    </div>

</div>
`,

    women: `
<div class="row">

    <div class="col">
        <p style="color:#A78B55;font-weight:bold;">New & Trending</p>
        <p style="color:#d14c1f;font-weight:bold;">Sale</p>
    </div>

    <div class="col">
        <h5>Highlights</h5>
        <p>Ballet Flats</p>
        <p>Classics</p>
        <p>Fade Nitro</p>
        <p>Speedcat</p>
        <p>Palermo</p>
        <p>NITRO™</p>
    </div>

    <div class="col">
        <h5>Shoes</h5>
        <p>Sneakers</p>
        <p>Running</p>
        <p>Sandals & Slides</p>
        <p>Walking</p>
        <p>Training & Gym</p>
        <p>Ballerinas</p>
    </div>

    <div class="col">
        <h5>Clothing</h5>
        <p>T-Shirts & Tops</p>
        <p>Jackets</p>
        <p>Sweatshirts</p>
        <p>Pants & Tights</p>
        <p>Sports Bras</p>
        <p>Dresses & Skirts</p>
    </div>

    <div class="col">
        <h5>Accessories</h5>
        <p>Bags</p>
        <p>Backpacks</p>
        <p>Caps</p>
        <p>Wallets</p>
        <p>Socks</p>
    </div>

    <div class="col">
        <h5>Sports</h5>
        <p>Running</p>
        <p>Training</p>
        <p>Yoga</p>
        <p>Badminton</p>
        <p>Basketball</p>
    </div>

</div>
`,

    motorsport: `
<div class="row">

    <div class="col-md-2">
        <p>Motorsport Store</p>
        <p>Scuderia Ferrari</p>
        <p>BMW M Motorsport</p>
        <p>McLAREN</p>
    </div>

    <div class="col-md-2">
        <p>FORMULA 1</p>
        <p>Aston Martin Aramco F1 Team</p>
        <p>Porsche Legacy</p>
        <p>Porsche Design</p>
    </div>

    <div class="col-md-2">
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

</div>
`,

    lifestyle: `
<div class="row">

    <div class="col-md-2">
        <p class="featured-link">Sneaker Store</p>
        <p class="featured-link">Travel Store</p>
        <p class="featured-link">Elevated Essentials</p>
        <p class="featured-link">Urban Utility</p>
        <p class="featured-link">Speedcat Style Guide</p>
        <p class="featured-link">Shoes</p>
        <p class="featured-link">Clothing</p>
        <p class="featured-link">Sneaker Finder</p>
    </div>

    <div class="col-md-3">
        <h5>Icons</h5>
        <p>Classics</p>
        <p>Speedcat</p>
        <p>Palermo</p>
        <p>Suede</p>
    </div>

    <div class="col-md-4">
        <h5>Collaborations</h5>
        <p>PUMA x AHLUWALIA</p>
        <p>PUMA x SUPERKICKS</p>
        <p>PUMA x POKEMON</p>
        <p>PUMA x J.L-A.L</p>
        <p>FENTY x PUMA</p>
        <p>PUMA x GABBY'S DOLLHOUSE</p>
        <p>A$AP ROCKY x PUMA</p> 
    </div>

</div>
`,

    kids: `
<div class="row">

    <div class="col">
        <p class="featured-link">New & Trending</p>
        <p style="color:#d14c1f;font-weight:bold;">Sale</p>
        <p class="featured-link">School Store</p>
        <p class="featured-link">PUMA x PAW</p>
        <p class="featured-link">PATROL</p>
        <p class="featured-link">PUMA x GABY'S</p>
        <p class="featured-link">DOLLHOUSE</p>
    </div>

    <div class="col">
        <h5>Shop by Age</h5>
        <p>Babies & Toddlers</p>
        <p>Little Kids</p>
        <p>Big Kids & Youth</p>
    </div>

    <div class="col">
        <h5>Shoes</h5>
        <p>Sneakers</p>
        <p>Sports Shoes</p>
        <p>Sandals & Slides</p>
    </div>

    <div class="col">
        <h5>Clothing</h5>
        <p>T-Shirts</p>
        <p>Pants & Shorts</p>
        <p>Sweatshirts</p>
    </div>  
</div>
`,

    sale: `
<div class="row">

    <div class="col-md-2">
        <p>Gymwear Under ₹2000</p>
        <p>Sneakers Under ₹3000</p>
        <p>Running Shoes Under ₹3000</p>
    </div>

    <div class="col-md-2">
        <h5>Men's Sale</h5>
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

    <div class="col-md-2">
        <h5>Women's Sale</h5>
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

    <div class="col-md-2">
        <h5>Kid's Sale</h5>
        <p>Shoes</p>
        <p>Clothing</p>
        <p>Accessories</p>
    </div>

</div>
`
};

const mobileCategories = [
    { title: "New", key: "new" },
    { title: "Sports", key: "sports" },
    { title: "Men", key: "men" },
    { title: "Women", key: "women" },
    { title: "Motorsport", key: "motorsport" },
    { title: "Lifestyle", key: "lifestyle" },
    { title: "Kids", key: "kids" },
    { title: "Sale", key: "sale" }
];
function showMenu(menuKey, element) {

    clearTimeout(hideTimer);

    $(".nav-link")
        .removeClass("active-menu");

    $(element)
        .addClass("active-menu");

    $("#megaMenu")
        .html(menus[menuKey])
        .stop()
        .slideDown(150);
}
$("#newLink").mouseenter(function () {
    showMenu("new", this);
});

$("#sportsLink").mouseenter(function () {
    showMenu("sports", this);
});

$("#menLink").mouseenter(function () {
    showMenu("men", this);
});

$("#womenLink").mouseenter(function () {
    showMenu("women", this);
});

$("#motorsportLink").mouseenter(function () {
    showMenu("motorsport", this);
});

$("#lifestyleLink").mouseenter(function () {
    showMenu("lifestyle", this);
});

$("#kidsLink").mouseenter(function () {
    showMenu("kids", this);
});

$("#saleLink").mouseenter(function () {
    showMenu("sale", this);
});

$("#megaMenu").mouseenter(function () {

    clearTimeout(hideTimer);

});

$("#menuWrapper").mouseleave(function () {

    $("#megaMenu")
        .stop()
        .slideUp(150);

    $(".nav-link")
        .removeClass("active-menu");

});



$("#userIcon").click(function () {

    $("#userDropdown").toggle();

});

$(document).click(function (e) {

    if (
        !$(e.target).closest("#userIcon").length &&
        !$(e.target).closest("#userDropdown").length
    ) {
        $("#userDropdown").hide();
    }

});



// Mobile and Tablet Responsive
$("#mobileSearch").click(function () {

    $("#searchOverlay").fadeIn();

});

$("#mobileUserIcon").click(function (e) {

    e.preventDefault();

    $("#mobileUserDropdown").toggle();

});

$(document).click(function (e) {

    if (
        !$(e.target).closest("#mobileUserIcon").length &&
        !$(e.target).closest("#mobileUserDropdown").length
    ) {
        $("#mobileUserDropdown").hide();
    }

});


function buildMobileMenu() {

    let html = "";

    mobileCategories.forEach(item => {

        html += `
        <div
            class="mobile-menu-item"
            data-menu="${item.key}"
        >
            <span>${item.title}</span>
            <i class="bi bi-chevron-right"></i>
        </div>
        `;
    });

    $("#mobileMainMenu").html(html);
}


$("#menuBtn").click(function () {

    buildMobileMenu();

    $("#mobileSubMenu")
        .hide()
        .html("");

    $("#mobileMainMenu").show();

    $("#mobileMenuOverlay").fadeIn();

});

$(document).on(
    "click",
    ".mobile-menu-item",
    function () {

        const key =
            $(this).data("menu");

        const title = $(this).find("span").text();

        const page = `${key}.html`;

        $("#mobileSubMenu").html(`
            <div class="mobile-back-row">

                <div class="mobile-back">
                    <i class="bi bi-chevron-left"></i>
                </div>

                <a href="${page}" class="mobile-menu-heading">
                    ${title}
                </a>

            </div>

            ${menus[key]}
        `);

        $("#mobileMainMenu").hide();

        $("#mobileSubMenu").show();

    }
);

$(document).on(
    "click",
    ".mobile-back",
    function () {

        $("#mobileSubMenu").hide();

        $("#mobileMainMenu").show();

    }
);

$("#closeMobileMenu").click(function () {

    $("#mobileMenuOverlay").fadeOut();

});


$(document).on("click", ".footer-head", function () {

    const body = $(this).next(".footer-body");

    $(".footer-body")
        .not(body)
        .stop(true, true)
        .slideUp(250);

    $(".footer-head")
        .not(this)
        .removeClass("active");

    body.stop(true, true).slideToggle(250);

    $(this).toggleClass("active");

});

$(document).on("click", ".login-btn", function () {
    window.location.href = "login.html";
});

$(document).on("click", "#userDropdown li:contains('My Account'), #mobileUserDropdown li:contains('My Account'), .footer-links li:contains('My Account'), .footer-body p:contains('My Account')", function () {
    window.location.href = "login.html";
});

/* ==========================================================================
   PUMA E-COMMERCE CORE LOGIC (Product Detail Modal, Cart & Wishlist)
   ========================================================================== */

// LocalStorage Helper Functions
function getPumaCart() {
    try {
        return JSON.parse(localStorage.getItem("puma_cart")) || [];
    } catch (e) {
        return [];
    }
}

function savePumaCart(cart) {
    localStorage.setItem("puma_cart", JSON.stringify(cart));
}

function getPumaWishlist() {
    try {
        return JSON.parse(localStorage.getItem("puma_wishlist")) || [];
    } catch (e) {
        return [];
    }
}

function savePumaWishlist(wishlist) {
    localStorage.setItem("puma_wishlist", JSON.stringify(wishlist));
}

// Update Header Badge Counters
function updateHeaderBadges() {
    const cart = getPumaCart();
    const wishlist = getPumaWishlist();

    const totalCartCount = cart.reduce((sum, item) => sum + (parseInt(item.qty) || 1), 0);
    const wishlistCount = wishlist.length;

    // Cart Badges
    $('a[href="cart.html"]').each(function () {
        let badge = $(this).find(".cart-badge");
        if (badge.length === 0) {
            $(this).addClass("position-relative");
            $(this).append('<span class="cart-badge badge bg-danger rounded-pill nav-badge">0</span>');
            badge = $(this).find(".cart-badge");
        }
        badge.text(totalCartCount);
        if (totalCartCount > 0) {
            badge.show();
        } else {
            badge.hide();
        }
    });

    // Wishlist Badges
    $('a[href="wishlist.html"], #userDropdown li:contains("Wishlist"), #mobileUserDropdown li:contains("Wishlist")').each(function () {
        if ($(this).is("a")) {
            let badge = $(this).find(".wishlist-badge");
            if (badge.length === 0) {
                $(this).addClass("position-relative");
                $(this).append('<span class="wishlist-badge badge bg-danger rounded-pill nav-badge">0</span>');
                badge = $(this).find(".wishlist-badge");
            }
            badge.text(wishlistCount);
            if (wishlistCount > 0) {
                badge.show();
            } else {
                badge.hide();
            }
        }
    });
}

// Ensure Modal and Toast Containers Exist in DOM
function ensureProductModalAndToastExists() {
    if ($("#productDetailModal").length === 0) {
        const modalHtml = `
        <div class="modal fade" id="productDetailModal" tabindex="-1" aria-labelledby="productDetailModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="productDetailModalLabel">PUMA Official Store</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body">
                        <div class="row g-4">
                            <div class="col-md-6">
                                <div class="pmodal-img-container">
                                    <img id="pmodalImage" src="" alt="Product Image" class="pmodal-img">
                                </div>
                            </div>
                            <div class="col-md-6">
                                <div class="pmodal-brand">PUMA Performance & Lifestyle</div>
                                <h2 class="pmodal-title" id="pmodalTitle">Product Title</h2>
                                <div class="pmodal-price-box">
                                    <span class="pmodal-price" id="pmodalPrice">₹0</span>
                                    <span class="pmodal-old-price" id="pmodalOldPrice"></span>
                                    <span class="pmodal-badge" id="pmodalBadge">Best Seller</span>
                                </div>
                                <hr>
                                <div class="size-section-title">SELECT SIZE (UK):</div>
                                <div class="size-pills-container" id="pmodalSizes">
                                    <div class="size-pill active">UK 6</div>
                                    <div class="size-pill">UK 7</div>
                                    <div class="size-pill">UK 8</div>
                                    <div class="size-pill">UK 9</div>
                                    <div class="size-pill">UK 10</div>
                                </div>
                                <div class="size-section-title">QUANTITY:</div>
                                <div class="qty-control-box mb-4">
                                    <button class="qty-btn" id="pmodalQtyDec">-</button>
                                    <input type="text" class="qty-input" id="pmodalQtyInput" value="1" readonly>
                                    <button class="qty-btn" id="pmodalQtyInc">+</button>
                                </div>
                                <div class="d-flex flex-column gap-2">
                                    <button class="btn-puma-dark" id="pmodalAddToCart">
                                        <i class="bi bi-cart3 me-2"></i> ADD TO CART
                                    </button>
                                    <button class="btn-puma-outline" id="pmodalAddToWishlist">
                                        <i class="bi bi-heart me-2"></i> ADD TO WISHLIST
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
        $("body").append(modalHtml);
    }

    if ($("#pumaToastContainer").length === 0) {
        $("body").append('<div id="pumaToastContainer"></div>');
    }
}

// Show Toast Notification
function showToast(message, iconClass = "bi-check-circle-fill") {
    ensureProductModalAndToastExists();
    const toastId = "toast_" + Date.now();
    const toastHtml = `
        <div id="${toastId}" class="puma-toast">
            <i class="bi ${iconClass}"></i>
            <span>${message}</span>
        </div>
    `;
    $("#pumaToastContainer").append(toastHtml);
    const $toast = $("#" + toastId);

    setTimeout(() => {
        $toast.addClass("show");
    }, 50);

    setTimeout(() => {
        $toast.removeClass("show");
        setTimeout(() => {
            $toast.remove();
        }, 300);
    }, 2500);
}

// Extract Product Data from Clicked Card
function extractProductData(element) {
    const $el = $(element);

    let title = $el.find("h3, h6, h4, h5, .product-title, .shoe-name, .motorsport-title, p").first().text().trim();
    if (!title && $el.is("li")) {
        title = "PUMA " + $el.text().trim();
    }
    if (!title) {
        title = "PUMA Classic Sportswear";
    }

    let imgSrc = $el.find("img").attr("src");
    if (!imgSrc) {
        imgSrc = "Assets/Imgs/GalaxisShoes.avif";
    }

    let priceText = $el.find(".price, .new-price, span:contains('₹')").first().text().trim();
    if (!priceText || !priceText.includes("₹")) {
        priceText = "₹4,999";
    }

    let oldPriceText = $el.find(".old-price").first().text().trim();
    if (!oldPriceText) {
        oldPriceText = "";
    }

    let colorsText = $el.find(".product-colors").first().text().trim() || "Multi-Color";

    return {
        title: title,
        img: imgSrc,
        price: priceText,
        oldPrice: oldPriceText,
        colors: colorsText
    };
}

let activeModalProduct = null;

// Open Product Modal
function openProductModal(productData) {
    ensureProductModalAndToastExists();
    activeModalProduct = productData;

    $("#pmodalTitle").text(productData.title);
    $("#pmodalImage").attr("src", productData.img);
    $("#pmodalPrice").text(productData.price);

    if (productData.oldPrice) {
        $("#pmodalOldPrice").text(productData.oldPrice).show();
        $("#pmodalBadge").text("ON SALE").show();
    } else {
        $("#pmodalOldPrice").hide();
        $("#pmodalBadge").text(productData.colors || "SPECIAL EDITION").show();
    }

    $("#pmodalQtyInput").val(1);
    $(".size-pill").removeClass("active");
    $(".size-pill").first().addClass("active");

    const modalEl = document.getElementById("productDetailModal");
    const bsModal = new bootstrap.Modal(modalEl);
    bsModal.show();
}

// Modal Quantity & Size Controls
$(document).on("click", "#pmodalQtyInc", function () {
    let qty = parseInt($("#pmodalQtyInput").val()) || 1;
    $("#pmodalQtyInput").val(qty + 1);
});

$(document).on("click", "#pmodalQtyDec", function () {
    let qty = parseInt($("#pmodalQtyInput").val()) || 1;
    if (qty > 1) {
        $("#pmodalQtyInput").val(qty - 1);
    }
});

$(document).on("click", ".size-pill", function () {
    $(".size-pill").removeClass("active");
    $(this).addClass("active");
});

// Modal Add to Cart
$(document).on("click", "#pmodalAddToCart", function () {
    if (!activeModalProduct) return;

    const selectedSize = $(".size-pill.active").text().trim() || "UK 8";
    const selectedQty = parseInt($("#pmodalQtyInput").val()) || 1;

    let cart = getPumaCart();

    const existingIndex = cart.findIndex(
        item => item.title === activeModalProduct.title && item.size === selectedSize
    );

    if (existingIndex > -1) {
        cart[existingIndex].qty += selectedQty;
    } else {
        cart.push({
            id: Date.now(),
            title: activeModalProduct.title,
            img: activeModalProduct.img,
            price: activeModalProduct.price,
            oldPrice: activeModalProduct.oldPrice,
            size: selectedSize,
            qty: selectedQty
        });
    }

    savePumaCart(cart);
    updateHeaderBadges();

    const modalInstance = bootstrap.Modal.getInstance(document.getElementById("productDetailModal"));
    if (modalInstance) modalInstance.hide();

    showToast(`${activeModalProduct.title} added to Cart!`);

    if ($("#cartContainer").length > 0) {
        renderCartPage();
    }
});

// Modal Add to Wishlist
$(document).on("click", "#pmodalAddToWishlist", function () {
    if (!activeModalProduct) return;

    let wishlist = getPumaWishlist();

    const existing = wishlist.find(item => item.title === activeModalProduct.title);
    if (!existing) {
        wishlist.push({
            id: Date.now(),
            title: activeModalProduct.title,
            img: activeModalProduct.img,
            price: activeModalProduct.price,
            oldPrice: activeModalProduct.oldPrice
        });
        savePumaWishlist(wishlist);
        updateHeaderBadges();
        showToast(`${activeModalProduct.title} added to Wishlist!`, "bi-heart-fill");
    } else {
        showToast(`${activeModalProduct.title} is already in Wishlist!`, "bi-info-circle-fill");
    }

    if ($("#wishlistContainer").length > 0) {
        renderWishlistPage();
    }
});

// Click Handler for All Product Elements across All Pages
$(document).on(
    "click",
    ".product-card, .product-item, .shoe-card, .motorsport-card, .trending-list li",
    function (e) {
        // Prevent trigger if clicking on explicit links inside card if necessary
        if ($(e.target).closest("a").length && !$(e.target).closest(".product-card, .product-item").length) {
            return;
        }

        const data = extractProductData(this);
        openProductModal(data);
    }
);

// Cart Page Renderer
function renderCartPage() {
    const $container = $("#cartContainer");
    if ($container.length === 0) return;

    const cart = getPumaCart();

    if (cart.length === 0) {
        $container.html(`
            <div class="empty-cart-section">
                <div class="cart-icon">
                    <i class="bi bi-cart3"></i>
                </div>
                <h1>Your Shopping Cart is Empty</h1>
                <p>Explore our latest arrivals and add your favorite gear to the cart.</p>
                <a href="home.html" class="btn btn-dark mt-3 px-4 py-2 fw-bold">SHOP NOW</a>
            </div>
        `);
        return;
    }

    let subtotal = 0;
    let itemsHtml = "";

    cart.forEach((item, index) => {
        const numericPrice = parseInt(item.price.replace(/[^\d]/g, "")) || 0;
        const itemTotal = numericPrice * item.qty;
        subtotal += itemTotal;

        itemsHtml += `
            <div class="cart-item-card">
                <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-meta">Size: <strong>${item.size}</strong></div>
                    <div class="cart-item-price">${item.price}</div>
                </div>
                <div class="d-flex align-items-center me-3">
                    <div class="qty-control-box mb-0">
                        <button class="qty-btn update-cart-qty" data-index="${index}" data-change="-1">-</button>
                        <input type="text" class="qty-input" value="${item.qty}" readonly>
                        <button class="qty-btn update-cart-qty" data-index="${index}" data-change="1">+</button>
                    </div>
                </div>
                <button class="btn btn-outline-danger btn-sm remove-cart-item" data-index="${index}">
                    <i class="bi bi-trash"></i>
                </button>
            </div>
        `;
    });

    const total = subtotal;

    $container.html(`
        <div class="cart-page-wrapper container">
            <h2 class="fw-bold mb-4">YOUR SHOPPING CART (${cart.length} ITEMS)</h2>
            <div class="row g-4">
                <div class="col-lg-8">
                    ${itemsHtml}
                </div>
                <div class="col-lg-4">
                    <div class="order-summary-card">
                        <h4>ORDER SUMMARY</h4>
                        <div class="summary-row">
                            <span>Subtotal</span>
                            <span>₹${subtotal.toLocaleString("en-IN")}</span>
                        </div>
                        <div class="summary-row">
                            <span>Standard Shipping</span>
                            <span class="text-success fw-bold">FREE</span>
                        </div>
                        <div class="summary-row">
                            <span>Online Discount (5%)</span>
                            <span class="text-success">-₹${Math.round(subtotal * 0.05).toLocaleString("en-IN")}</span>
                        </div>
                        <div class="summary-total-row">
                            <span>TOTAL AMOUNT</span>
                            <span>₹${Math.round(subtotal * 0.95).toLocaleString("en-IN")}</span>
                        </div>
                        <button class="btn-puma-dark mt-4 py-3" onclick="alert('Checkout process initiated!')">
                            PROCEED TO CHECKOUT
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `);
}

// Cart Quantity Update & Removal Handlers
$(document).on("click", ".update-cart-qty", function () {
    const index = $(this).data("index");
    const change = parseInt($(this).data("change"));
    let cart = getPumaCart();

    if (cart[index]) {
        cart[index].qty += change;
        if (cart[index].qty <= 0) {
            cart.splice(index, 1);
        }
        savePumaCart(cart);
        updateHeaderBadges();
        renderCartPage();
    }
});

$(document).on("click", ".remove-cart-item", function () {
    const index = $(this).data("index");
    let cart = getPumaCart();

    if (cart[index]) {
        const removedTitle = cart[index].title;
        cart.splice(index, 1);
        savePumaCart(cart);
        updateHeaderBadges();
        renderCartPage();
        showToast(`${removedTitle} removed from Cart!`, "bi-trash-fill");
    }
});

// Wishlist Page Renderer
function renderWishlistPage() {
    const $container = $("#wishlistContainer");
    if ($container.length === 0) return;

    const wishlist = getPumaWishlist();

    if (wishlist.length === 0) {
        $container.html(`
            <section class="wishlist-section">
                <div class="wishlist-container">
                    <h1 class="wishlist-heading">My Wishlist</h1>
                    <div class="wishlist-box">
                        <div class="wishlist-icon" style="margin-top: 13%;">
                            <i class="bi bi-heart"></i>
                        </div>
                        <h2>Your Wishlist is Empty</h2>
                        <p>Save your favourite products here and shop them later.</p>
                        <a href="home.html">
                            <button class="wishlist-btn">CONTINUE SHOPPING</button>
                        </a>
                    </div>
                </div>
            </section>
        `);
        return;
    }

    let gridHtml = "";

    wishlist.forEach((item, index) => {
        gridHtml += `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3">
                <div class="wishlist-card">
                    <img src="${item.img}" alt="${item.title}" class="wishlist-card-img">
                    <div class="wishlist-card-body">
                        <div class="wishlist-card-title">${item.title}</div>
                        <div class="wishlist-card-price">${item.price}</div>
                        <div class="mt-auto d-flex flex-column gap-2">
                            <button class="btn-puma-dark btn-sm move-wishlist-to-cart" data-index="${index}">
                                <i class="bi bi-cart3 me-1"></i> ADD TO CART
                            </button>
                            <button class="btn btn-outline-danger btn-sm remove-wishlist-item" data-index="${index}">
                                <i class="bi bi-trash me-1"></i> REMOVE
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    $container.html(`
        <div class="wishlist-page-wrapper container">
            <h2 class="fw-bold mb-4">MY WISHLIST (${wishlist.length} ITEMS)</h2>
            <div class="row g-4">
                ${gridHtml}
            </div>
        </div>
    `);
}

// Move Wishlist item to Cart Handler
$(document).on("click", ".move-wishlist-to-cart", function () {
    const index = $(this).data("index");
    let wishlist = getPumaWishlist();

    if (wishlist[index]) {
        const item = wishlist[index];
        let cart = getPumaCart();

        cart.push({
            id: Date.now(),
            title: item.title,
            img: item.img,
            price: item.price,
            oldPrice: item.oldPrice,
            size: "UK 8",
            qty: 1
        });

        savePumaCart(cart);
        updateHeaderBadges();
        showToast(`${item.title} added to Cart!`);
    }
});

// Remove Wishlist item Handler
$(document).on("click", ".remove-wishlist-item", function () {
    const index = $(this).data("index");
    let wishlist = getPumaWishlist();

    if (wishlist[index]) {
        const title = wishlist[index].title;
        wishlist.splice(index, 1);
        savePumaWishlist(wishlist);
        updateHeaderBadges();
        renderWishlistPage();
        showToast(`${title} removed from Wishlist!`, "bi-trash-fill");
    }
});

// Initialize on DOM Ready
$(document).ready(function () {
    ensureProductModalAndToastExists();
    updateHeaderBadges();
    renderCartPage();
    renderWishlistPage();
});


