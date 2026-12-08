const STORAGE_KEY = 'mystuff_checkins';

/**
 * Pure domain model for daily check-in records.
 * Never touches the DOM.
 */
export class CheckInModel {
    getTodayKey() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    getToday() {
        const records = this.#loadAll();
        return records[this.getTodayKey()] || null;
    }

    isPendingToday() {
        return this.getToday() === null;
    }

    /**
     * @param {{ mood: string, note: string }} payload
     */
    saveToday({ mood, note }) {
        const records = this.#loadAll();
        const entry = {
            date: this.getTodayKey(),
            mood: String(mood || 'Enfocado'),
            note: String(note || '').trim(),
            updatedAt: new Date().toISOString()
        };
        records[entry.date] = entry;
        this.#saveAll(records);
        return entry;
    }

    clearToday() {
        const records = this.#loadAll();
        delete records[this.getTodayKey()];
        this.#saveAll(records);
    }

    #loadAll() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch {
            return {};
        }
    }

    #saveAll(records) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    }
}
