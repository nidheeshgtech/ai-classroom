/**
 * <app-header
 *    variant="brand|back|title|minimal"
 *    title="Screen Title"
 *    dark
 *    avatar-src="../assets/images/avatar-sarah.svg"
 *    back-href="home.html"
 * ></app-header>
 *
 * Shared TopAppBar. One component covers every header shape seen across the
 * 12 screens:
 *   brand   — logo + wordmark left, avatar right (Home, Create Lesson, Teacher Setup)
 *   back    — back chevron + wordmark, no avatar (Teacher Setup minimal shell)
 *   title   — back chevron + centered/left title + avatar (Lesson Details, Notifications, Profile)
 *   minimal — back chevron only (Classroom Mode uses its own status pill, composed separately)
 */
export class AppHeader extends HTMLElement {
  static get observedAttributes() {
    return ['variant', 'title', 'dark', 'avatar-src', 'back-href'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const variant = this.getAttribute('variant') || 'brand';
    const title = this.getAttribute('title') || '';
    const dark = this.hasAttribute('dark');
    const avatarSrc = this.getAttribute('avatar-src');
    const backHref = this.getAttribute('back-href') || 'javascript:history.back()';

    this.classList.add('app-header');
    this.classList.toggle('app-header--dark', dark);
    this.setAttribute('role', 'banner');

    const backButton = `
      <a class="app-header__back" href="${backHref}" aria-label="Go back">
        <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
      </a>
    `;

    const brandLockup = `
      <a class="app-header__brand" href="home.html" aria-label="EduMind AI home">
        <span class="material-symbols-outlined app-header__logo" aria-hidden="true">auto_awesome</span>
        <span class="app-header__wordmark">EduMind AI</span>
      </a>
    `;

    const avatar = avatarSrc
      ? `<a class="app-header__avatar" href="profile.html" aria-label="Your profile">
           <img src="${avatarSrc}" alt="" />
         </a>`
      : '';

    let inner = '';
    if (variant === 'brand') {
      inner = `${brandLockup}${avatar ? `<div class="app-header__actions">${avatar}</div>` : ''}`;
    } else if (variant === 'back') {
      this.classList.add('app-header--minimal');
      inner = `${backButton}<span class="app-header__wordmark">EduMind AI</span>`;
    } else if (variant === 'title') {
      inner = `
        <div class="app-header__actions">${backButton}<h1 class="app-header__title">${title}</h1></div>
        ${avatar ? `<div class="app-header__actions">${avatar}</div>` : ''}
      `;
    } else if (variant === 'minimal') {
      this.classList.add('app-header--minimal');
      inner = backButton;
    }

    this.innerHTML = inner;
  }
}

customElements.define('app-header', AppHeader);
