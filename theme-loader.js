(function () {
    const STORAGE_KEY = 'streamer_site_theme';
    const DEFAULT_THEME = 'cherteya_old';

    function mountCherteyaNewAmbient() {
        if (!document.body || document.getElementById('theme-ambient-layer')) return;

        const layer = document.createElement('div');
        layer.id = 'theme-ambient-layer';
        layer.setAttribute('aria-hidden', 'true');

        const rays = document.createElement('div');
        rays.className = 'cnew-sunrays';
        layer.appendChild(rays);

        const shadows = document.createElement('div');
        shadows.className = 'cnew-leaf-shadows';
        layer.appendChild(shadows);

        const motes = document.createElement('div');
        motes.className = 'cnew-motes';

        const symbols = ['✦', '•', '✧', '•', '⋆', '•'];
        const moteCount = window.innerWidth < 768 ? 12 : 24;

        for (let i = 0; i < moteCount; i++) {
            const el = document.createElement('span');
            const variant = i % 3 === 0 ? ' is-mint' : (i % 3 === 1 ? ' is-warm' : '');
            el.className = 'cnew-mote' + variant;
            el.textContent = symbols[i % symbols.length];

            const left = (Math.random() * 96 + 2).toFixed(1);
            const size = (Math.random() * 10 + 8).toFixed(0);
            const duration = (Math.random() * 14 + 14).toFixed(1);
            const delay = (-Math.random() * 24).toFixed(1);
            const drift = ((Math.random() - 0.5) * 90).toFixed(0);

            el.style.left = left + 'vw';
            el.style.fontSize = size + 'px';
            el.style.animationDuration = duration + 's';
            el.style.animationDelay = delay + 's';
            el.style.setProperty('--drift', drift + 'px');

            motes.appendChild(el);
        }

        layer.appendChild(motes);
        document.body.insertBefore(layer, document.body.firstChild);
    }

    function unmountAmbient() {
        const existing = document.getElementById('theme-ambient-layer');
        if (existing) existing.remove();
    }

    function syncAmbient(themeName) {
        if (themeName === 'cherteya_new') {
            if (document.body) mountCherteyaNewAmbient();
            else document.addEventListener('DOMContentLoaded', mountCherteyaNewAmbient, { once: true });
        } else {
            unmountAmbient();
        }
    }

    function applyTheme(name) {
        const clean = (name || DEFAULT_THEME).trim();
        document.documentElement.setAttribute('data-theme', clean);
        try { localStorage.setItem(STORAGE_KEY, clean); } catch (e) {}
        syncAmbient(clean);
        window.dispatchEvent(new CustomEvent('siteThemeChanged', { detail: { theme: clean } }));
    }

    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get('siteTheme') || params.get('theme');
    if (urlTheme) {
        applyTheme(urlTheme);
        return;
    }

    try {
        const cached = localStorage.getItem(STORAGE_KEY);
        if (cached) {
            document.documentElement.setAttribute('data-theme', cached);
            syncAmbient(cached);
        }
    } catch (e) {}

    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        fetch('/themes/theme.json?t=' + Date.now(), { cache: 'no-store' })
            .then(r => r.ok ? r.json() : null)
            .then(data => {
                if (data && data.theme) applyTheme(data.theme);
                else if (!document.documentElement.getAttribute('data-theme')) applyTheme(DEFAULT_THEME);
            })
            .catch(() => {
                if (!document.documentElement.getAttribute('data-theme')) applyTheme(DEFAULT_THEME);
            });
    }
})();