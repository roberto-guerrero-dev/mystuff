import './style.css'
import {routes} from './router/routes.js';
import { Router } from './router';
import Navbar from './components/Navbar/Navbar.js';

const root = document.querySelector('#app');

const router = new Router(routes, root);

const navbar = new Navbar("#navbar-app", routes);
navbar.render();
console.log(navbar);
