import { HabitModel } from '../../models/HabitModel.js';
import { HabitsView } from './HabitsView.js';

export class HabitsController {
    /**
     * @param {HTMLElement} rootElement
     */
    constructor(rootElement) {
        this.model = new HabitModel();
        this.view = new HabitsView(rootElement);
    }

    init() {
        this.#refresh();
        this.view.bindEvents({
            onAdd: (name) => {
                this.model.add(name);
                this.#refresh();
            },
            onToggle: (id) => {
                this.model.toggle(id);
                this.#refresh();
            },
            onDelete: (id) => {
                this.model.remove(id);
                this.#refresh();
            }
        });
    }

    destroy() {
        this.view.destroy();
    }

    #refresh() {
        this.view.render({
            habits: this.model.getAll(),
            summary: this.model.getSummary()
        });
    }
}
