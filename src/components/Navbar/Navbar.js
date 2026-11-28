import styles from "./Navbar.module.css";

export default class Navbar {
    /**
     *
     */
    constructor(container, routes = []) {
        this.container = this.getElement(container);
        this.routes = routes;
    }

    /**
     * 
     * @param {HTMLElement | string} el 
     */
    getElement(el) {
        return el && typeof el === "string" ? document.querySelector(el) : el;
    }

    render() {
        if (!this.container) return;

        this.container.className = styles.navbar__wrapper;

        const navLinks = this.routes.filter(route => route.showInNav).map(
            route => `
                <li class="${styles["navbar-item"]}">
                    <a href="${route.path}" data-link class="${styles["navbar-link"]}">
                        ${route.label}
                    </a>
                </li>
            `
        ).join("");

        this.container.innerHTML = `
            <div class="${styles.navbar}">
                <header class="${styles["navbar-header"]}">
                    <h3>Mi App</h3>
                </header>
                <section class="${styles["navbar-section"]}">
                    <ul>${navLinks}</ul>
                </section>
            </div>
        `;
    }
}