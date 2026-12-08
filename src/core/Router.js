import { hydrateComponents } from './dataApi.js';

/**
 * SPA Router that manages MVC Controller mount/destroy lifecycles.
 */
export class Router {
    /**
     * @param {Array<{path: string, title?: string, controller?: Function, view?: Function}>} routes
     * @param {HTMLElement} rootElement
     */
    constructor(routes, rootElement) {
        this.routes = routes;
        this.root = rootElement;
        this.currentController = null;
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-link]');
            if (link) {
                e.preventDefault();
                this.navigate(link.getAttribute('href'));
            }
        });

        window.addEventListener('popstate', () => this.handleRoute());
        this.handleRoute();
    }

    navigate(url) {
        if (url === window.location.pathname) return;
        history.pushState(null, null, url);
        this.handleRoute();
    }

    handleRoute() {
        const currentPath = window.location.pathname;

        const route = this.routes.find((r) => r.path === currentPath)
            || this.routes.find((r) => r.path === '/404')
            || this.routes.find((r) => r.path === '/');

        if (!route) return;

        if (route.title) {
            document.title = route.title;
        }

        if (this.currentController && typeof this.currentController.destroy === 'function') {
            this.currentController.destroy();
            this.currentController = null;
        }

        this.root.innerHTML = '';

        if (route.controller) {
            this.currentController = new route.controller(this.root);
            if (typeof this.currentController.init === 'function') {
                this.currentController.init();
            }
        } else if (typeof route.view === 'function') {
            const viewElement = route.view();
            this.root.appendChild(viewElement);
        }

        hydrateComponents(this.root);

        window.dispatchEvent(new CustomEvent('routechange', {
            detail: { path: currentPath }
        }));
    }
}
