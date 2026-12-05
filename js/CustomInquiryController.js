/**
 * Controlador del constructor de consultas personalizadas por WhatsApp (SRP).
 */
export class CustomInquiryController {
  /**
   * @param {Object} options
   * @param {NodeListOf<HTMLElement>} options.spaceChips
   * @param {HTMLElement|null} options.previewEl
   * @param {HTMLAnchorElement|null} options.actionBtn
   * @param {import('./WhatsAppLinkBuilder.js').WhatsAppLinkBuilder} options.waBuilder
   */
  constructor({ spaceChips, previewEl, actionBtn, waBuilder }) {
    this.spaceChips = spaceChips;
    this.previewEl = previewEl;
    this.actionBtn = actionBtn;
    this.waBuilder = waBuilder;
  }

  init() {
    this.spaceChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const space = chip.getAttribute('data-space');
        this.updateActiveChip(chip);
        this.updateMessage(space);
      });
    });
  }

  updateActiveChip(activeChip) {
    this.spaceChips.forEach((c) => {
      const isActive = c === activeChip;
      c.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      if (isActive) {
        c.classList.remove(
          'bg-light-surface-container-low',
          'text-light-on-surface-variant',
          'border',
          'border-light-outline-variant'
        );
        c.classList.add('bg-light-primary', 'text-light-on-primary');
      } else {
        c.classList.remove('bg-light-primary', 'text-light-on-primary');
        c.classList.add(
          'bg-light-surface-container-low',
          'text-light-on-surface-variant',
          'border',
          'border-light-outline-variant'
        );
      }
    });
  }

  updateMessage(space) {
    const message = `Hola Maquita. Art, busco piezas de macramé para: ${space}.`;
    if (this.previewEl) {
      this.previewEl.textContent = `"${message}"`;
    }
    if (this.actionBtn) {
      this.actionBtn.setAttribute('href', this.waBuilder.build(message));
    }
  }
}
