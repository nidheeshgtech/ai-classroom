import { NAV_ITEMS } from '../data/nav-items.js';

/**
 * <app-bottom-nav active="home"></app-bottom-nav>
 *
 * Floating pill navigation shared by every screen. Renders from NAV_ITEMS
 * (data/nav-items.js) rather than hard-coded markup, so updating the tab set
 * means editing one data file — the same shape a SwiftUI TabView would want.
 *
 * Attributes:
 *   active   — id of the current tab (matches NAV_ITEMS[].id)
 *   base-path — prefix to prepend to each href (default: '')
 */
export class AppBottomNav extends HTMLElement {
  static get observedAttributes() {
    return ['active'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const active = this.getAttribute('active');
    const basePath = this.getAttribute('base-path') || '';

    this.setAttribute('role', 'navigation');
    this.setAttribute('aria-label', 'Primary');
    this.classList.add('app-bottom-nav');

    this.innerHTML = NAV_ITEMS.map((item) => {
      const isActive = item.id === active;
      return `
        <a
          class="app-bottom-nav__link"
          href="${basePath}${item.href}"
          aria-current="${isActive ? 'page' : 'false'}"
          aria-label="${item.label}"
        >
          <span class="material-symbols-outlined app-bottom-nav__icon" aria-hidden="true">${item.icon}</span>
        </a>
      `;
    }).join('');
  }
}

customElements.define('app-bottom-nav', AppBottomNav);
