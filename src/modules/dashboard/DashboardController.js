import { HabitModel } from '../../models/HabitModel.js';
import { CheckInModel } from '../../models/CheckInModel.js';
import { DashboardView } from './DashboardView.js';

export class DashboardController {
    /**
     * @param {HTMLElement} rootElement
     */
    constructor(rootElement) {
        this.habitModel = new HabitModel();
        this.checkInModel = new CheckInModel();
        this.view = new DashboardView(rootElement);
    }

    init() {
        const today = new Date().toLocaleDateString('es-ES', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        const habitsSummary = this.habitModel.getSummary();

        this.view.render({
            today,
            pendingCheckIn: this.checkInModel.isPendingToday(),
            habitsCompleted: habitsSummary.completed,
            habitsTotal: habitsSummary.total
        });
    }

    destroy() {
        this.view.destroy();
    }
}
