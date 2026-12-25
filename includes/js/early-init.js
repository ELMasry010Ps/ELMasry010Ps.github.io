/**
 * early-init.js
 * Runs before body renders to prevent theme flash and handle HTTPS redirect.
 * Separated from index.html to comply with CSP.
 */

(() => {
    // 1. Theme and Color initialization to prevent "flash"
    const savedTheme = localStorage.getItem('theme') || 'index';
    const savedColor = localStorage.getItem('color') || 'default';
    const mainStylesheet = document.getElementById('main-stylesheet');
    const colorStylesheet = document.getElementById('color-stylesheet');

    if (mainStylesheet && savedTheme) {
        mainStylesheet.setAttribute('href', `./includes/css/layouts/${savedTheme}.css`);
    }
    if (colorStylesheet && savedColor) {
        colorStylesheet.setAttribute('href', `./includes/css/colors/${savedColor}.css`);
    }

    // 2. Text direction (RTL/LTR) — window.* so language.js can read it (IIFE scopes const)
    window.rtlLangs = ['ar', 'fa'];
    const lang = localStorage.getItem('language');
    document.dir = window.rtlLangs.includes(lang) ? 'rtl' : 'ltr';

    // 3. HTTPS Redirect logic for PS4
    const dontHttps = localStorage.getItem('dontHTTPS') === '1';
    const isPs4 = navigator.userAgent.includes('PlayStation 4');
    const isLocalServer = /^(127\.|192\.168\.|10\.|172\.(1[6-9]|2[0-9]|3[0-1])\.)/.test(window.location.hostname);
    const isHttps = window.location.protocol === 'https:';

    if (isPs4 && !dontHttps && !isLocalServer && isHttps) {
        // Use setTimeout to allow browser to finish initial parse
        setTimeout(() => {
            const msg = 'You are currently using HTTPS, which prevents loading payloads through local bin/elf loader servers. Switch to HTTP instead? (Recommended)';
            if (confirm(msg)) {
                window.abortLoading = true;
                window.location.href = './index.html';
            } else {
                localStorage.setItem('dontHTTPS', '1');
            }
        }, 100);
    }
})();
