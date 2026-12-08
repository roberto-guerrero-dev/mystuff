import './styles/tokens.css';
import './styles/base.css';
import './styles/components/sidebar.css';

import { routes } from './routes.js';
import { Router } from './core/Router.js';
import { initDataApi, hydrateComponents } from './core/dataApi.js';
import { Navbar } from './components/Navbar.js';

initDataApi();

const navbarEl = document.querySelector('#navbar-app');
if (navbarEl) {
    Navbar.getOrCreateInstance(navbarEl, { routes });
}

hydrateComponents(document);

const root = document.querySelector('#app');
new Router(routes, root);
