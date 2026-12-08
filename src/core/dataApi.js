const toggleHandlers = new Map();
const dismissHandlers = new Map();
const initHandlers = new Map();

let listenersInitialized = false;

/**
 * Registers a component class to respond to `[data-toggle="<name>"]`.
 */
export function registerToggle(name, ComponentClass, method = 'toggle') {
    toggleHandlers.set(name, { ComponentClass, method });
}

/**
 * Registers a component class to respond to `[data-dismiss="<name>"]`.
 */
export function registerDismiss(name, ComponentClass, method = 'hide') {
    dismissHandlers.set(name, { ComponentClass, method });
}

/**
 * Registers a component class to auto-initialize on `[data-init="<name>"]`.
 */
export function registerInit(name, ComponentClass) {
    initHandlers.set(name, ComponentClass);
}

/**
 * Initializes all declarative `[data-init]` components inside `root`.
 * @param {ParentNode} [root=document]
 */
export function hydrateComponents(root = document) {
    root.querySelectorAll('[data-init]').forEach((el) => {
        const name = el.dataset.init;
        const ComponentClass = initHandlers.get(name);
        if (ComponentClass) {
            ComponentClass.getOrCreateInstance(el);
        }
    });
}

function resolveTarget(trigger, fallbackSelector) {
    const selector = trigger.dataset.target;
    if (selector) {
        return document.querySelector(selector);
    }
    return fallbackSelector ? trigger.closest(fallbackSelector) : trigger;
}

/**
 * Installs a single global delegated click listener for Data-API triggers.
 */
export function initDataApi() {
    if (listenersInitialized) return;
    listenersInitialized = true;

    document.addEventListener('click', (e) => {
        const toggleTrigger = e.target.closest('[data-toggle]');
        if (toggleTrigger) {
            const entry = toggleHandlers.get(toggleTrigger.dataset.toggle);
            if (entry) {
                const target = resolveTarget(toggleTrigger);
                if (target) {
                    const instance = entry.ComponentClass.getOrCreateInstance(target);
                    if (typeof instance[entry.method] === 'function') {
                        instance[entry.method](toggleTrigger);
                    }
                }
            }
            return;
        }

        const dismissTrigger = e.target.closest('[data-dismiss]');
        if (dismissTrigger) {
            const name = dismissTrigger.dataset.dismiss;
            const entry = dismissHandlers.get(name);
            if (entry) {
                const target = resolveTarget(dismissTrigger, `.${name}`);
                if (target) {
                    const instance = entry.ComponentClass.getOrCreateInstance(target);
                    if (typeof instance[entry.method] === 'function') {
                        instance[entry.method](dismissTrigger);
                    }
                }
            }
        }
    });
}
