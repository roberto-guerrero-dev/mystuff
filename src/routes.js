import { DashboardController } from './modules/dashboard/DashboardController.js';
import { HabitsController } from './modules/habits/HabitsController.js';
import { CheckInController } from './modules/checkin/CheckInController.js';

export const routes = [
    {
        path: '/',
        title: 'Panel Principal | Bitácora',
        label: 'Inicio',
        icon: '🏠',
        showInNav: true,
        controller: DashboardController
    },
    {
        path: '/habitos',
        title: 'Hábitos y Disciplina',
        label: 'Hábitos',
        icon: '🔗',
        showInNav: true,
        controller: HabitsController
    },
    {
        path: '/checkin',
        title: 'Check-in Diario',
        label: 'Check-in',
        icon: '📌',
        showInNav: true,
        controller: CheckInController
    }
];
