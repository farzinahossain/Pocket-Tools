/* =============================================
   Pocket Tools — Shared App Logic
   v1.0.0
   ============================================= */

const APP = {
    version: '1.0.0',
    name: 'Pocket Tools',
    updated: 'March 2026',
    repo: 'https://farzinahossain.github.io/Pocket-Tools/',
};

/* ── Theme ─────────────────────────────────── */
function initTheme() {
    const saved = localStorage.getItem('pt-theme');
    const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(saved || preferred);
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('pt-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.innerHTML = theme === 'dark'
            ? '<span class="icon">☀️</span> Light Mode'
            : '<span class="icon">🌙</span> Dark Mode';
    }
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
}

/* ── Settings Panel ────────────────────────── */
function openSettings() {
    document.getElementById('settings-overlay').classList.add('open');
    document.getElementById('settings-panel').classList.add('open');
}

function closeSettings() {
    document.getElementById('settings-overlay').classList.remove('open');
    document.getElementById('settings-panel').classList.remove('open');
}

/* ── Update Check ──────────────────────────── */
function checkForUpdates() {
    const btn = document.getElementById('update-btn');
    const original = btn.innerHTML;
    btn.innerHTML = '🔄 Checking...';
    btn.disabled = true;

    // Simulate version check — in a real app, fetch a manifest/version JSON
    setTimeout(() => {
        btn.innerHTML = '✅ You\'re up to date!';
        btn.classList.add('up-to-date');
        btn.disabled = false;
        setTimeout(() => {
            btn.innerHTML = original;
            btn.classList.remove('up-to-date');
        }, 3000);
    }, 1400);
}

/* ── Privacy Modal ─────────────────────────── */
function showPrivacyModal() {
    document.getElementById('privacy-modal').classList.add('open');
    closeSettings();
}

function closePrivacyModal() {
    document.getElementById('privacy-modal').classList.remove('open');
}

/* ── Docs Modal ────────────────────────────── */
function showDocsModal() {
    document.getElementById('docs-modal').classList.add('open');
    closeSettings();
}

function closeDocsModal() {
    document.getElementById('docs-modal').classList.remove('open');
}

/* ── About / Version Info ──────────────────── */
function populateVersionInfo() {
    document.querySelectorAll('#app-version, #app-version-footer').forEach(el => {
        el.textContent = 'v' + APP.version;
    });
}

/* ── Keyboard shortcuts ────────────────────── */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSettings();
        closePrivacyModal();
        closeDocsModal();
    }
});

/* ── Toast Notifications ───────────────────── */
function showToast(message, type = 'info', duration = 3000) {
    let container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    const icons = { info: 'ℹ️', success: '✅', error: '❌', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-icon">${icons[type] || 'ℹ️'}</span><span class="toast-msg">${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => { requestAnimationFrame(() => toast.classList.add('show')); });
    setTimeout(() => {
        toast.classList.remove('show');
        toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    }, duration);
}

/* ── PWA Install Prompt ────────────────────── */
let _installPrompt = null;

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    _installPrompt = e;
    const btn = document.getElementById('install-app-btn');
    if (btn) btn.style.display = '';
});

window.addEventListener('appinstalled', () => {
    _installPrompt = null;
    const btn = document.getElementById('install-app-btn');
    if (btn) btn.style.display = 'none';
    showToast('App installed successfully! 🎉', 'success');
});

async function installApp() {
    if (!_installPrompt) {
        showToast('App is already installed or your browser doesn\'t support install prompts.', 'info');
        return;
    }
    _installPrompt.prompt();
    const { outcome } = await _installPrompt.userChoice;
    if (outcome === 'accepted') _installPrompt = null;
}

/* ── Share App ─────────────────────────────── */
async function shareApp() {
    const shareData = {
        title: APP.name,
        text: 'Check out Pocket Tools — free QR generator, watermark tool, password generator & AI tools guide!',
        url: APP.repo,
    };
    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            if (err.name !== 'AbortError') showToast('Could not share: ' + err.message, 'error');
        }
    } else {
        try {
            await navigator.clipboard.writeText(shareData.url);
            showToast('Link copied to clipboard! 🔗', 'success');
        } catch {
            showToast('Share is not supported in this browser.', 'warning');
        }
    }
}

/* ── PWA Service Worker ─────────────────────── */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    });
}

/* ── Init ──────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    populateVersionInfo();

    // Inject floating share button into every page
    const shareFloatBtn = document.createElement('button');
    shareFloatBtn.className = 'share-floating-btn';
    shareFloatBtn.title = 'Share App';
    shareFloatBtn.innerHTML = '🔗';
    shareFloatBtn.onclick = shareApp;
    document.body.appendChild(shareFloatBtn);

    // Inject Share & Install section into settings panel (before footer)
    const panel = document.getElementById('settings-panel');
    if (panel) {
        const footer = panel.querySelector('.settings-footer');
        if (footer) {
            const section = document.createElement('div');
            section.className = 'settings-section';
            section.innerHTML = `
                <h3>Share &amp; Install</h3>
                <button class="settings-option-btn" onclick="shareApp()">🔗 Share App</button>
                <button id="install-app-btn" class="settings-option-btn" onclick="installApp()" style="display:none">
                    📲 Install App
                </button>
            `;
            panel.insertBefore(section, footer);
        }
    }
});

