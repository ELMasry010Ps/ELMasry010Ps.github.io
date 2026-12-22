// DOM event listeners and popup toggle functions.

// Scroll snap (PS4 only)
ui.mainContainer.addEventListener('scroll', function () {
    if (!isPS4Console() || !ui.initialScreen) return;

    if (ui.mainContainer.scrollTop > lastScrollY) {
        if (lastSection !== 'exploit') {
            document.getElementById('exploitContainer').scrollIntoView({ block: 'end' });
            lastSection = 'exploit';
        }
    } else if (ui.mainContainer.scrollTop < lastScrollY) {
        if (lastSection !== 'initial') {
            ui.initialScreen.scrollIntoView({ block: 'end' });
            lastSection = 'initial';
        }
    }
    lastScrollY = ui.mainContainer.scrollTop;
});

// Jailbreak launch
ui.exploitRunBtn.addEventListener('click', function () {
    if (user.blockJailbreak) return;
    user.blockJailbreak = true;
    chooseHEN();
    jailbreak();
});

ui.psLogoContainer.addEventListener('click', function () {
    if (user.blockJailbreak) return;
    user.blockJailbreak = true;
    chooseHEN();
    jailbreak();
});

// Tab switching
var TAB_SECTIONS = {
    'tools': ui.toolsSection,
    'homebrew': ui.homebrewSection,
    'mods': ui.modsSection,
    'linux': ui.linuxSection,
    'advanced': ui.advancedPayloadsSection,
    'custom': ui.customPayloadsSection,
};
var TAB_BUTTONS = {
    'tools': ui.toolsTab,
    'homebrew': ui.homebrewTab,
    'mods': ui.modsTab,
    'linux': ui.linuxTab,
    'advanced': ui.advancedPayloadsTab,
    'custom': ui.customPayloadsTab,
};

function switchTab(tabName) {
    // Hide all sections and deselect all tab buttons
    for (var key in TAB_SECTIONS) {
        if (TAB_SECTIONS.hasOwnProperty(key)) {
            var section = TAB_SECTIONS[key];
            var button = TAB_BUTTONS[key];
            if (section) toggleVisibility(section.id, 0);
            if (button) button.setAttribute('aria-selected', 'false');
        }
    }

    // Show the target section and mark its button selected
    var targetSection = TAB_SECTIONS[tabName];
    var targetButton = TAB_BUTTONS[tabName];
    if (targetSection) toggleVisibility(targetSection.id, 1);
    if (targetButton) targetButton.setAttribute('aria-selected', 'true');

    // Render payload cards for the active tab (skip 'custom' — it has static HTML)
    if (tabName !== 'custom') {
        var filtered = [];
        if (typeof payloadsList !== 'undefined') {
            for (var i = 0; i < payloadsList.length; i++) {
                if (payloadsList[i].category === tabName) {
                    filtered.push(payloadsList[i]);
                }
            }
        }
        renderPayloads(filtered);
    }

    if (ui.payloadsList) ui.payloadsList.scrollTop = 0;
    saveLastTab(tabName);
}

ui.toolsTab.addEventListener('click', function () {
    if (!ui.toolsSection.classList.contains('hidden')) return;
    switchTab('tools');
});

ui.homebrewTab.addEventListener('click', function () {
    if (!ui.homebrewSection.classList.contains('hidden')) return;
    switchTab('homebrew');
});

ui.modsTab.addEventListener('click', function () {
    if (!ui.modsSection.classList.contains('hidden')) return;
    switchTab('mods');
});

ui.linuxTab.addEventListener('click', function () {
    if (!ui.linuxSection.classList.contains('hidden')) return;
    switchTab('linux');
});

ui.advancedPayloadsTab.addEventListener('click', function () {
    if (!ui.advancedPayloadsSection.classList.contains('hidden')) return;
    switchTab('advanced');
});

ui.customPayloadsTab.addEventListener('click', function () {
    if (!ui.customPayloadsSection.classList.contains('hidden')) return;
    switchTab('custom');
});

// PS4 firmware manual selector (local-server / phone mode)
ui.ps4FwSelect.addEventListener('change', function () {
    user.ps4Fw = ui.ps4FwSelect.value;
    storage.set('ps4Fw', ui.ps4FwSelect.value);
    ui.ps4FwSelect.style.border = '1px solid white';
    if (typeof CheckFW === 'function') CheckFW();
});

// Auto-jailbreak/Auto-jailbreak retry stop button
ui.stopAutoJbBtn.addEventListener('click', function () {
    clearInterval(autoJbInterval);

    storage.session.set('autoJbRetry', false);
    storage.session.set('autoJb', false);

    toggleVisibility(ui.stopAutoJbBtn.id);
    var currentTheme = storage.getString('theme', 'index');
    if (currentTheme === 'compact') {
        ui.clickToStartText.textContent = getChainLabel(user.exploitChain);
    } else {
        ui.clickToStartText.textContent = (window.lang && window.lang.clickToStart) || 'Click to Start';
    }
});

ui.debugConsoleElement.addEventListener('click', function () {
    ui.consoleElement.innerHTML = '<center>' + (window.lang && window.lang.waitingUserInput) || 'Waiting for user action...' + '</center>';
});

// Update-cache button
ui.updateCacheBtn.addEventListener('click', function () {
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
    var ipField = document.getElementById('pkgIp');
    if (ipField) ipField.value = (typeof user !== 'undefined' && user.ip) ? user.ip : '127.0.0.1';
    var status = document.getElementById('pkgStatus');
    if (status) status.textContent = '';
    toggleVisibility(ui.pkgPopupOverlay.id);
}

function presetPkg(btn) {
    var input = document.getElementById('pkgUrlInput');
    if (input && btn.dataset && btn.dataset.url) input.value = btn.dataset.url;
}

function pkgLang(key, fallback) {
    return (window.lang && window.lang[key]) || fallback;
}

function sendPkg() {
    var input = document.getElementById('pkgUrlInput');
    var status = document.getElementById('pkgStatus');
    var url = input ? (input.value || '').trim() : '';
    if (!url) { status.textContent = pkgLang('pkgEnterUrl', 'Enter a PKG URL first.'); return; }
    var ipField = document.getElementById('pkgIp');
    var ip = ipField ? (ipField.value || '').trim() : '';
    if (!ip) { status.textContent = pkgLang('pkgFailed', 'Could not reach the PS4. Check the IP address and that GoldHEN is running.'); return; }
    if (typeof user !== 'undefined') user.ip = ip;
    status.textContent = pkgLang('pkgSending', 'Sending to the PS4...');
    fetch('http://' + ip + ':12800/api/install', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'direct', packages: [url] }),
        mode: 'no-cors'
    }).then(function () {
        status.textContent = pkgLang('pkgSent', 'Sent! The PS4 downloads and installs the package in the background.');
    }).catch(function () {
        status.textContent = pkgLang('pkgFailed', 'Could not reach the PS4. Check the IP address and that GoldHEN is running.');
    });
}

// Hover hint tooltip: shows how an option works (tab buttons + payload cards)
var hoverTip = document.getElementById('hover-tip');

function hintKeyFor(el) {
    while (el && el !== document.body) {
        if (el.getAttribute && el.getAttribute('data-hint')) return el.getAttribute('data-hint');
        el = el.parentNode;
    }
    return null;
}

function showHoverTip(e) {
    if (!hoverTip || !e) return;
    var key = hintKeyFor(e.target);
    var text = key ? ((window.lang && window.lang[key]) || '') : '';
    if (!text) { hoverTip.style.display = 'none'; return; }
    hoverTip.textContent = text;
    hoverTip.style.display = 'block';
    var x = (e.clientX || 0) + 14;
    var y = (e.clientY || 0) + 18;
    var r = hoverTip.getBoundingClientRect();
    if (x + r.width > window.innerWidth - 8) x = (e.clientX || 0) - r.width - 14;
    if (y + r.height > window.innerHeight - 8) y = (e.clientY || 0) - r.height - 12;
    if (x < 8) x = 8;
    if (y < 8) y = 8;
    hoverTip.style.left = x + 'px';
    hoverTip.style.top = y + 'px';
}

document.addEventListener('mouseover', showHoverTip);
document.addEventListener('mouseout', function (e) {
    if (!hoverTip) return;
    if (!hintKeyFor(e.relatedTarget)) hoverTip.style.display = 'none';
});

function settingsPopup() {
    toggleVisibility(ui.settingsPopupOverlay.id);
}

// Close settings by clicking the dark overlay (outside the panel) or pressing Esc
ui.settingsPopupOverlay.addEventListener('click', function (e) {
    if (e.target === ui.settingsPopupOverlay) settingsPopup();
});
document.addEventListener('keydown', function (e) {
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
        var advancedList = [];
        if (typeof payloadsList !== 'undefined') {
            for (var i = 0; i < payloadsList.length; i++) {
                if (payloadsList[i].category === 'advanced') {
                    advancedList.push(payloadsList[i]);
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
    var radioElement = document.querySelector('input[name="exploitChain"][value="' + user.exploitChain + '"]');
    if (radioElement) {
        radioElement.checked = true;
    }
}

// Saves exploit chain choice to storage and updates user state
function exploitChain(value) {
    storage.set('exploitChain', value);
    user.exploitChain = parseFloat(value);
    if (ui.exploitChainLabel){
        if (storage.getString('theme') == 'compact'){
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
    updateJbStats(0, 0)
}

// To be only used when this project is served on a PS4-Websrv payload on a PS4.
// Send shutdown request to the server
function shutdownServer() {
    if (!confirm(window.lang.shutdownServerConfirm)) return;

    fetch('/shutdown')
        .then(function () {
            alert('Server is shutting down. The page will now reload.');
            window.location.reload();
        })
        .catch(function () {
            alert('Server stopped? (connection lost).');
            window.location.reload();
        });
}

document.getElementById('autoJbTempStop').addEventListener('click', function (){
    storage.session.set('autoJbRetry', false);
    document.getElementById('autoJbTempStop').classList.toggle('bg-yellow-600');
    document.getElementById('autoJbTempStop').style.backgroundColor = '#22C55E';
    setTimeout(function (){
        toggleVisibility('autoJbTempStop');
    },1000);
})