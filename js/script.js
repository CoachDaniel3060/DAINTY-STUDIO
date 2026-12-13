/* =========================================
   DAINTY STUDIO - WEBSITE FUNCTIONALITY
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // BUSINESS SETTINGS
  const WHATSAPP_NUMBER = "233503319009";
  const TIME_ZONE = "Africa/Accra";

  // SAMPLE PRODUCTS
  // Replace names, prices and images when the owner provides them.

  const products = [
    {
      id: 1,
      name: "Elegant Gold Necklace",
      category: "Jewellery",
      price: 180,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=85",
      description: "A beautiful everyday statement necklace.",
      tag: "Popular"
    },
    {
      id: 2,
      name: "Classic Pearl Earrings",
      category: "Jewellery",
      price: 95,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=85",
      description: "Elegant earrings for every occasion.",
      tag: "New"
    },
    {
      id: 3,
      name: "Luxury Wristwatch",
      category: "Watches",
      price: 350,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
      description: "A timeless accessory for your style.",
      tag: "Featured"
    },
    {
      id: 4,
      name: "Minimalist Men's Watch",
      category: "Watches",
      price: 420,
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=700&q=85",
      description: "A clean and sophisticated design.",
      tag: ""
    },
    {
      id: 5,
      name: "Pearl Hair Clip",
      category: "Hair Accessories",
      price: 65,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=700&q=85",
      description: "A delicate finishing touch for your hair.",
      tag: "New"
    },
    {
      id: 6,
      name: "Elegant Hair Band",
      category: "Hair Accessories",
      price: 55,
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=85",
      description: "A stylish accessory for everyday wear.",
      tag: ""
    },
    {
      id: 7,
      name: "Fashion Sunglasses",
      category: "Other Accessories",
      price: 120,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=85",
      description: "Complete your look with confidence.",
      tag: "Popular"
    },
    {
      id: 8,
      name: "Designer Bracelet",
      category: "Jewellery",
      price: 140,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=700&q=85",
      description: "A lovely accessory for any outfit.",
      tag: ""
    },
    {
      id: 9,
      name: "Stylish Fashion Bag",
      category: "Other Accessories",
      price: 280,
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=85",
      description: "A versatile finishing touch.",
      tag: "Featured"
    },
    {
      id: 10,
      name: "Gold Fashion Ring",
      category: "Jewellery",
      price: 110,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=85",
      description: "Simple elegance in every detail.",
      tag: ""
    },
    {
      id: 11,
      name: "Luxury Hair Accessory Set",
      category: "Hair Accessories",
      price: 90,
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=700&q=85",
      description: "Beautiful accessories for your hair.",
      tag: "New"
    },
    {
      id: 12,
      name: "Classic Men's Bracelet",
      category: "Other Accessories",
      price: 150,
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=85",
      description: "A smart accessory for modern style.",
      tag: ""
    }
  ];

  // ELEMENTS
  const productGrid = document.getElementById("product-grid");
  const cartCount = document.getElementById("cart-count");
  const cartItemsContainer = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");
  const checkoutTotal = document.getElementById("checkout-total");

  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const checkoutModal = document.getElementById("checkout-modal");

  let cart = [];

  // CURRENCY FORMAT
  function formatMoney(amount) {
    return "GH₵" + Number(amount).toFixed(2);
  }

  // DISPLAY PRODUCTS
  function displayProducts(category = "All") {

    if (!productGrid) return;

    const filteredProducts = category === "All"
      ? products
      : products.filter(product => product.category === category);

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
      productGrid.innerHTML = "<p>No products found.</p>";
      return;
    }

    filteredProducts.forEach(product => {

      const card = document.createElement("article");
      card.className = "product-card";

      card.innerHTML = `
        <div class="product-image">
          <img
            src="${product.image}"
            alt="${product.name}"
            loading="lazy"
          >
          ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
        </div>

        <div class="product-info">
          <span class="product-category">${product.category}</span>
          <h3>${product.name}</h3>
          <p class="product-price">${formatMoney(product.price)}</p>
          <button class="add-to-cart" data-id="${product.id}">
            ADD TO BAG +
          </button>
        </div>
      `;

      productGrid.appendChild(card);
    });

  }

  // FILTER BUTTONS
  document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      displayProducts(button.dataset.category || "All");

    });

  });

  // CATEGORY CARDS
  document.querySelectorAll("[data-category-link]").forEach(link => {

    link.addEventListener("click", () => {

      const category = link.dataset.categoryLink;

      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
      });

      const matchingButton = document.querySelector(
        `.filter-btn[data-category="${category}"]`
      );

      if (matchingButton) {
        matchingButton.classList.add("active");
      }

      displayProducts(category);

    });

  });

  // ADD TO CART
  if (productGrid) {

    productGrid.addEventListener("click", event => {

      const button = event.target.closest(".add-to-cart");

      if (!button) return;

      const productId = Number(button.dataset.id);
      const product = products.find(item => item.id === productId);

      if (!product) return;

      const existingItem = cart.find(item => item.id === productId);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        cart.push({
          ...product,
          quantity: 1
        });
      }

      updateCart();

      button.textContent = "ADDED ✓";

      setTimeout(() => {
        button.textContent = "ADD TO BAG +";
      }, 900);

    });

  }

  // UPDATE CART
  function updateCart() {

    const totalQuantity = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );

    const totalPrice = cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    if (cartCount) {
      cartCount.textContent = totalQuantity;
    }

    if (cartTotal) {
      cartTotal.textContent = formatMoney(totalPrice);
    }

    if (checkoutTotal) {
      checkoutTotal.textContent = formatMoney(totalPrice);
    }

    if (!cartItemsContainer) return;

    if (cart.length === 0) {

      cartItemsContainer.innerHTML = `
        <div class="empty-cart">
          <p>Your shopping bag is empty.</p>
          <p>Discover something beautiful!</p>
        </div>
      `;

      return;
    }

    cartItemsContainer.innerHTML = "";

    cart.forEach(item => {

      const cartItem = document.createElement("div");
      cartItem.className = "cart-item";

      cartItem.innerHTML = `
        <img src="${item.image}" alt="${item.name}">

        <div>
          <h4>${item.name}</h4>
          <p>${formatMoney(item.price)}</p>

          <div class="quantity-controls">
            <button data-action="decrease" data-id="${item.id}">−</button>
            <span>${item.quantity}</span>
            <button data-action="increase" data-id="${item.id}">+</button>
          </div>
        </div>

        <button
          class="remove-item"
          data-action="remove"
          data-id="${item.id}"
        >
          Remove
        </button>
      `;

      cartItemsContainer.appendChild(cartItem);

    });

  }

  // CHANGE CART QUANTITY OR REMOVE ITEM
  if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", event => {

      const button = event.target.closest("[data-action]");

      if (!button) return;

      const id = Number(button.dataset.id);
      const action = button.dataset.action;

      const item = cart.find(product => product.id === id);

      if (!item) return;

      if (action === "increase") {
        item.quantity++;
      }

      if (action === "decrease") {
        item.quantity--;

        if (item.quantity <= 0) {
          cart = cart.filter(product => product.id !== id);
        }
      }

      if (action === "remove") {
        cart = cart.filter(product => product.id !== id);
      }

      updateCart();

    });

  }

  // OPEN CART
  function openCart() {

    if (!cartDrawer || !cartBackdrop) return;

    cartDrawer.classList.add("open");
    cartBackdrop.classList.add("show");
    document.body.classList.add("no-scroll");

  }

  // CLOSE CART
  function closeCart() {

    if (!cartDrawer || !cartBackdrop) return;

    cartDrawer.classList.remove("open");
    cartBackdrop.classList.remove("show");
    document.body.classList.remove("no-scroll");

  }

  document.getElementById("open-cart")?.addEventListener("click", openCart);

  document.getElementById("close-cart")?.addEventListener("click", closeCart);

  document.getElementById("continue-shopping")?.addEventListener("click", closeCart);

  cartBackdrop?.addEventListener("click", closeCart);

  // OPEN CHECKOUT
  document.getElementById("checkout-button")?.addEventListener("click", () => {

    if (cart.length === 0) {
      alert("Your shopping bag is empty. Please add a product first.");
      return;
    }

    closeCart();

    checkoutModal?.classList.add("show");
    document.body.classList.add("no-scroll");

  });

  // CLOSE CHECKOUT
  function closeCheckout() {

    checkoutModal?.classList.remove("show");
    document.body.classList.remove("no-scroll");

  }

  document.getElementById("close-modal")?.addEventListener("click", closeCheckout);

  checkoutModal?.addEventListener("click", event => {

    if (event.target === checkoutModal) {
      closeCheckout();
    }

  });

  // SEND ORDER TO WHATSAPP
  const checkoutForm = document.getElementById("checkout-form");

  checkoutForm?.addEventListener("submit", event => {

    event.preventDefault();

    if (cart.length === 0) {
      alert("Your shopping bag is empty.");
      closeCheckout();
      return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const note = document.getElementById("customer-note").value.trim();

    if (!name || !phone || !address) {
      alert("Please complete all required fields.");
      return;
    }

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const orderDate = new Intl.DateTimeFormat("en-GH", {
      timeZone: TIME_ZONE,
      dateStyle: "full"
    }).format(new Date());

    const orderTime = new Intl.DateTimeFormat("en-GH", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    }).format(new Date());

    let message = `*NEW ORDER - DAINTY STUDIO*\n\n`;

    message += `*Customer Details*\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    message += `Delivery Address: ${address}\n\n`;

    message += `*Order Items*\n`;

    cart.forEach(item => {

      message += `${item.name}\n`;
      message += `Quantity: ${item.quantity}\n`;
      message += `Unit Price: ${formatMoney(item.price)}\n`;
      message += `Subtotal: ${formatMoney(item.price * item.quantity)}\n\n`;

    });

    message += `*TOTAL: ${formatMoney(total)}*\n\n`;

    if (note) {
      message += `Additional Note: ${note}\n\n`;
    }

    message += `Order Date: ${orderDate}\n`;
    message += `Order Time: ${orderTime} (Ghana time - GMT)\n\n`;

    message += `Please confirm availability and delivery arrangements. Thank you!`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");

    alert("Your order message is ready in WhatsApp. Please press Send to submit your order.");

  });

  // LIVE GHANA DATE AND TIME
  function updateGhanaClock() {

    const clock = document.getElementById("ghana-clock");

    if (!clock) return;

    const now = new Date();

    const date = new Intl.DateTimeFormat("en-GH", {
      timeZone: TIME_ZONE,
      day: "2-digit",
      month: "short",
      year: "numeric"
    }).format(now);

    const time = new Intl.DateTimeFormat("en-GH", {
      timeZone: TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).format(now);

    clock.textContent = `GHANA TIME (GMT): ${date} | ${time}`;

  }

  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  menuToggle?.addEventListener("click", () => {

    mainNav?.classList.toggle("show");

  });

  mainNav?.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {
      mainNav.classList.remove("show");
    });

  });

  // CURRENT YEAR
  const currentYear = document.getElementById("current-year");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // CLOSE MODALS WITH ESCAPE KEY
  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeCart();
      closeCheckout();
    }

  });

  // INITIALIZE WEBSITE
  displayProducts();
  updateCart();
  updateGhanaClock();

  setInterval(updateGhanaClock, 1000);

});