// Shared functions used by both index.html and exploit.html.

/**
 * Sleeps for the specified number of milliseconds.
 * @param {number} ms - Milliseconds to sleep (defaults to 0)
 * @returns {Promise} Resolves after the specified duration
 */
export function sleep(ms = 0) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Loads a script and resolves when it's loaded or rejects on error.
 * @param {string} source - URL of the script to load
 * @param {boolean} isModule - Whether to load as ES module (.mjs)
 * @param {boolean} devMode - Whether to log debug info
 * @returns {Promise} Resolves when script is loaded
 */
export function getScript(source, isModule = false, devMode = false) {
    return new Promise((resolve, reject) => {
        const gs = document.createElement('script');
        gs.src = source;
        gs.type = isModule ? 'module' : 'text/javascript';
        gs.async = false;
        gs.onload = () => resolve();
        gs.onerror = () => reject(new Error('Script load failed: ' + source));
        document.body.appendChild(gs);
        if (devMode) log(`[Debug] Script loaded as ${gs.type}; ${source}`, "grey");
    });
}

/**
 * Loads a script and waits for it to signal readiness via window.script_loaded.
 * The BadHoist exploit sets window.script_loaded = 1 when it is ready.
 * @param {string} script_js - URL of the script to load
 * @param {boolean} isModule - Whether to load as ES module
 * @param {boolean} devMode - Whether to log debug info
 * @returns {Promise} Resolves when script signals readiness
 */
export function loadScript(script_js, isModule = false, devMode = false) {
    window.script_loaded = 0;
    return getScript(script_js, isModule, devMode).then(() => {
        return new Promise(resolve => {
            const waitForLoad = () => {
                if (window.script_loaded >= 1) {
                    resolve();
                } else {
                    setTimeout(waitForLoad, 50);
                }
            };
            waitForLoad();
        });
    });
}

/**
 * Checks if the current page is served over HTTPS.
 * @returns {boolean} True if HTTPS, false otherwise
 */
export function isHttps() {
    return window.location.protocol === 'https:';
}

/**
 * Logs a message to the console element.
 * @param {string} message - Message to log
 * @param {string} [color] - Optional color style
 * @param {Element} [consoleEl] - Optional console element
 */
export function log(message, color, consoleEl) {
    let consoleElement = consoleEl ? consoleEl : ui ? ui.consoleElement : undefined;

    // Fallback: look for console element in the DOM
    if (!consoleElement) {
        consoleElement = typeof ui === 'undefined' ? document.getElementById('console') : undefined;
    }

    if (typeof user !== 'undefined' && user.clearLog && consoleElement) {
        consoleElement.textContent = '';
        user.clearLog = false;
    }
    if (!consoleElement) return;

    const span = document.createElement('span');
    // Break text into a new line to keep it visible
    span.style.whiteSpace = "pre-wrap";
    span.textContent = message + '\n';
    if (color) span.style.color = color;
    consoleElement.appendChild(span);
}

/**
 * Gets the reload-after-jailbreak setting from storage.
 * @param {boolean} [defaultValue] - Default if not set
 * @returns {boolean} The stored value or default
 */
export function getReloadAfterJbValue(defaultValue) {
    return storage.getBoolean('reloadAfterJb', defaultValue);
}

/**
 * Increment jailbreak attempt/success counters in storage and update the UI.
 * @param {boolean} attempt   - true when a new jailbreak attempt starts
 * @param {boolean} isSuccess - true when the jailbreak succeeds
 * @param {boolean} revert    - true to decrement counters
 */
export function updateJbStats(attempt, isSuccess, revert) {
    const total = storage.getNumber('jbTotal', 0);
    const success = storage.getNumber('jbSuccess', 0);

    if (revert) {
        // Cannot go below 0
        if (total > 0) {
            storage.set('jbTotal', total - 1);
        }
        return;
    }

    if (attempt) {
        storage.set('jbTotal', total + 1);
    }
    if (isSuccess) {
        storage.set('jbSuccess', success + 1);
    }

    if (typeof ui !== 'undefined' && ui.successRateText && window.lang) {
        const rate = total > 0 ? ((success / total) * 100).toFixed(0) : '0';
        const displayRate = total > 0 ? rate + '%' : '-';
        ui.successRateText.textContent =
            (window.lang.successRate || 'Success Rate: ') + displayRate + ' (' + success + '/' + total + ')';
    }
}

/**
 * Called by exploit implementations after a successful jailbreak.
 * Handles cleanup, stats update, and optional page reload.
 * @param {string} [statusMessage] - Optional success message
 */
export function jailbreakSuccess(statusMessage) {
    const isBinLoader = storage.session.getBoolean('binloader', false);

    if (storage.session.getBoolean('jailbreakNow', true)) {
        storage.session.remove('jailbreakNow');
    }
    storage.session.remove('autoJbRetry');
    storage.session.remove('payload_path');
    storage.session.remove('binloader');

    updateJbStats(0, 1, false);

    if (getReloadAfterJbValue() && !isBinLoader) {
        setTimeout(() => { window.location.href = mainPage; }, 5000);
    }

    if (typeof ui !== 'undefined' && ui.exploitState) {
        ui.exploitState.textContent = statusMessage
            || (window.lang && window.lang.jailbreakSuccess)
            || 'Jailbreak successful!';
    } else {
        const stateEl = document.getElementById('state');
        if (stateEl && statusMessage) {
            stateEl.textContent = statusMessage;
        }
    }
}

/**
 * Checks if the given IP is a local IP address.
 * @param {string} ip - IP address to check
 * @returns {boolean} True if it's a local IP
 */
export function isLocalIP(ip) {
    if (ip === 'localhost' || ip === '::1' || ip === '::ffff:127.0.0.1') {
        return true;
    }
    return /^(127\.|192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[0-1])\.)/.test(ip);
}

/**
 * Sets the .hidden class on an element, with optional show/hide control.
 * @param {string} id - Element ID to toggle
 * @param {boolean} [show] - true to show, false to hide, undefined to toggle
 */
export function toggleVisibility(id, show) {
    const el = document.getElementById(id);
    if (el === null) {
        console.warn(`[toggleVisibility] Element not found: ${id}`);
        return;
    }

    if (show === undefined) {
        el.classList.toggle('hidden');
    } else if (show) {
        el.classList.remove('hidden');
    } else {
        el.classList.add('hidden');
    }
}

// Export a helper object for easy imports
// Compatibility exports for traditional <script> inclusion
// Also usable when type="module" is used with corresponding HTML update
if (typeof window !== 'undefined') {
    window.utils = {
        sleep,
        getScript,
        loadScript,
        isHttps,
        log,
        getReloadAfterJbValue,
        updateJbStats,
        jailbreakSuccess,
        isLocalIP,
        toggleVisibility
    };
}