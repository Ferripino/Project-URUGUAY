// ============================================================================
// TARJETAS.COM - Sistema de Carrito, Favoritos y Gestión de Productos
// ============================================================================

// Productos de ejemplo (en producción, obtener del servidor)
const PRODUCTS = {
  steam: [
    { id: 1, title: "Steam Gift Card - $5", price: 5, category: "steam", description: "Para juegos y aplicaciones en Steam", image: "img/steam.png" },
    { id: 2, title: "Steam Gift Card - $10", price: 10, category: "steam", description: "Para juegos y aplicaciones en Steam", image: "img/steam.png" },
    { id: 3, title: "Steam Gift Card - $15", price: 15, category: "steam", description: "Para juegos y aplicaciones en Steam", image: "img/steam.png" },
    { id: 4, title: "Steam Gift Card - $20", price: 20, category: "steam", description: "Para juegos y aplicaciones en Steam", image: "img/steam.png" },
    { id: 5, title: "Steam Gift Card - $25", price: 25, category: "steam", description: "Para juegos y aplicaciones en Steam", image: "img/steam.png" },
    { id: 6, title: "Steam Gift Card - $50", price: 50, category: "steam", description: "Para juegos y aplicaciones en Steam", image: "img/steam.png" },
    { id: 7, title: "Steam Gift Card - $100", price: 100, category: "steam", description: "Para juegos y aplicaciones en Steam", image: "img/steam.png" },
  ],
  playstation: [
    { id: 8, title: "PlayStation Gift Card - $5", price: 5, category: "playstation", description: "Para juegos y contenido en PlayStation", image: "img/playstation.png" },
    { id: 9, title: "PlayStation Gift Card - $10", price: 10, category: "playstation", description: "Para juegos y contenido en PlayStation", image: "img/playstation.png" },
    { id: 10, title: "PlayStation Gift Card - $15", price: 15, category: "playstation", description: "Para juegos y contenido en PlayStation", image: "img/playstation.png" },
    { id: 11, title: "PlayStation Gift Card - $20", price: 20, category: "playstation", description: "Para juegos y contenido en PlayStation", image: "img/playstation.png" },
    { id: 12, title: "PlayStation Gift Card - $25", price: 25, category: "playstation", description: "Para juegos y contenido en PlayStation", image: "img/playstation.png" },
    { id: 13, title: "PlayStation Gift Card - $50", price: 50, category: "playstation", description: "Para juegos y contenido en PlayStation", image: "img/playstation.png" },
    { id: 14, title: "PlayStation Gift Card - $100", price: 100, category: "playstation", description: "Para juegos y contenido en PlayStation", image: "img/playstation.png" },
  ],
  "playstation-plus": [
    { id: 15, title: "PlayStation Plus - 1 Mes", price: 10, category: "playstation-plus", description: "Acceso a PlayStation Plus por 1 mes", image: "img/playstation.png" },
    { id: 16, title: "PlayStation Plus - 3 Meses", price: 25, category: "playstation-plus", description: "Acceso a PlayStation Plus por 3 meses", image: "img/playstation.png" },
    { id: 17, title: "PlayStation Plus - 12 Meses", price: 100, category: "playstation-plus", description: "Acceso a PlayStation Plus por 1 año", image: "img/playstation.png" },
    { id: 18, title: "PlayStation Plus Extra - 1 Mes", price: 15, category: "playstation-plus", description: "PlayStation Plus Extra por 1 mes", image: "img/playstation.png" },
    { id: 19, title: "PlayStation Plus Extra - 12 Meses", price: 120, category: "playstation-plus", description: "PlayStation Plus Extra por 1 año", image: "img/playstation.png" },
  ],
  xbox: [
    { id: 20, title: "Xbox Gift Card - $5", price: 5, category: "xbox", description: "Para juegos y contenido en Xbox", image: "img/xbox.png" },
    { id: 21, title: "Xbox Gift Card - $10", price: 10, category: "xbox", description: "Para juegos y contenido en Xbox", image: "img/xbox.png" },
    { id: 22, title: "Xbox Gift Card - $15", price: 15, category: "xbox", description: "Para juegos y contenido en Xbox", image: "img/xbox.png" },
    { id: 23, title: "Xbox Gift Card - $20", price: 20, category: "xbox", description: "Para juegos y contenido en Xbox", image: "img/xbox.png" },
    { id: 24, title: "Xbox Gift Card - $25", price: 25, category: "xbox", description: "Para juegos y contenido en Xbox", image: "img/xbox.png" },
    { id: 25, title: "Xbox Gift Card - $50", price: 50, category: "xbox", description: "Para juegos y contenido en Xbox", image: "img/xbox.png" },
    { id: 26, title: "Xbox Gift Card - $100", price: 100, category: "xbox", description: "Para juegos y contenido en Xbox", image: "img/xbox.png" },
  ],
  razer: [
    { id: 27, title: "Razer Gold - $5", price: 5, category: "razer", description: "Para juegos en Razer", image: "img/razer.png" },
    { id: 28, title: "Razer Gold - $10", price: 10, category: "razer", description: "Para juegos en Razer", image: "img/razer.png" },
    { id: 29, title: "Razer Gold - $15", price: 15, category: "razer", description: "Para juegos en Razer", image: "img/razer.png" },
    { id: 30, title: "Razer Gold - $20", price: 20, category: "razer", description: "Para juegos en Razer", image: "img/razer.png" },
    { id: 31, title: "Razer Gold - $25", price: 25, category: "razer", description: "Para juegos en Razer", image: "img/razer.png" },
    { id: 32, title: "Razer Gold - $50", price: 50, category: "razer", description: "Para juegos en Razer", image: "img/razer.png" },
    { id: 33, title: "Razer Gold - $100", price: 100, category: "razer", description: "Para juegos en Razer", image: "img/razer.png" },
  ],
  roblox: [
    { id: 34, title: "Roblox Gift Card - $5", price: 5, category: "roblox", description: "Para Robux en Roblox", image: "img/roblox.png" },
    { id: 35, title: "Roblox Gift Card - $10", price: 10, category: "roblox", description: "Para Robux en Roblox", image: "img/roblox.png" },
    { id: 36, title: "Roblox Gift Card - $15", price: 15, category: "roblox", description: "Para Robux en Roblox", image: "img/roblox.png" },
    { id: 37, title: "Roblox Gift Card - $20", price: 20, category: "roblox", description: "Para Robux en Roblox", image: "img/roblox.png" },
    { id: 38, title: "Roblox Gift Card - $25", price: 25, category: "roblox", description: "Para Robux en Roblox", image: "img/roblox.png" },
    { id: 39, title: "Roblox Gift Card - $50", price: 50, category: "roblox", description: "Para Robux en Roblox", image: "img/roblox.png" },
    { id: 40, title: "Roblox Gift Card - $100", price: 100, category: "roblox", description: "Para Robux en Roblox", image: "img/roblox.png" },
  ],
  nintendo: [
    { id: 41, title: "Nintendo eShop - $5", price: 5, category: "nintendo", description: "Para Nintendo eShop", image: "img/nintendo.png" },
    { id: 42, title: "Nintendo eShop - $10", price: 10, category: "nintendo", description: "Para Nintendo eShop", image: "img/nintendo.png" },
    { id: 43, title: "Nintendo eShop - $15", price: 15, category: "nintendo", description: "Para Nintendo eShop", image: "img/nintendo.png" },
    { id: 44, title: "Nintendo eShop - $20", price: 20, category: "nintendo", description: "Para Nintendo eShop", image: "img/nintendo.png" },
    { id: 45, title: "Nintendo eShop - $25", price: 25, category: "nintendo", description: "Para Nintendo eShop", image: "img/nintendo.png" },
    { id: 46, title: "Nintendo eShop - $50", price: 50, category: "nintendo", description: "Para Nintendo eShop", image: "img/nintendo.png" },
    { id: 47, title: "Nintendo eShop - $100", price: 100, category: "nintendo", description: "Para Nintendo eShop", image: "img/nintendo.png" },
  ],
  apple: [
    { id: 48, title: "Apple iTunes - $5", price: 5, category: "apple", description: "Para Apple App Store e iTunes", image: "img/apple.png" },
    { id: 49, title: "Apple iTunes - $10", price: 10, category: "apple", description: "Para Apple App Store e iTunes", image: "img/apple.png" },
    { id: 50, title: "Apple iTunes - $15", price: 15, category: "apple", description: "Para Apple App Store e iTunes", image: "img/apple.png" },
    { id: 51, title: "Apple iTunes - $20", price: 20, category: "apple", description: "Para Apple App Store e iTunes", image: "img/apple.png" },
    { id: 52, title: "Apple iTunes - $25", price: 25, category: "apple", description: "Para Apple App Store e iTunes", image: "img/apple.png" },
    { id: 53, title: "Apple iTunes - $50", price: 50, category: "apple", description: "Para Apple App Store e iTunes", image: "img/apple.png" },
    { id: 54, title: "Apple iTunes - $100", price: 100, category: "apple", description: "Para Apple App Store e iTunes", image: "img/apple.png" },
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
  
  // Handle both formats: object {id, title, price, category} and dynamic parameters
  let cartItem
  
  if (typeof product === 'object' && product !== null) {
    // From script.js PRODUCTS array or product-details.html
    cartItem = {
      id: product.id || `${product.category}-${product.price}`,
      title: product.title || product.name || `${product.category} - $${product.price}`,
      price: parseFloat(product.price) || 0,
      category: product.category || '',
      image: product.image || getImageForCategory(product.category || ''),
      quantity: quantity || 1
    }
  } else {
    // Fallback for string ID (shouldn't normally happen)
    cartItem = { id: product, quantity: quantity || 1 }
  }
  
  // Check if item already exists
  const existingItem = cart.find((item) => item.id === cartItem.id)
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + (quantity || 1)
  } else {
    cart.push(cartItem)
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
    item.quantity = Math.max(1, parseInt(quantity) || 1)
  }
  saveCart(cart)
}

function updateCartUI() {
  const cart = getCart()
  const badgeElements = document.querySelectorAll("#cartBadge")
  
  let totalItems = 0
  cart.forEach(item => {
    const qty = parseInt(item.quantity) || 0
    totalItems += qty > 0 ? qty : 0
  })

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
    const qty = parseInt(item.quantity) || 1
    const price = parseFloat(item.price) || 0
    const itemTotal = price * qty
    const title = item.title || item.name || 'Producto'
    const image = item.image || getImageForCategory(item.category || '')
    
    if (qty > 0) {
      subtotal += itemTotal
    }
    
    const itemEl = document.createElement("div")
    itemEl.className = "flex items-center gap-4 p-4 bg-slate-700 rounded-lg mb-4"
    itemEl.innerHTML = `
      <div class="w-16 h-16 bg-slate-900 rounded flex-shrink-0 flex items-center justify-center overflow-hidden">
        <img src="${image}" alt="${title}" class="w-full h-full object-cover" onerror="this.src='img/default.png'">
      </div>
      <div class="flex-1 min-w-0">
        <h4 class="font-semibold text-sm break-words">${title}</h4>
        <p class="text-sm text-slate-400">$${price.toFixed(2)}</p>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0">
        <button class="text-slate-400 hover:text-white text-sm" onclick="updateCartItem('${item.id}', ${qty - 1})">
          <i class="fas fa-minus"></i>
        </button>
        <span class="w-6 text-center text-sm">${qty}</span>
        <button class="text-slate-400 hover:text-white text-sm" onclick="updateCartItem('${item.id}', ${qty + 1})">
          <i class="fas fa-plus"></i>
        </button>
        <button class="text-red-400 hover:text-red-300 ml-2" onclick="removeFromCart('${item.id}')">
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

function getImageForCategory(category) {
  const categoryImageMap = {
    'steam': 'img/steam.png',
    'playstation': 'img/playstation.png',
    'xbox': 'img/xbox.png',
    'razer': 'img/razer.png',
    'roblox': 'img/roblox.png',
    'nintendo': 'img/nintendo.png',
    'apple': 'img/apple.png',
  }
  return categoryImageMap[category] || 'img/default.png'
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
    const categoryNames = {
      steam: "Steam Gift Cards",
      playstation: "PlayStation Gift Cards",
      xbox: "Xbox Gift Cards",
      razer: "Razer Gold",
      roblox: "Roblox Gift Cards",
      nintendo: "Nintendo eShop",
      apple: "Apple iTunes"
    }
    titleEl.textContent = categoryNames[category] || category
  }

  const grid = document.getElementById("productsGrid")
  if (!grid) return

  grid.innerHTML = ""

  products.forEach((product) => {
    const card = document.createElement("div")
    card.className = "bg-slate-800 rounded-lg border border-slate-700 overflow-hidden card-hover cursor-pointer"
    
    const imageUrl = product.image || getImageForCategory(category) || 'img/default.png'
    
    card.innerHTML = `
            <div class="card-image h-48 bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center overflow-hidden">
                <img src="${imageUrl}" alt="${product.title}" class="w-full h-full object-cover">
            </div>
            <div class="p-6">
                <h3 class="text-lg font-bold mb-2">${product.title}</h3>
                <p class="text-slate-400 text-sm mb-4">${product.description}</p>
                <a href="product-details.html?product=${category}-${product.price}" class="btn-primary text-white py-2 px-4 rounded-lg text-sm font-semibold inline-block hover:opacity-90 transition">
                    Ver Detalles
                </a>
            </div>
        `
    grid.appendChild(card)
  })
}

// ============================================================================
// FUNCIONES DE CARRITO MEJORADAS
// ============================================================================

function toggleCartSidebar() {
  const sidebar = document.getElementById("cartSidebar")
  if (sidebar) {
    sidebar.classList.toggle("active")
    
    // Si se abre el carrito, actualizar el contenido
    if (sidebar.classList.contains("active")) {
      updateCartSidebar()
    }
  }
}

function closeCartSidebar() {
  const sidebar = document.getElementById("cartSidebar")
  if (sidebar) {
    sidebar.classList.remove("active")
  }
}

// ============================================================================
// INICIALIZACIÓN MEJORADA
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  console.log("Inicializando carrito...")
  
  // Carrito - Usar delegación de eventos para mejor compatibilidad
  document.addEventListener('click', function(e) {
    // Manejar clic en el botón del carrito
    if (e.target.closest('#cartButton')) {
      e.preventDefault()
      e.stopPropagation()
      toggleCartSidebar()
      return
    }
    
    // Manejar clic en el botón de cerrar carrito
    if (e.target.closest('#closeCart')) {
      e.preventDefault()
      e.stopPropagation()
      closeCartSidebar()
      return
    }
  })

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
  
  console.log("Carrito inicializado correctamente")
})

// Cerrar sidebar al hacer clic fuera - MEJORADO
document.addEventListener("click", (e) => {
  const sidebar = document.getElementById("cartSidebar")
  const cartBtn = document.getElementById("cartButton")
  
  if (!sidebar || !cartBtn) return
  
  const isClickInsideSidebar = sidebar.contains(e.target)
  const isClickOnCartButton = cartBtn.contains(e.target)
  
  if (sidebar.classList.contains("active") && !isClickInsideSidebar && !isClickOnCartButton) {
    sidebar.classList.remove("active")
  }
})

// Cerrar sidebar con tecla ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCartSidebar()
    closeProductModal()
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