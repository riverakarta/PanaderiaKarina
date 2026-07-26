/**
 * DATOS DE PRODUCTOS Y LÓGICA DE FILTRADO
 * Panadería Artesanal "Masa & Origen"
 */

const PRODUCTS_DATA = [
  {
    id: 1,
    name: 'Pan de Masa Madre Rústico',
    category: 'masa-madre',
    price: 4.50,
    badge: 'Fermentación 48h',
    image: 'assets/sourdough_bread.jpg',
    alt: 'Pan artesanal de masa madre con harina espolvoreada y miga alveolada',
    description: 'Elaborado con 100% harina orgánica y fermentación lenta de 48 horas. Crocante por fuera, esponjoso por dentro.'
  },
  {
    id: 2,
    name: 'Croissant Francés de Mantequilla',
    category: 'viennoiserie',
    price: 2.80,
    badge: 'Mantequilla AOP',
    image: 'assets/croissants.jpg',
    alt: 'Croissants franceses dorados y hojaldrados apilados sobre tabla rústica',
    description: 'Laminado a mano con mantequilla de alta pureza. Capas crujientes y un aroma irresistible.'
  },
  {
    id: 3,
    name: 'Tarta Artesanal de Frutos Rojos',
    category: 'pasteleria',
    price: 5.20,
    badge: 'Especial del Chef',
    image: 'assets/artisan_pastry.jpg',
    alt: 'Tarta gourmet de frutas de la estación sobre base de crema pastelera',
    description: 'Base sablée crujiente, suave crema diplomática de vainilla Bourbon y frutos rojos frescos.'
  },
  {
    id: 4,
    name: 'Café Espresso & Latte Artesanal',
    category: 'bebidas',
    price: 3.50,
    badge: 'Grano Especialidad',
    image: 'assets/bakery_coffee.jpg',
    alt: 'Taza de café latte con arte en espuma junto a un rollo de canela',
    description: 'Granos de especialidad 100% arábica de origen ético, tostados semanalmente en casa.'
  },
  {
    id: 5,
    name: 'Baguette Tradicional Parisina',
    category: 'masa-madre',
    price: 2.20,
    badge: 'Horneado Diario',
    image: 'assets/sourdough_bread.jpg',
    alt: 'Baguette crujiente estilo francés horneada al carbón',
    description: 'Corteza dorada y miga alveolar húmeda. Ideal para acompañar tus comidas diarias.'
  },
  {
    id: 6,
    name: 'Pain au Chocolat Supreme',
    category: 'viennoiserie',
    price: 3.20,
    badge: 'Cacao 70%',
    image: 'assets/croissants.jpg',
    alt: 'Hojaldre relleno de dos barras de chocolate negro 70% cacao',
    description: 'Masa de croissant hojaldrada rellena de barras de rico chocolate negro artesanal.'
  }
];

/**
 * Renderiza las tarjetas de productos en el contenedor especificado
 * @param {Array} products - Lista de productos a mostrar
 */
function renderProducts(products) {
  const container = document.getElementById('products-grid-container');
  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = `<p class="text-center" style="grid-column: 1/-1; padding: 2rem;">No se encontraron productos en esta categoría.</p>`;
    return;
  }

  container.innerHTML = products.map(product => `
    <article class="product-card reveal active" data-category="${product.category}">
      <div class="product-img-box">
        <img src="${product.image}" alt="${product.alt}" loading="lazy">
        <span class="product-tag">${product.badge}</span>
      </div>
      <div class="product-content">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">$${product.price.toFixed(2)}</span>
          <button class="btn btn-primary btn-sm add-to-cart-btn" data-id="${product.id}">
            🛒 Agregar
          </button>
        </div>
      </div>
    </article>
  `).join('');

  // Re-adjuntar eventos de "Agregar al carrito" a los nuevos botones
  attachAddToCartEvents();

  if (typeof window.initScrollObserver === 'function') {
    window.initScrollObserver();
  }
}

/**
 * Inicializa los filtros por categorías
 */
function initCategoryFilters() {
  const filterChips = document.querySelectorAll('.filter-chip');
  if (!filterChips.length) return;

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      // Remover clase active de todos los chips
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const selectedCategory = chip.getAttribute('data-filter');

      if (selectedCategory === 'all') {
        renderProducts(PRODUCTS_DATA);
      } else {
        const filtered = PRODUCTS_DATA.filter(p => p.category === selectedCategory);
        renderProducts(filtered);
      }
    });
  });
}

// Exportar funciones o ejecutar en DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(PRODUCTS_DATA);
  initCategoryFilters();
});
