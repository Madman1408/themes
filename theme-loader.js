(function () {
    const STORAGE_KEY = 'cherteya_active_theme';
    const DEFAULT_THEME = 'cherteya_old';

    const params = new URLSearchParams(window.location.search);
    const forcedTheme = params.get('theme') || params.get('siteTheme');

    function syncAmbientLayer(themeName) {
        const mount = () => {
            const existing = document.getElementById('theme-ambient-layer');
            if (themeName !== 'cherteya_new') {
                if (existing) existing.remove();
                return;
            }
            if (existing) return;

            const layer = document.createElement('div');
            layer.id = 'theme-ambient-layer';
            layer.setAttribute('aria-hidden', 'true');

            // Диагональные солнечные лучи
            const rays = document.createElement('div');
            rays.className = 'cnew-sunrays';
            layer.appendChild(rays);

            // Лёгкие парящие пылинки и мятные/золотые искорки
            const motesWrap = document.createElement('div');
            motesWrap.className = 'cnew-motes';
            const symbols = ['✦', '•', '✧', '•', '⋆'];
            const count = window.innerWidth < 768 ? 14 : 26;

            for (let i = 0; i < count; i++) {
                const el = document.createElement('span');
                const isMint = i % 4 === 0;
                const isWarm = i % 3 === 0;
                el.className = 'cnew-mote' + (isMint ? ' is-mint' : (isWarm ? ' is-warm' : ''));
                el.textContent = symbols[i % symbols.length];
                el.style.left = (Math.random() * 98) + 'vw';
                el.style.fontSize = (9 + Math.random() * 11).toFixed(1) + 'px';
                el.style.animationDuration = (11 + Math.random() * 14).toFixed(1) + 's';
                el.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
                el.style.setProperty('--drift', ((Math.random() * 60) - 30).toFixed(0) + 'px');
                motesWrap.appendChild(el);
            }
            layer.appendChild(motesWrap);
            document.body.prepend(layer);
        };

        if (document.body) mount();
        else document.addEventListener('DOMContentLoaded', mount, { once: true });
    }

    function applyTheme(themeName, persist) {
        const clean = (themeName || DEFAULT_THEME).trim() || DEFAULT_THEME;
        document.documentElement.setAttribute('data-theme', clean);
        if (persist) {
            try { localStorage.setItem(STORAGE_KEY, clean); } catch (_) {}
        }
        syncAmbientLayer(clean);
    }

    // 1. Мгновенное применение до отрисовки (URL-параметр или кэш)
    if (forcedTheme) {
        applyTheme(forcedTheme, false);
        return;
    }

    let cached = null;
    try { cached = localStorage.getItem(STORAGE_KEY); } catch (_) {}
    applyTheme(cached || DEFAULT_THEME, false);

    // 2. Актуальная тема из /themes/theme.json (на GitHub Pages)
    if (window.location.protocol !== 'file:') {
        fetch('/themes/theme.json?t=' + Date.now(), { cache: 'no-store' })
            .then(r => r.ok ? r.json() : null)
            .then(data => {
                if (data && data.theme) applyTheme(data.theme, true);
            })
            .catch(() => {});
    }
})();