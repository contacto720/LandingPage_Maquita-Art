import { MAQUITA_CONFIG } from './config.js';
import { WhatsAppLinkBuilder } from './WhatsAppLinkBuilder.js';
import { QuickViewModal } from './QuickViewModal.js';
import { CatalogController } from './CatalogController.js';
import { CustomInquiryController } from './CustomInquiryController.js';
import { MobileMenuController } from './MobileMenuController.js';

/**
 * Punto de entrada de la aplicación (Composición e Inyección de Dependencias).
 */
document.addEventListener('DOMContentLoaded', () => {
  const waBuilder = new WhatsAppLinkBuilder(MAQUITA_CONFIG.whatsappPhone);

  const quickViewModal = new QuickViewModal({
    modalEl: document.getElementById('quick-view-modal'),
    waBuilder,
  });

  const catalog = new CatalogController({
    gridEl: document.getElementById('product-grid'),
    filterChips: document.querySelectorAll('.filter-chip'),
    products: MAQUITA_CONFIG.products,
    waBuilder,
    quickViewModal,
  });
  catalog.init();

  const customInquiry = new CustomInquiryController({
    spaceChips: document.querySelectorAll('.space-chip'),
    previewEl: document.getElementById('custom-wa-preview'),
    actionBtn: document.getElementById('custom-wa-btn'),
    waBuilder,
  });
  customInquiry.init();

  const mobileMenu = new MobileMenuController({
    toggleBtn: document.getElementById('menu-toggle-btn'),
    menuEl: document.getElementById('mobile-menu'),
  });
  mobileMenu.init();
});
