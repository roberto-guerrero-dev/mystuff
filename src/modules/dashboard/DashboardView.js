import template from './dashboard.html?raw';

export class DashboardView {
    /**
     * @param {HTMLElement} container
     */
    constructor(container) {
        this.container = container;
    }

    /**
     * @param {{ today: string, pendingCheckIn: boolean, habitsCompleted: number, habitsTotal: number }} data
     */
    render(data) {
        this.container.innerHTML = template;

        this.#setText('today', data.today);
        this.#setText(
            'checkInStatus',
            data.pendingCheckIn ? 'Pendiente de registrar' : 'Completado hoy'
        );
        this.#setText(
            'checkInActionLabel',
            data.pendingCheckIn ? 'Hacer Check-in' : 'Ver registro'
        );
        this.#setText(
            'habitsSummary',
            `${data.habitsCompleted} de ${data.habitsTotal} completados`
        );
    }

    destroy() {
        this.container.innerHTML = '';
    }

    #setText(field, value) {
        const el = this.container.querySelector(`[data-bind="${field}"]`);
        if (el) el.textContent = value;
    }
}
