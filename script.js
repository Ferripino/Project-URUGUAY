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
// GESTIÓN DE CARRITO (localStorage) - ACTUALIZADO PARA UYU
// ============================================================================

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || []
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart))
  updateCartUI()
}

async function addToCart(product, quantity = 1) {
  const cart = getCart()
  
  let cartItem
  
  if (typeof product === 'object' && product !== null) {
    // Obtener precio en UYU desde precios.json
    let priceUYU = product.price;
    let denomination = product.denomination || product.price;
    
    try {
      // Si el producto tiene denominación en USD, buscar el precio en UYU
      if (denomination && product.category) {
        const response = await fetch('precios.json');
        const precios = await response.json();
        
        const categoryMap = {
          'steam': 'steam',
          'playstation': 'playstation',
          'xbox': 'xbox',
          'razer': 'razer_gold',
          'roblox': 'roblox',
          'nintendo': 'nintendo',
          'apple': 'itunes'
        };
        
        const categoryKey = categoryMap[product.category];
        if (categoryKey && precios[categoryKey]) {
          const precioData = precios[categoryKey].find(item => 
            item.denominacion === parseInt(denomination)
          );
          if (precioData) {
            priceUYU = precioData.precio_uyu;
          }
        }
      }
    } catch (error) {
      console.error('Error cargando precio UYU:', error);
    }
    
    cartItem = {
      id: product.id || `${product.category}-${denomination}`,
      title: product.title || product.name || `${product.category} - $${denomination} USD`,
      price: priceUYU,
      platform: product.category || product.platform || 'generic',
      denomination: parseInt(denomination) || 0,
      category: product.category || '',
      image: product.image || getImageForCategory(product.category || ''),
      quantity: quantity || 1,
      unit_price: priceUYU,
      description: product.description || `Gift Card ${product.category} - Valor USD ${denomination}`
    }
  } else {
    cartItem = { 
      id: product, 
      quantity: quantity || 1,
      platform: 'generic',
      denomination: 0,
      unit_price: 0,
      price: 0,
      title: 'Producto',
      category: 'generic'
    }
  }
  
  const existingItem = cart.find((item) => item.id === cartItem.id)
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + (quantity || 1)
  } else {
    cart.push(cartItem)
  }

  saveCart(cart)
  showNotification("Producto agregado al carrito", "success")
  
  // 🔥 MANTENER EL CARRITO ABIERTO DESPUÉS DE AGREGAR
  keepCartOpen()
  
  console.log("🛒 Producto agregado al carrito:", cartItem);
}

function removeFromCart(productId) {
  let cart = getCart()
  cart = cart.filter((item) => item.id !== productId)
  saveCart(cart)
  
  // 🔥 MANTENER EL CARRITO ABIERTO DESPUÉS DE ELIMINAR
  keepCartOpen()
  
  showNotification("Producto eliminado del carrito", "info")
}

function updateCartItem(productId, quantity) {
  const cart = getCart()
  const item = cart.find((item) => item.id === productId)
  if (item) {
    item.quantity = Math.max(1, parseInt(quantity) || 1)
  }
  saveCart(cart)
  
  // 🔥 MANTENER EL CARRITO ABIERTO DESPUÉS DE ACTUALIZAR
  keepCartOpen()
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
    if (subtotalEl) subtotalEl.textContent = "$0.00 UYU"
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
        <p class="text-sm text-slate-400">$${price} UYU</p>
        <p class="text-xs text-cyan-400">USD ${item.denomination || 'N/A'}</p>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0">
        <button class="text-slate-400 hover:text-white text-sm quantity-btn" onclick="updateCartItem('${item.id}', ${qty - 1})">
          <i class="fas fa-minus"></i>
        </button>
        <span class="w-6 text-center text-sm">${qty}</span>
        <button class="text-slate-400 hover:text-white text-sm quantity-btn" onclick="updateCartItem('${item.id}', ${qty + 1})">
          <i class="fas fa-plus"></i>
        </button>
        <button class="text-red-400 hover:text-red-300 ml-2 remove-from-cart" onclick="removeFromCart('${item.id}')">
          <i class="fas fa-trash text-sm"></i>
        </button>
      </div>
    `
    container.appendChild(itemEl)
  })

  if (subtotalEl) {
    subtotalEl.textContent = `$${subtotal} UYU`
  }
}

// 🔥 NUEVA FUNCIÓN: Mantener el carrito abierto
function keepCartOpen() {
  const sidebar = document.getElementById("cartSidebar")
  if (sidebar) {
    sidebar.classList.add("active")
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
  priceEl.textContent = `$${product.price} UYU`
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

async function loadProductListing() {
  const params = new URLSearchParams(window.location.search)
  const category = params.get("category") || "steam"
  
  let products = [];
  
  try {
    const response = await fetch('precios.json');
    const precios = await response.json();
    
    const categoryMap = {
      'steam': 'steam',
      'playstation': 'playstation',
      'xbox': 'xbox',
      'razer': 'razer_gold',
      'roblox': 'roblox',
      'nintendo': 'nintendo',
      'apple': 'itunes'
    };
    
    const categoryKey = categoryMap[category];
    if (categoryKey && precios[categoryKey]) {
      products = precios[categoryKey].map(item => ({
        id: `${category}-${item.denominacion}`,
        title: `${getCategoryName(category)} - $${item.denominacion} USD`,
        price: item.precio_uyu,
        denomination: item.denominacion,
        category: category,
        platform: category,
        description: `Tarjeta de regalo digital para ${getCategoryName(category)}`,
        image: getImageForCategory(category)
      }));
    }
  } catch (error) {
    console.error('Error cargando productos:', error);
    products = PRODUCTS[category] || [];
  }

  const titleEl = document.getElementById("categoryTitle")
  if (titleEl) {
    titleEl.textContent = getCategoryName(category)
  }

  const grid = document.getElementById("productsGrid")
  if (!grid) return

  grid.innerHTML = ""

  products.forEach((product) => {
    const cardLink = document.createElement("a")
    const productUrl = `product-details.html?product=${category}-${product.denomination || product.price}`
    cardLink.href = productUrl
    cardLink.className = "block bg-slate-800 rounded-lg border border-slate-700 overflow-hidden card-hover cursor-pointer no-underline"
    
    const imageUrl = product.image || getImageForCategory(category) || 'img/default.png'
    
    cardLink.innerHTML = `
        <div class="card-image h-48 bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center overflow-hidden">
            <img src="${imageUrl}" alt="${product.title}" class="w-full h-full object-cover">
        </div>
        <div class="p-6">
            <h3 class="text-lg font-bold mb-2 text-white">${product.title}</h3>
            <p class="text-slate-400 text-sm mb-2">${product.description}</p>
            <p class="text-cyan-400 font-bold text-lg mb-4">$${product.price} UYU</p>
            <div class="bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-2 px-4 rounded-lg text-sm font-semibold inline-block hover:opacity-90 transition w-full text-center">
                Ver Detalles
            </div>
        </div>
    `
    grid.appendChild(cardLink)
})
}

function getCategoryName(category) {
  const categoryNames = {
    steam: "Steam Gift Cards",
    playstation: "PlayStation Gift Cards",
    xbox: "Xbox Gift Cards",
    razer: "Razer Gold",
    roblox: "Roblox Gift Cards",
    nintendo: "Nintendo eShop",
    apple: "Apple iTunes"
  }
  return categoryNames[category] || category
}

// ============================================================================
// FUNCIONES DE CARRITO MEJORADAS
// ============================================================================

function toggleCartSidebar() {
  const sidebar = document.getElementById("cartSidebar")
  if (sidebar) {
    sidebar.classList.toggle("active")
    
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
  
  document.addEventListener('click', function(e) {
    if (e.target.closest('#cartButton')) {
      e.preventDefault()
      e.stopPropagation()
      toggleCartSidebar()
      return
    }
    
    if (e.target.closest('#closeCart')) {
      e.preventDefault()
      e.stopPropagation()
      closeCartSidebar()
      return
    }
  })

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

  const mobileMenuToggle = document.getElementById("mobileMenuToggle")
  const mobileMenu = document.getElementById("mobileMenu")

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("active")
      document.getElementById("mobileMenuOverlay").classList.toggle("active")
    })
  }

  if (document.getElementById("productsGrid")) {
    loadProductListing()
  }

  updateCartUI()
  updateFavoritesUI()
  
  console.log("Carrito inicializado correctamente")
})

// 🔥 MODIFICADO: Event listener para cerrar carrito al hacer clic fuera - CON EXCEPCIONES
document.addEventListener("click", (e) => {
  const sidebar = document.getElementById("cartSidebar")
  const cartBtn = document.getElementById("cartButton")
  
  if (!sidebar || !cartBtn) return
  
  const isClickInsideSidebar = sidebar.contains(e.target)
  const isClickOnCartButton = cartBtn.contains(e.target)
  const isClickOnRemoveButton = e.target.closest('.remove-from-cart')
  const isClickOnQuantityButton = e.target.closest('.quantity-btn')
  
  // 🔥 DETECTAR CLIC EN BOTONES RELACIONADOS CON PRODUCTOS
  const isClickOnProductAction = 
    e.target.closest('.btn-add-to-cart') ||
    e.target.closest('.add-to-cart') ||
    e.target.closest('.btn-primary') ||
    e.target.closest('a[href*="product-details"]') ||
    e.target.closest('button[onclick*="addToCart"]') ||
    e.target.closest('button[onclick*="openProductModal"]')
  
  // 🔥 SOLO CERRAR SI NO ES CLIC EN NINGÚN BOTÓN RELACIONADO CON EL CARRITO
  if (sidebar.classList.contains("active") && 
      !isClickInsideSidebar && 
      !isClickOnCartButton &&
      !isClickOnRemoveButton &&
      !isClickOnQuantityButton &&
      !isClickOnProductAction) {
    sidebar.classList.remove("active")
  }
})

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCartSidebar()
    closeProductModal()
  }
})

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

      document.getElementById("mobileMenu")?.classList.remove("active")
      document.getElementById("mobileMenuOverlay")?.classList.remove("active")
    }
  })
})

document.querySelectorAll("#mobileMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    document.getElementById("mobileMenu").classList.remove("active")
  })
})