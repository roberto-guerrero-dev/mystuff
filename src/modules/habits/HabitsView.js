import template from './habits.html?raw';

export class HabitsView {
    #handlers = {};
    #onSubmit;
    #onClick;
    #onChange;

    /**
     * @param {HTMLElement} container
     */
    constructor(container) {
        this.container = container;

        this.#onSubmit = (e) => {
            const form = e.target.closest('[data-habit-form]');
            if (!form) return;
            e.preventDefault();

            const input = form.elements.habitName;
            const value = input ? input.value : '';
            if (this.#handlers.onAdd && value.trim()) {
                this.#handlers.onAdd(value);
                form.reset();
                input?.focus();
            }
        };

        this.#onClick = (e) => {
            const deleteBtn = e.target.closest('[data-action="delete"]');
            if (!deleteBtn) return;

            const item = deleteBtn.closest('[data-habit-id]');
            if (item && this.#handlers.onDelete) {
                this.#handlers.onDelete(item.dataset.habitId);
            }
        };

        this.#onChange = (e) => {
            const checkbox = e.target.closest('[data-action="toggle"]');
            if (!checkbox) return;

            const item = checkbox.closest('[data-habit-id]');
            if (item && this.#handlers.onToggle) {
                this.#handlers.onToggle(item.dataset.habitId);
            }
        };
    }

    /**
     * @param {{ onAdd?: Function, onToggle?: Function, onDelete?: Function }} handlers
     */
    bindEvents(handlers) {
        this.#handlers = handlers;
        this.container.addEventListener('submit', this.#onSubmit);
        this.container.addEventListener('click', this.#onClick);
        this.container.addEventListener('change', this.#onChange);
    }

    /**
     * @param {{ habits: Array, summary: { total: number, completed: number } }} data
     */
    render({ habits, summary }) {
        if (!this.container.querySelector('[data-slot="habit-list"]')) {
            this.container.innerHTML = template;
        }

        const summaryEl = this.container.querySelector('[data-bind="summary"]');
        if (summaryEl) {
            summaryEl.textContent = `${summary.completed} de ${summary.total} hábitos completados`;
        }

        const listEl = this.container.querySelector('[data-slot="habit-list"]');
        const itemTemplate = this.container.querySelector('#habit-item-template');
        if (!listEl || !itemTemplate) return;

        listEl.innerHTML = '';
        const fragment = document.createDocumentFragment();

        habits.forEach((habit) => {
            const clone = itemTemplate.content.cloneNode(true);
            const li = clone.querySelector('[data-habit-id]');
            const checkbox = clone.querySelector('[data-action="toggle"]');
            const nameEl = clone.querySelector('[data-field="name"]');

            if (li) li.dataset.habitId = habit.id;
            if (checkbox) checkbox.checked = Boolean(habit.completed);
            if (nameEl) {
                nameEl.textContent = habit.name;
                if (habit.completed) {
                    nameEl.style.textDecoration = 'line-through';
                }
            }

            fragment.appendChild(clone);
        });

        listEl.appendChild(fragment);
    }

    destroy() {
        this.container.removeEventListener('submit', this.#onSubmit);
        this.container.removeEventListener('click', this.#onClick);
        this.container.removeEventListener('change', this.#onChange);
        this.container.innerHTML = '';
    }
}
