const instanceMap = new WeakMap();

/**
 * Base class for declarative Data-API components.
 * Tracks one instance per (element, component name) pair via WeakMap.
 */
export class BaseComponent {
    /**
     * @param {HTMLElement} element
     * @param {Record<string, unknown>} [config]
     */
    constructor(element, config = {}) {
        if (!element || !(element instanceof HTMLElement)) {
            throw new Error(`${this.constructor.name} requiere un HTMLElement válido.`);
        }

        this.element = element;
        this.config = this.#mergeConfig(config);

        if (!instanceMap.has(element)) {
            instanceMap.set(element, new Map());
        }
        instanceMap.get(element).set(this.constructor.NAME, this);
    }

    static get NAME() {
        return this.name.toLowerCase();
    }

    static get Default() {
        return {};
    }

    /**
     * @param {HTMLElement} element
     */
    static getInstance(element) {
        return instanceMap.get(element)?.get(this.NAME) || null;
    }

    /**
     * @param {HTMLElement} element
     * @param {Record<string, unknown>} [config]
     */
    static getOrCreateInstance(element, config = {}) {
        return this.getInstance(element) || new this(element, config);
    }

    dispose() {
        if (!this.element) return;
        instanceMap.get(this.element)?.delete(this.constructor.NAME);
        this.element = null;
    }

    #mergeConfig(userConfig) {
        const dataConfig = {};
        for (const [key, value] of Object.entries(this.element.dataset)) {
            if (value === 'true') dataConfig[key] = true;
            else if (value === 'false') dataConfig[key] = false;
            else if (value !== '' && !Number.isNaN(Number(value))) dataConfig[key] = Number(value);
            else dataConfig[key] = value;
        }

        return {
            ...this.constructor.Default,
            ...dataConfig,
            ...userConfig
        };
    }
}
