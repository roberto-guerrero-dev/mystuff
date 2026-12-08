import { BaseComponent } from '../core/BaseComponent.js';
import { registerInit } from '../core/dataApi.js';

export class Navbar extends BaseComponent {
    #onRouteChange;

    static get NAME() {
        return 'navbar';
    }

    static get Default() {
        return {
            title: 'Mi App',
            routes: []
        };
    }

    /**
     * @param {HTMLElement} element
     * @param {{ title?: string, routes?: Array }} [config]
     */
    constructor(element, config = {}) {
        super(element, config);
        this.#onRouteChange = (e) => this.updateActiveLink(e.detail?.path);
        this.render();
        this.initEvents();
    }

    initEvents() {
        window.addEventListener('routechange', this.#onRouteChange);
        this.updateActiveLink();
    }

    render() {
        if (!this.element) return;

        this.element.classList.add('navbar__wrapper');

        const routes = Array.isArray(this.config.routes) ? this.config.routes : [];
        const navLinks = routes
            .filter((route) => route.showInNav)
            .map(
                (route) => `
                <li class="navbar-item">
                    <a href="${route.path}" data-link class="navbar-link">
                        <span>${route.icon || '🔗'}</span>
                        <span>${route.label}</span>
                    </a>
                </li>
            `
            )
            .join('');

        this.element.innerHTML = `
            <aside class="sidebar">
                <header class="navbar-header">
                    <h3>${this.config.title}</h3>
                </header>
                <nav class="navbar-section" aria-label="Navegación principal">
                    <ul class="navbar-list">${navLinks}</ul>
                </nav>
            </aside>
        `;
    }

    updateActiveLink(currentPath = window.location.pathname) {
        if (!this.element) return;

        this.element.querySelectorAll('[data-link]').forEach((link) => {
            const isCurrent = link.getAttribute('href') === currentPath;
            link.classList.toggle('active', isCurrent);
            if (isCurrent) {
                link.setAttribute('aria-current', 'page');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    dispose() {
        window.removeEventListener('routechange', this.#onRouteChange);
        super.dispose();
    }
}

registerInit('navbar', Navbar);
