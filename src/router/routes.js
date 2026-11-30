import { DashBoardView } from "../views/DashboardView";

export const routes = [
    {
        path: '/',
        title: 'Panel Principal | Bitácora',
        label: 'Inicio',
        icon: '🏠',
        showInNav: true,
        view: DashBoardView
    },
    {
        path: '/habitos',
        title: 'Hábitos y Disciplina',
        label: 'Hábitos',
        icon: '🔗',
        showInNav: true,
        view: () => {
            const div = document.createElement('div');
            div.innerHTML = '<h2>Vista de Hábitos (en construcción)</h2><a href="/" data-link> ← Volver </a>';

            return div;
        }
    },
    {
        path: '/checkin',
        title: 'Check-in Diario',
        label: 'Check-in',
        icon: '📌',
        showInNav: true,
        view: () => {
            const div = document.createElement('div');
            div.innerHTML = '<h2>Vista de Check-in (en construcción)</h2><a href="/" data-link>← Volver</a>';
            return div;
        }
    }
];