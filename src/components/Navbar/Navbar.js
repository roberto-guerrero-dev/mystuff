import styles from "./Navbar.module.css";

export default class Navbar {
    /**
     *
     */
    constructor(container, routes = []) {
        this.container = this.getEl(container);
        this.routes = routes;
    }

    /**
     * 
     * @param {HTMLElement | string} el 
     */
    getEl(el) {
        return el && typeof el === "string" ? 
        document.querySelector(el) : el instanceof HTMLElement ? el : null;
    }

    updateActiveLink(currentPath = window.location.pathname) {
        if (!this.container) return;

        const links = this.container.querySelectorAll('[data-link]');

        links.forEach(link => {
            const isCurrent = link.getAttribute('href') === currentPath;

            if (isCurrent) {
                link.setAttribute('aria-current', 'page');
            }
            else {
                link.removeAttribute('aria-current');
            }
        });
    }

    render() {
        if (!this.container) return;

        this.container.className = styles.navbar__wrapper;

        const navLinks = this.routes.filter(route => route.showInNav).map(
            route => `
                <li class="${styles["navbar-item"]}">
                    <a href="${route.path}" data-link class="${styles["navbar-link"]}">
                        <span>${route.icon || '🔗'}</span>
                        <span>${route.label}</span>
                    </a>
                </li>
            `
        ).join("");

        this.container.innerHTML = `
            <aside class="${styles.sidebar}">
                <header class="${styles["navbar-header"]}">
                    <h3>Mi App</h3>
                </header>
                <nav class="${styles["navbar-section"]}">
                    <ul class="${styles["navbar-list"]}">${navLinks}</ul>
                </nav>
            </aside>
        `;

        window.addEventListener('routechange', (e) => {
            this.updateActiveLink(e.detail.path);
        });

        this.updateActiveLink();
    }
}