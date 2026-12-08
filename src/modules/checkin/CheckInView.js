import template from './checkin.html?raw';

export class CheckInView {
    #handlers = {};
    #onSubmit;
    #onClick;

    /**
     * @param {HTMLElement} container
     */
    constructor(container) {
        this.container = container;

        this.#onSubmit = (e) => {
            const form = e.target.closest('[data-checkin-form]');
            if (!form) return;
            e.preventDefault();

            if (this.#handlers.onSave) {
                this.#handlers.onSave({
                    mood: form.elements.mood?.value,
                    note: form.elements.note?.value
                });
            }
        };

        this.#onClick = (e) => {
            const clearBtn = e.target.closest('[data-action="clear"]');
            if (!clearBtn) return;

            if (this.#handlers.onClear) {
                this.#handlers.onClear();
            }
        };
    }

    /**
     * @param {{ onSave?: Function, onClear?: Function }} handlers
     */
    bindEvents(handlers) {
        this.#handlers = handlers;
        this.container.addEventListener('submit', this.#onSubmit);
        this.container.addEventListener('click', this.#onClick);
    }

    /**
     * @param {{ todayKey: string, entry: { mood: string, note: string } | null }} data
     */
    render({ todayKey, entry }) {
        if (!this.container.querySelector('[data-checkin-form]')) {
            this.container.innerHTML = template;
        }

        const statusEl = this.container.querySelector('[data-bind="status"]');
        if (statusEl) {
            statusEl.textContent = entry
                ? `Registrado hoy (${todayKey}) — Estado: ${entry.mood}`
                : `Pendiente de registrar (${todayKey})`;
        }

        const form = this.container.querySelector('[data-checkin-form]');
        if (form) {
            form.elements.mood.value = entry?.mood || 'Enfocado';
            form.elements.note.value = entry?.note || '';
        }
    }

    destroy() {
        this.container.removeEventListener('submit', this.#onSubmit);
        this.container.removeEventListener('click', this.#onClick);
        this.container.innerHTML = '';
    }
}
