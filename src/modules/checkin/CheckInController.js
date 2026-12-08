import { CheckInModel } from '../../models/CheckInModel.js';
import { CheckInView } from './CheckInView.js';

export class CheckInController {
    /**
     * @param {HTMLElement} rootElement
     */
    constructor(rootElement) {
        this.model = new CheckInModel();
        this.view = new CheckInView(rootElement);
    }

    init() {
        this.#refresh();
        this.view.bindEvents({
            onSave: (payload) => {
                this.model.saveToday(payload);
                this.#refresh();
            },
            onClear: () => {
                this.model.clearToday();
                this.#refresh();
            }
        });
    }

    destroy() {
        this.view.destroy();
    }

    #refresh() {
        this.view.render({
            todayKey: this.model.getTodayKey(),
            entry: this.model.getToday()
        });
    }
}
