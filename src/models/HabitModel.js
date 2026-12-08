const STORAGE_KEY = 'mystuff_habits';

const DEFAULT_HABITS = [
    { id: '1', name: 'Lectura diaria (20 min)', completed: false },
    { id: '2', name: 'Ejercicio o caminata', completed: false },
    { id: '3', name: 'Planificar el día siguiente', completed: false }
];

/**
 * Pure domain model for habits persistence and state.
 * Never touches the DOM.
 */
export class HabitModel {
    constructor() {
        this.habits = this.#load();
    }

    getAll() {
        return this.habits.map((habit) => ({ ...habit }));
    }

    getSummary() {
        const total = this.habits.length;
        const completed = this.habits.filter((h) => h.completed).length;
        return { total, completed };
    }

    /**
     * @param {string} name
     */
    add(name) {
        const cleanName = String(name || '').trim();
        if (!cleanName) return null;

        const habit = {
            id: String(Date.now()),
            name: cleanName,
            completed: false
        };

        this.habits.push(habit);
        this.#save();
        return { ...habit };
    }

    /**
     * @param {string} id
     */
    toggle(id) {
        const habit = this.habits.find((h) => h.id === id);
        if (!habit) return null;

        habit.completed = !habit.completed;
        this.#save();
        return { ...habit };
    }

    /**
     * @param {string} id
     */
    remove(id) {
        const initialLength = this.habits.length;
        this.habits = this.habits.filter((h) => h.id !== id);
        if (this.habits.length !== initialLength) {
            this.#save();
            return true;
        }
        return false;
    }

    #load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_HABITS));
                return DEFAULT_HABITS.map((h) => ({ ...h }));
            }
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : [];
        } catch {
            return DEFAULT_HABITS.map((h) => ({ ...h }));
        }
    }

    #save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.habits));
    }
}
