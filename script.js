// ============================================================================
// TARJETAS.COM - Sistema de Carrito, Favoritos y Gestión de Productos
// ============================================================================

// Productos de ejemplo (en producción, obtener del servidor)
const PRODUCTS = {
  steam: [
    {
      id: 1,
      title: "Steam Gift Card - $5",
      price: 5,
      category: "steam",
      description: "Para juegos y aplicaciones en Steam",
    },
    {
      id: 2,
      title: "Steam Gift Card - $10",
      price: 10,
      category: "steam",
      description: "Para juegos y aplicaciones en Steam",
    },
    {
      id: 3,
      title: "Steam Gift Card - $15",
      price: 15,
      category: "steam",
      description: "Para juegos y aplicaciones en Steam",
    },
    {
      id: 4,
      title: "Steam Gift Card - $20",
      price: 20,
      category: "steam",
      description: "Para juegos y aplicaciones en Steam",
    },
    {
      id: 5,
      title: "Steam Gift Card - $25",
      price: 25,
      category: "steam",
      description: "Para juegos y aplicaciones en Steam",
    },
    {
      id: 6,
      title: "Steam Gift Card - $50",
      price: 50,
      category: "steam",
      description: "Para juegos y aplicaciones en Steam",
    },
    {
      id: 7,
      title: "Steam Gift Card - $100",
      price: 100,
      category: "steam",
      description: "Para juegos y aplicaciones en Steam",
    },
  ],
  playstation: [
    {
      id: 8,
      title: "PlayStation Gift Card - $5",
      price: 5,
      category: "playstation",
      description: "Para juegos y contenido en PlayStation",
    },
    {
      id: 9,
      title: "PlayStation Gift Card - $10",
      price: 10,
      category: "playstation",
      description: "Para juegos y contenido en PlayStation",
    },
    {
      id: 10,
      title: "PlayStation Gift Card - $15",
      price: 15,
      category: "playstation",
      description: "Para juegos y contenido en PlayStation",
    },
    {
      id: 11,
      title: "PlayStation Gift Card - $20",
      price: 20,
      category: "playstation",
      description: "Para juegos y contenido en PlayStation",
    },
    {
      id: 12,
      title: "PlayStation Gift Card - $25",
      price: 25,
      category: "playstation",
      description: "Para juegos y contenido en PlayStation",
    },
    {
      id: 13,
      title: "PlayStation Gift Card - $50",
      price: 50,
      category: "playstation",
      description: "Para juegos y contenido en PlayStation",
    },
    {
      id: 14,
      title: "PlayStation Gift Card - $100",
      price: 100,
      category: "playstation",
      description: "Para juegos y contenido en PlayStation",
    },
  ],
  "playstation-plus": [
    {
      id: 15,
      title: "PlayStation Plus - 1 Mes",
      price: 10,
      category: "playstation-plus",
      description: "Acceso a PlayStation Plus por 1 mes",
    },
    {
      id: 16,
      title: "PlayStation Plus - 3 Meses",
      price: 25,
      category: "playstation-plus",
      description: "Acceso a PlayStation Plus por 3 meses",
    },
    {
      id: 17,
      title: "PlayStation Plus - 12 Meses",
      price: 100,
      category: "playstation-plus",
      description: "Acceso a PlayStation Plus por 1 año",
    },
    {
      id: 18,
      title: "PlayStation Plus Extra - 1 Mes",
      price: 15,
      category: "playstation-plus",
      description: "PlayStation Plus Extra por 1 mes",
    },
    {
      id: 19,
      title: "PlayStation Plus Extra - 12 Meses",
      price: 120,
      category: "playstation-plus",
      description: "PlayStation Plus Extra por 1 año",
    },
  ],
  xbox: [
    {
      id: 20,
      title: "Xbox Gift Card - $5",
      price: 5,
      category: "xbox",
      description: "Para juegos y contenido en Xbox",
    },
    {
      id: 21,
      title: "Xbox Gift Card - $10",
      price: 10,
      category: "xbox",
      description: "Para juegos y contenido en Xbox",
    },
    {
      id: 22,
      title: "Xbox Gift Card - $15",
      price: 15,
      category: "xbox",
      description: "Para juegos y contenido en Xbox",
    },
    {
      id: 23,
      title: "Xbox Gift Card - $20",
      price: 20,
      category: "xbox",
      description: "Para juegos y contenido en Xbox",
    },
    {
      id: 24,
      title: "Xbox Gift Card - $25",
      price: 25,
      category: "xbox",
      description: "Para juegos y contenido en Xbox",
    },
    {
      id: 25,
      title: "Xbox Gift Card - $50",
      price: 50,
      category: "xbox",
      description: "Para juegos y contenido en Xbox",
    },
    {
      id: 26,
      title: "Xbox Gift Card - $100",
      price: 100,
      category: "xbox",
      description: "Para juegos y contenido en Xbox",
    },
  ],
  razer: [
    { id: 27, title: "Razer Gold - $5", price: 5, category: "razer", description: "Para juegos en Razer" },
    { id: 28, title: "Razer Gold - $10", price: 10, category: "razer", description: "Para juegos en Razer" },
    { id: 29, title: "Razer Gold - $15", price: 15, category: "razer", description: "Para juegos en Razer" },
    { id: 30, title: "Razer Gold - $20", price: 20, category: "razer", description: "Para juegos en Razer" },
    { id: 31, title: "Razer Gold - $25", price: 25, category: "razer", description: "Para juegos en Razer" },
    { id: 32, title: "Razer Gold - $50", price: 50, category: "razer", description: "Para juegos en Razer" },
    { id: 33, title: "Razer Gold - $100", price: 100, category: "razer", description: "Para juegos en Razer" },
  ],
  roblox: [
    { id: 34, title: "Roblox Gift Card - $5", price: 5, category: "roblox", description: "Para Robux en Roblox" },
    { id: 35, title: "Roblox Gift Card - $10", price: 10, category: "roblox", description: "Para Robux en Roblox" },
    { id: 36, title: "Roblox Gift Card - $15", price: 15, category: "roblox", description: "Para Robux en Roblox" },
    { id: 37, title: "Roblox Gift Card - $20", price: 20, category: "roblox", description: "Para Robux en Roblox" },
    { id: 38, title: "Roblox Gift Card - $25", price: 25, category: "roblox", description: "Para Robux en Roblox" },
    { id: 39, title: "Roblox Gift Card - $50", price: 50, category: "roblox", description: "Para Robux en Roblox" },
    { id: 40, title: "Roblox Gift Card - $100", price: 100, category: "roblox", description: "Para Robux en Roblox" },
  ],
  nintendo: [
    { id: 41, title: "Nintendo eShop - $5", price: 5, category: "nintendo", description: "Para Nintendo eShop" },
    { id: 42, title: "Nintendo eShop - $10", price: 10, category: "nintendo", description: "Para Nintendo eShop" },
    { id: 43, title: "Nintendo eShop - $15", price: 15, category: "nintendo", description: "Para Nintendo eShop" },
    { id: 44, title: "Nintendo eShop - $20", price: 20, category: "nintendo", description: "Para Nintendo eShop" },
    { id: 45, title: "Nintendo eShop - $25", price: 25, category: "nintendo", description: "Para Nintendo eShop" },
    { id: 46, title: "Nintendo eShop - $50", price: 50, category: "nintendo", description: "Para Nintendo eShop" },
    { id: 47, title: "Nintendo eShop - $100", price: 100, category: "nintendo", description: "Para Nintendo eShop" },
  ],
  apple: [
    { id: 48, title: "Apple iTunes - $5", price: 5, category: "apple", description: "Para Apple App Store e iTunes" },
    { id: 49, title: "Apple iTunes - $10", price: 10, category: "apple", description: "Para Apple App Store e iTunes" },
    { id: 50, title: "Apple iTunes - $15", price: 15, category: "apple", description: "Para Apple App Store e iTunes" },
    { id: 51, title: "Apple iTunes - $20", price: 20, category: "apple", description: "Para Apple App Store e iTunes" },
    { id: 52, title: "Apple iTunes - $25", price: 25, category: "apple", description: "Para Apple App Store e iTunes" },
    { id: 53, title: "Apple iTunes - $50", price: 50, category: "apple", description: "Para Apple App Store e iTunes" },
    {
      id: 54,
      title: "Apple iTunes - $100",
      price: 100,
      category: "apple",
      description: "Para Apple App Store e iTunes",
    },
  ],
}

// ============================================================================
// GESTIÓN DE CARRITO (localStorage)
// ============================================================================

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || []
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartUI()
}

function addToCart(product, quantity = 1) {
  const cart = getCart()
  const existingItem = cart.find((item) => item.id === product.id)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({
      ...product,
      quantity: quantity,
    })
  }

  saveCart(cart)
  showNotification("Producto agregado al carrito", "success")
}

function removeFromCart(productId) {
  let cart = getCart()
  cart = cart.filter((item) => item.id !== productId)
  saveCart(cart)
}

function updateCartItem(productId, quantity) {
  const cart = getCart()
  const item = cart.find((item) => item.id === productId)
  if (item) {
    item.quantity = Math.max(1, quantity)
  }
  saveCart(cart)
}

function updateCartUI() {
  const cart = getCart()
  const badgeElements = document.querySelectorAll("#cartBadge")
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  badgeElements.forEach((badge) => {
    badge.textContent = totalItems
  })

  updateCartSidebar()
}

function updateCartSidebar() {
  const cart = getCart()
  const container = document.getElementById("cartItemsContainer")
  const subtotalEl = document.getElementById("cartSubtotal")

  if (!container) return

  container.innerHTML = ""
  let subtotal = 0

  if (cart.length === 0) {
    container.innerHTML = '<p class="text-slate-400 text-center py-8">Tu carrito está vacío</p>'
    if (subtotalEl) subtotalEl.textContent = "$0.00"
    return
  }

  cart.forEach((item) => {
    subtotal += item.price * item.quantity
    const itemEl = document.createElement("div")
    itemEl.className = "flex items-center justify-between p-4 bg-slate-700 rounded-lg mb-4"
    itemEl.innerHTML = `
            <div class="flex-1">
                <h4 class="font-semibold">${item.title}</h4>
                <p class="text-sm text-slate-400">$${item.price.toFixed(2)}</p>
            </div>
            <div class="flex items-center gap-2">
                <button class="text-slate-400 hover:text-white" onclick="updateCartItem(${item.id}, ${item.quantity - 1})">
                    <i class="fas fa-minus text-sm"></i>
                </button>
                <span class="w-8 text-center">${item.quantity}</span>
                <button class="text-slate-400 hover:text-white" onclick="updateCartItem(${item.id}, ${item.quantity + 1})">
                    <i class="fas fa-plus text-sm"></i>
                </button>
                <button class="text-red-400 hover:text-red-300 ml-2" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash text-sm"></i>
                </button>
            </div>
        `
    container.appendChild(itemEl)
  })

  if (subtotalEl) {
    subtotalEl.textContent = `$${subtotal.toFixed(2)}`
  }
}

// ============================================================================
// GESTIÓN DE FAVORITOS (localStorage)
// ============================================================================

function getFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || []
}

function saveFavorites(favorites) {
  localStorage.setItem("favorites", JSON.stringify(favorites))
  updateFavoritesUI()
}

function toggleFavorite(product) {
  const favorites = getFavorites()
  const existingIndex = favorites.findIndex((item) => item.id === product.id)

  if (existingIndex > -1) {
    favorites.splice(existingIndex, 1)
    showNotification("Removido de favoritos", "info")
  } else {
    favorites.push(product)
    showNotification("Agregado a favoritos", "success")
  }

  saveFavorites(favorites)
}

function updateFavoritesUI() {
  const favorites = getFavorites()
  const badgeElements = document.querySelectorAll("#favBadge")

  badgeElements.forEach((badge) => {
    if (favorites.length > 0) {
      badge.textContent = favorites.length
      badge.classList.remove("hidden")
    } else {
      badge.classList.add("hidden")
    }
  })
}

// ============================================================================
// NOTIFICACIONES
// ============================================================================

function showNotification(message, type = "info") {
  const notification = document.createElement("div")
  notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-semibold z-50 animate-pulse ${
    type === "success" ? "bg-green-500" : type === "error" ? "bg-red-500" : "bg-blue-500"
  }`
  notification.textContent = message

  document.body.appendChild(notification)

  setTimeout(() => {
    notification.remove()
  }, 3000)
}

// ============================================================================
// MODAL DE PRODUCTO
// ============================================================================

function openProductModal(product) {
  const modal = document.getElementById("productModal")
  const titleEl = document.getElementById("modalTitle")
  const priceEl = document.getElementById("modalPrice")
  const descEl = document.getElementById("modalDescription")
  const quantityEl = document.getElementById("modalQuantity")
  const addBtn = document.getElementById("addToCartBtn")

  titleEl.textContent = product.title
  priceEl.textContent = `$${product.price.toFixed(2)}`
  descEl.textContent = product.description
  quantityEl.value = 1

  addBtn.onclick = () => {
    const quantity = Number.parseInt(quantityEl.value)
    addToCart(product, quantity)
    modal.classList.remove("active")
  }

  modal.classList.add("active")
}

function closeProductModal() {
  const modal = document.getElementById("productModal")
  modal.classList.remove("active")
}

// ============================================================================
// PÁGINA DE PRODUCTOS
// ============================================================================

function loadProductListing() {
  const params = new URLSearchParams(window.location.search)
  const category = params.get("category") || "steam"
  const products = PRODUCTS[category] || []

  const titleEl = document.getElementById("categoryTitle")
  if (titleEl) {
    titleEl.textContent = `${category.charAt(0).toUpperCase() + category.slice(1)} Tarjetas`
  }

  const grid = document.getElementById("productsGrid")
  if (!grid) return

  grid.innerHTML = ""

  products.forEach((product) => {
    const card = document.createElement("div")
    card.className = "bg-slate-800 rounded-lg border border-slate-700 overflow-hidden card-hover cursor-pointer"
    card.innerHTML = `
            <div class="bg-gradient-to-br from-blue-400 to-cyan-400 h-40 flex items-center justify-center">
                <div class="text-4xl font-bold text-white">$${product.price}</div>
            </div>
            <div class="p-6">
                <h3 class="text-lg font-bold mb-2">${product.title}</h3>
                <p class="text-slate-400 text-sm mb-4">${product.description}</p>
                <div class="flex gap-2">
                    <a href="product-details.html?id=${product.id}" class="btn-primary text-white flex-1 py-2 rounded-lg text-sm font-semibold text-center">
                        Detalles
                    </a>
                    <button class="text-cyan-400 hover:text-cyan-300 text-lg p-2" 
                        onclick="toggleFavorite(${JSON.stringify(product).replace(/"/g, "&quot;")})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        `
    grid.appendChild(card)
  })
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Carrito
  const cartButton = document.getElementById("cartButton")
  const closeCartBtn = document.getElementById("closeCart")

  if (cartButton) {
    cartButton.addEventListener("click", () => {
      const sidebar = document.getElementById("cartSidebar")
      if (sidebar) sidebar.classList.toggle("active")
    })
  }

  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", () => {
      const sidebar = document.getElementById("cartSidebar")
      if (sidebar) sidebar.classList.remove("active")
    })
  }

  // Modal
  const closeModalBtn = document.getElementById("closeModal")
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeProductModal)
  }

  const modal = document.getElementById("productModal")
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active")
      }
    })
  }

  // Mobile menu
  const mobileMenuToggle = document.getElementById("mobileMenuToggle")
  const mobileMenu = document.getElementById("mobileMenu")

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("active")
      document.getElementById("mobileMenuOverlay").classList.toggle("active")
    })
  }

  // Cargar productos si estamos en la página de listado
  if (document.getElementById("productsGrid")) {
    loadProductListing()
  }

  // Actualizar UI
  updateCartUI()
  updateFavoritesUI()
})

// Cerrar sidebar al hacer clic fuera
document.addEventListener("click", (e) => {
  const sidebar = document.getElementById("cartSidebar")
  const cartBtn = document.getElementById("cartButton")

  if (sidebar && !sidebar.contains(e.target) && !cartBtn.contains(e.target)) {
    sidebar.classList.remove("active")
  }
})

// Navbar scroll behavior
document.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar")
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled")
  } else {
    navbar.classList.remove("scrolled")
  }
})

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href")
    if (href === "#") return

    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })

      // Close mobile menu if open
      document.getElementById("mobileMenu")?.classList.remove("active")
      document.getElementById("mobileMenuOverlay")?.classList.remove("active")
    }
  })
})

// Close menu when clicking a link
document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.remove("active")
  })
})
