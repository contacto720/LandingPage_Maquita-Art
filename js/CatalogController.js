/**
 * Controlador de catálogo, filtrado por categoría y disparo de Vista Rápida (SRP + DRY).
 */
export class CatalogController {
  /**
   * @param {Object} options
   * @param {HTMLElement|null} options.gridEl
   * @param {NodeListOf<HTMLElement>} options.filterChips
   * @param {Array<Object>} options.products
   * @param {import('./WhatsAppLinkBuilder.js').WhatsAppLinkBuilder} options.waBuilder
   * @param {import('./QuickViewModal.js').QuickViewModal} [options.quickViewModal]
   */
  constructor({ gridEl, filterChips, products, waBuilder, quickViewModal }) {
    this.gridEl = gridEl;
    this.filterChips = filterChips;
    this.products = products;
    this.waBuilder = waBuilder;
    this.quickViewModal = quickViewModal;
  }

  init() {
    this.renderProducts();
    this.bindFilters();
  }

  renderProducts() {
    if (!this.gridEl) return;
    this.gridEl.innerHTML = '';

    this.products.forEach((product) => {
      const card = this.createProductCard(product);
      this.gridEl.appendChild(card);
    });
  }

  createProductCard(product) {
    const article = document.createElement('article');
    article.setAttribute('data-category', product.category);
    article.setAttribute('data-component-id', 'card-action');
    article.setAttribute('data-component-type', 'card');
    article.setAttribute('data-component-variant', 'action');
    article.className =
      'product-card h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between';

    const waUrl = this.waBuilder.build(product.waMessage);
    const imgPos = product.imagePosition || 'object-center';

    article.innerHTML = `
      <div>
        <button type="button" data-quick-view class="w-full block text-left overflow-hidden focus:outline-none group" aria-label="Vista rápida de ${product.title}">
          <img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async" class="w-full h-60 object-cover ${imgPos} transition-transform duration-300 group-hover:scale-105">
        </button>
        <div class="p-gutter-lg flex flex-col gap-gutter-xs">
          <span class="font-label text-label-sm text-light-on-surface-variant uppercase" data-design-text-token="label-sm">${product.categoryLabel}</span>
          <div class="flex items-baseline justify-between gap-gutter-sm">
            <h3 class="font-headline text-title-lg text-light-on-surface" data-design-text-token="title-lg">${product.title}</h3>
            <span class="font-label text-label-sm text-light-primary tabular-nums shrink-0" data-design-text-token="label-sm">${product.price}</span>
          </div>
          <p class="font-body text-body-md text-light-on-surface-variant line-clamp-2" data-design-text-token="body-md">
            ${product.description}
          </p>
        </div>
      </div>
      <footer class="px-gutter-lg pb-gutter-lg flex flex-col gap-gutter-xs">
        <button type="button" data-quick-view class="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface font-body text-label-lg hover:bg-light-surface-container transition-colors duration-state-change ease-state-change">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">visibility</span>
          <span data-design-text-token="label-lg">Vista rápida</span>
        </button>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-whatsapp text-on-whatsapp font-body text-label-lg hover:opacity-95 transition-opacity duration-state-change ease-state-change">
          <span class="material-symbols-outlined text-title-md" aria-hidden="true">chat</span>
          <span data-design-text-token="label-lg">Pedir por WhatsApp</span>
        </a>
      </footer>
    `;

    article.querySelectorAll('[data-quick-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (this.quickViewModal) {
          this.quickViewModal.open(product);
        }
      });
    });

    return article;
  }

  bindFilters() {
    this.filterChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const selected = chip.getAttribute('data-filter');
        this.updateActiveChip(chip);
        this.filterCards(selected);
      });
    });
  }

  updateActiveChip(activeChip) {
    this.filterChips.forEach((c) => {
      const isActive = c === activeChip;
      c.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        c.classList.remove(
          'bg-light-surface-container-lowest',
          'text-light-on-surface-variant',
          'border',
          'border-light-outline-variant'
        );
        c.classList.add('bg-light-primary', 'text-light-on-primary');
      } else {
        c.classList.remove('bg-light-primary', 'text-light-on-primary');
        c.classList.add(
          'bg-light-surface-container-lowest',
          'text-light-on-surface-variant',
          'border',
          'border-light-outline-variant'
        );
      }
    });
  }

  filterCards(selectedCategory) {
    if (!this.gridEl) return;
    const cards = this.gridEl.querySelectorAll('.product-card');
    cards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      if (selectedCategory === 'todo' || cat === selectedCategory) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }
}
