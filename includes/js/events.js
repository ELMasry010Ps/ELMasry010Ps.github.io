// DOM event listeners and popup toggle functions.
// All DOM interactions use textContent-safe patterns.
// ARIA labels and focus management are handled via CSS classes and data attributes.

// Scroll snap (PS4 only)
ui.mainContainer.addEventListener('scroll', () => {
    if (!isPS4Console() || !ui.initialScreen) return;

    if (ui.mainContainer.scrollTop > lastScrollY) {
        if (lastSection !== 'exploit') {
            const exploitContainer = document.getElementById('exploitContainer');
            if (exploitContainer) exploitContainer.scrollIntoView({ block: 'end' });
            lastSection = 'exploit';
        }
    } else if (ui.mainContainer.scrollTop < lastScrollY) {
        if (lastSection !== 'initial') {
            const initialScreen = ui.initialScreen;
            if (initialScreen) initialScreen.scrollIntoView({ block: 'end' });
            lastSection = 'initial';
        }
    }
    lastScrollY = ui.mainContainer.scrollTop;
});

// Jailbreak launch
ui.exploitRunBtn.addEventListener('click', () => {
    if (user.blockJailbreak) return;
    user.blockJailbreak = true;
    chooseHEN();
    jailbreak();
});

ui.psLogoContainer.addEventListener('click', () => {
    if (user.blockJailbreak) return;
    user.blockJailbreak = true;
    chooseHEN();
    jailbreak();
});

// Tab switching configuration - using const for immutable references
const TAB_SECTIONS = {
    'tools': ui.toolsSection,
    'homebrew': ui.homebrewSection,
    'mods': ui.modsSection,
    'linux': ui.linuxSection,
    'advanced': ui.advancedPayloadsSection,
    'custom': ui.customPayloadsSection,
};

const TAB_BUTTONS = {
    'tools': ui.toolsTab,
    'homebrew': ui.homebrewTab,
    'mods': ui.modsTab,
    'linux': ui.linuxTab,
    'advanced': ui.advancedPayloadsTab,
    'custom': ui.customPayloadsTab,
};

/**
 * Switches the active tab panel and updates UI state.
 * @param {string} tabName - Name of the tab to activate
 */
function switchTab(tabName) {
    // Hide all sections and deselect all tab buttons
    for (const key of Object.keys(TAB_SECTIONS)) {
        if (TAB_SECTIONS.hasOwnProperty(key)) {
            const section = TAB_SECTIONS[key];
            const button = TAB_BUTTONS[key];
            if (section) toggleVisibility(section.id, 0);
            if (button) button.setAttribute('aria-selected', 'false');
        }
    }

    // Show the target section and mark its button selected
    const targetSection = TAB_SECTIONS[tabName];
    const targetButton = TAB_BUTTONS[tabName];
    if (targetSection) toggleVisibility(targetSection.id, 1);
    if (targetButton) targetButton.setAttribute('aria-selected', 'true');

    // Render payload cards for the active tab (skip 'custom' - it has static HTML)
    if (tabName !== 'custom') {
        const filtered = [];
        if (typeof payloadsList !== 'undefined') {
            for (const payload of payloadsList) {
                if (payload.category === tabName) {
                    filtered.push(payload);
                }
            }
        }
        renderPayloads(filtered);
    }

    if (ui.payloadsList) ui.payloadsList.scrollTop = 0;
    saveLastTab(tabName);
}

// Attach tab click listeners using modern event registration
['tools', 'homebrew', 'mods', 'linux', 'advanced', 'custom'].forEach(tabName => {
    const tabBtn = TAB_BUTTONS[tabName];
    if (tabBtn) {
        tabBtn.addEventListener('click', () => {
            if (!tabBtn.closest('.hidden')) switchTab(tabName);
        });
    }
});

// PS4 firmware manual selector (local-server / phone mode)
ui.ps4FwSelect.addEventListener('change', () => {
    user.ps4Fw = ui.ps4FwSelect.value;
    storage.set('ps4Fw', ui.ps4FwSelect.value);
    ui.ps4FwSelect.style.border = '1px solid white';
    if (typeof CheckFW === 'function') CheckFW();
});

// Auto-jailbreak/Auto-jailbreak retry stop button
ui.stopAutoJbBtn.addEventListener('click', () => {
    clearInterval(autoJbInterval);

    storage.session.set('autoJbRetry', false);
    storage.session.set('autoJb', false);

    toggleVisibility(ui.stopAutoJbBtn.id);
    const currentTheme = storage.getString('theme', 'index');
    if (currentTheme === 'compact') {
        ui.clickToStartText.textContent = getChainLabel(user.exploitChain);
    } else {
        ui.clickToStartText.textContent = (window.lang && window.lang.clickToStart) || 'Click to Start';
    }
});

// Debug console click - use textContent for safety (already hardened in language.js)
ui.debugConsoleElement.addEventListener('click', () => {
    const waitingMsg = (window.lang && window.lang.waitingUserInput) || 'Waiting for user action...';
    ui.consoleElement.textContent = waitingMsg;
});

// Update-cache button
ui.updateCacheBtn.addEventListener('click', () => {
    window.location.href = testModeUrl('./cache.html');
});

// Popup toggles
function aboutPopup() {
    toggleVisibility(ui.aboutPopupOverlay.id);
}

function guidePopup() {
    toggleVisibility(ui.guidePopupOverlay.id);
}

function pkgPopup() {
    const ipField = document.getElementById('pkgIp');
    if (ipField) ipField.value = (typeof user !== 'undefined' && user.ip) ? user.ip : '127.0.0.1';
    const status = document.getElementById('pkgStatus');
    if (status) status.textContent = '';
    toggleVisibility(ui.pkgPopupOverlay.id);
}

function presetPkg(btn) {
    const input = document.getElementById('pkgUrlInput');
    if (input && btn.dataset && btn.dataset.url) input.value = btn.dataset.url;
}

function pkgLang(key, fallback) {
    return (window.lang && window.lang[key]) || fallback;
}

function sendPkg() {
    const input = document.getElementById('pkgUrlInput');
    const status = document.getElementById('pkgStatus');
    const url = input ? (input.value || '').trim() : '';
    if (!url) {
        status.textContent = pkgLang('pkgEnterUrl', 'Enter a PKG URL first.');
        return;
    }
    const ipField = document.getElementById('pkgIp');
    const ip = ipField ? (ipField.value || '').trim() : '';
    if (!ip) {
        status.textContent = pkgLang('pkgFailed', 'Could not reach the PS4. Check the IP address and that GoldHEN is running.');
        return;
    }
    if (typeof user !== 'undefined') user.ip = ip;
    status.textContent = pkgLang('pkgSending', 'Sending to the PS4...');
    fetch('http://' + ip + ':12800/api/install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'direct', packages: [url] }),
        mode: 'no-cors'
    }).then(() => {
        status.textContent = pkgLang('pkgSent', 'Sent! The PS4 downloads and installs the package in the background.');
    }).catch(() => {
        status.textContent = pkgLang('pkgFailed', 'Could not reach the PS4. Check the IP address and that GoldHEN is running.');
    });
}

// Hover hint tooltip: shows how an option works (tab buttons + payload cards)
const hoverTip = document.getElementById('hover-tip');

function hintDataFor(el) {
    const data = { key: null, desc: null };
    let current = el;
    while (current && current !== document.body) {
        if (current.getAttribute) {
            if (!data.key) data.key = current.getAttribute('data-hint');
            if (!data.desc) data.desc = current.getAttribute('data-hint-desc');
            if (data.key && data.desc) break;
        }
        current = current.parentNode;
    }
    return data;
}

function showHoverTip(e) {
    if (!hoverTip || !e) return;
    const d = hintDataFor(e.target);
    const flow = d.key ? ((window.lang && window.lang[d.key]) || '') : '';
    const text = d.desc ? (flow ? d.desc + '\n' + flow : d.desc) : flow;
    if (!text) {
        hoverTip.style.display = 'none';
        return;
    }
    hoverTip.textContent = text;
    hoverTip.style.display = 'block';
    const x = (e.clientX || 0) + 14;
    const y = (e.clientY || 0) + 18;
    const r = hoverTip.getBoundingClientRect();
    const maxX = window.innerWidth - 8;
    const maxY = window.innerHeight - 8;
    let posX = x;
    let posY = y;

    if (posX + r.width > maxX) posX = (e.clientX || 0) - r.width - 14;
    if (posY + r.height > maxY) posY = (e.clientY || 0) - r.height - 12;
    if (posX < 8) posX = 8;
    if (posY < 8) posY = 8;

    hoverTip.style.left = posX + 'px';
    hoverTip.style.top = posY + 'px';
}

document.addEventListener('mouseover', showHoverTip);
document.addEventListener('mouseout', (e) => {
    if (!hoverTip) return;
    if (!hintDataFor(e.relatedTarget).key) hoverTip.style.display = 'none';
});

// Display settings popup
function displayPopup() {
    toggleVisibility(ui.displayPopupOverlay.id);
}

// Display controls: font size, color intensity, contrast, rainbow speed (whole host)
// Using template literals for the CSS selector string
const dispRainbowSel = '#settings-popup, #about-popup, #guide-popup, #pkg-popup, #theme-popup, #choose-fanThreshold, [id^="choosejb"], #exploit-status-panel, #DebugConsole, #chooseGoldHEN, #chooseExploitChain, #chooselang, .payload-card .payloadContainer > div, #elmasry-clock, #elmasry-ticker span, #pslogo #ps-logo-container::before';

function applyDisplay() {
    const fs = parseFloat(storage.getString('dispFont', '16'));
    const sat = parseFloat(storage.getString('dispSat', '100'));
    const con = parseFloat(storage.getString('dispCon', '100'));
    const spd = parseFloat(storage.getString('dispSpeed', '4'));
    document.documentElement.style.fontSize = `${fs}px`;
    const filt = (sat === 100 && con === 100) ? '' : `saturate(${sat}%) contrast(${con}%)`;
    document.documentElement.style.filter = filt;
    document.documentElement.style.webkitFilter = filt;
    const st = document.getElementById('dispSpeedStyle');
    if (!st) {
        const newSt = document.createElement('style');
        newSt.id = 'dispSpeedStyle';
        document.head.appendChild(newSt);
        st = newSt;
    }
    st.textContent = `${dispRainbowSel} { animation-duration: ${spd}s !important; }`;
    const pairs = [
        ['dispFontRange', 'dispFontVal', fs],
        ['dispSatRange', 'dispSatVal', sat],
        ['dispConRange', 'dispConVal', con],
        ['dispSpeedRange', 'dispSpeedVal', spd]
    ];
    for (let i = 0; i < pairs.length; i++) {
        const r = document.getElementById(pairs[i][0]);
        if (r) r.value = pairs[i][2];
        const v = document.getElementById(pairs[i][1]);
        if (v) v.textContent = pairs[i][2];
    }
}

function bindDisp(rangeId, key) {
    const el = document.getElementById(rangeId);
    if (!el) return;
    el.addEventListener('input', () => {
        storage.set(key, el.value);
        applyDisplay();
    });
}

bindDisp('dispFontRange', 'dispFont');
bindDisp('dispSatRange', 'dispSat');
bindDisp('dispConRange', 'dispCon');
bindDisp('dispSpeedRange', 'dispSpeed');
applyDisplay();

function settingsPopup() {
    toggleVisibility(ui.settingsPopupOverlay.id);
}

// Close settings by clicking the dark overlay (outside the panel) or pressing Esc
ui.settingsPopupOverlay.addEventListener('click', (e) => {
    if (e.target === ui.settingsPopupOverlay) settingsPopup();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !ui.settingsPopupOverlay.classList.contains('hidden')) {
        settingsPopup();
    }
});

function themePopup() {
    toggleVisibility(ui.themePopupOverlay.id);
}

function chooseFanThreshold() {
    toggleVisibility(ui.chooseFanThresholdOverlay.id);
}

// Settings handlers
function setAdvancedPayloads(inputState) {
    user.advancedPayloads = inputState;
    storage.set('advancedPayloads', inputState);
    if (inputState) {
        toggleVisibility(ui.advancedPayloadsContainer.id, 1);
        const advancedList = [];
        if (typeof payloadsList !== 'undefined') {
            for (const payload of payloadsList) {
                if (payload.category === 'advanced') {
                    advancedList.push(payload);
                }
            }
        }
        renderPayloads(advancedList);
    } else {
        toggleVisibility(ui.advancedPayloadsContainer.id, 0);
        ui.toolsTab.click();
    }
}

// select exploit option when loading the page
function loadExploitChain() {
    const radioElement = document.querySelector('input[name="exploitChain"][value="' + user.exploitChain + '"]');
    if (radioElement) {
        radioElement.checked = true;
    }
}

// Saves exploit chain choice to storage and updates user state
function exploitChain(value) {
    storage.set('exploitChain', value);
    user.exploitChain = parseFloat(value);
    if (ui.exploitChainLabel) {
        if (storage.getString('theme') === 'compact') {
            ui.clickToStartText.textContent = getChainLabel(user.exploitChain);
        } else ui.exploitChainLabel.textContent = getChainLabel(value);
    }
}

function updateBareboneJB() {
    if (ui.bareboneJBInput) {
        ui.bareboneJBInput.checked = user.bareboneJB;
    }
}

function setBareboneJB(checked) {
    storage.set('bareboneJB', checked);
    user.bareboneJB = checked;
}

function clearStats() {
    if (!confirm(window.lang.clearStatsConfirm)) return;
    storage.remove('jbTotal');
    storage.remove('jbSuccess');
    updateJbStats(0, 0);
}

// To be only used when this project is served on a PS4-Websrv payload on a PS4.
// Send shutdown request to the server
function shutdownServer() {
    if (!confirm(window.lang.shutdownServerConfirm)) return;

    fetch('/shutdown')
        .then(() => {
            alert('Server is shutting down. The page will now reload.');
            window.location.reload();
        })
        .catch(() => {
            alert('Server stopped? (connection lost).');
            window.location.reload();
        });
}

document.getElementById('autoJbTempStop').addEventListener('click', () => {
    storage.session.set('autoJbRetry', false);
    const stopBtn = document.getElementById('autoJbTempStop');
    if (stopBtn) {
        stopBtn.classList.toggle('bg-yellow-600');
        stopBtn.style.backgroundColor = '#22C55E';
        setTimeout(() => {
            toggleVisibility('autoJbTempStop');
        }, 1000);
    }
});