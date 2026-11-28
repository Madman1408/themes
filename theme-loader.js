(function () {
    const STORAGE_KEY = 'streamer_site_theme';
    const DEFAULT_THEME = 'cherteya_old';

    const FLOATING_STICKERS = [
        // 1. Кружка-лягушка с анимированным дымком
        {
            name: 'mug',
            sizeMult: 1.02,
            svg: `<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg">
                <path class="cnew-steam cnew-steam-1" d="M25 22 Q21 15 26 9" fill="none" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/>
                <path class="cnew-steam cnew-steam-2" d="M36 20 Q40 13 35 6" fill="none" stroke="#FFFDF8" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M51 39 C60 39 60 51 51 51" fill="none" stroke="#FFFDF8" stroke-width="5.5" stroke-linecap="round"/>
                <path d="M51 39 C60 39 60 51 51 51" fill="none" stroke="#2B1A12" stroke-width="2.2" stroke-linecap="round"/>
                <circle cx="23" cy="28" r="7" fill="#6F8A48" stroke="#2B1A12" stroke-width="2.4"/>
                <circle cx="43" cy="28" r="7" fill="#6F8A48" stroke="#2B1A12" stroke-width="2.4"/>
                <path d="M21 28 Q23 26 25 28" fill="none" stroke="#2B1A12" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M41 28 Q43 26 45 28" fill="none" stroke="#2B1A12" stroke-width="1.8" stroke-linecap="round"/>
                <circle cx="33" cy="44" r="19" fill="#6F8A48" stroke="#2B1A12" stroke-width="2.6"/>
                <circle cx="33" cy="44" r="14.5" fill="#F6ECD9" stroke="#2B1A12" stroke-width="1.8"/>
                <circle cx="33" cy="44" r="12" fill="#B5754A"/>
                <ellipse cx="29" cy="40" rx="4" ry="2.2" fill="#D59A6E" opacity="0.6" transform="rotate(-25 29 40)"/>
            </svg>`
        },
        // 2. Батончик Snickers с сердечком
        {
            name: 'snickers',
            sizeMult: 1.15,
            svg: `<svg viewBox="0 0 88 42" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 10 L9 14 L4 21 L9 28 L4 32 L12 32 L12 10 Z" fill="#3B2316" stroke="#2B1A12" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M84 10 L79 14 L84 21 L79 28 L84 32 L76 32 L76 10 Z" fill="#3B2316" stroke="#2B1A12" stroke-width="2.2" stroke-linejoin="round"/>
                <rect x="11" y="9" width="66" height="24" rx="4" fill="#3B2316" stroke="#2B1A12" stroke-width="2.5"/>
                <rect x="15" y="13" width="44" height="16" rx="2" fill="#FFFDF8"/>
                <rect x="59" y="13" width="14" height="16" rx="2" fill="#D96B27"/>
                <text x="37" y="24.5" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="8.6" fill="#2B1A12" letter-spacing="0.3">SNICKERS</text>
                <path d="M66 25 C66 25 61.5 21.8 61.5 18.8 C61.5 17.3 62.7 16.3 64 16.3 C64.9 16.3 65.6 16.9 66 17.7 C66.4 16.9 67.1 16.3 68 16.3 C69.3 16.3 70.5 17.3 70.5 18.8 C70.5 21.8 66 25 66 25 Z" fill="#FAF3E4" stroke="#2B1A12" stroke-width="1.2"/>
            </svg>`
        },
        // 3. Очки в оливково-коричневой оправе
        {
            name: 'glasses',
            sizeMult: 1.12,
            svg: `<svg viewBox="0 0 84 42" xmlns="http://www.w3.org/2000/svg">
                <path d="M35 20 Q42 15 49 20" fill="none" stroke="#2B1A12" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M4 17 L11 18" stroke="#2B1A12" stroke-width="3.2" stroke-linecap="round"/>
                <path d="M73 18 L80 17" stroke="#2B1A12" stroke-width="3.2" stroke-linecap="round"/>
                <rect x="10" y="10" width="26" height="22" rx="10" fill="rgba(255,244,210,0.45)" stroke="#5D6B37" stroke-width="4.5"/>
                <rect x="10" y="10" width="26" height="22" rx="10" fill="none" stroke="#2B1A12" stroke-width="2"/>
                <rect x="48" y="10" width="26" height="22" rx="10" fill="rgba(255,244,210,0.45)" stroke="#5D6B37" stroke-width="4.5"/>
                <rect x="48" y="10" width="26" height="22" rx="10" fill="none" stroke="#2B1A12" stroke-width="2"/>
                <path d="M16 16 L22 14" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
                <path d="M54 16 L60 14" stroke="#FFFDF8" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>
            </svg>`
        },
        // 4. Карандашик
        {
            name: 'pencil',
            sizeMult: 1.05,
            svg: `<svg viewBox="0 0 76 30" xmlns="http://www.w3.org/2000/svg">
                <g transform="rotate(-12 38 15)">
                    <rect x="6" y="10" width="9" height="10" rx="2.5" fill="#F29CB0" stroke="#2B1A12" stroke-width="2.2"/>
                    <rect x="14" y="10" width="6" height="10" fill="#CBD5E1" stroke="#2B1A12" stroke-width="2.2"/>
                    <rect x="20" y="10" width="38" height="10" fill="#FAF3E4" stroke="#2B1A12" stroke-width="2.2"/>
                    <line x1="20" y1="15" x2="58" y2="15" stroke="#D96B27" stroke-width="1.4" opacity="0.55"/>
                    <polygon points="58,10 70,15 58,20" fill="#F3CFA0" stroke="#2B1A12" stroke-width="2.2" stroke-linejoin="round"/>
                    <polygon points="65,12.9 70,15 65,17.1" fill="#2B1A12"/>
                </g>
            </svg>`
        },
        // 5. Мини-блокнотик со стикерами
        {
            name: 'notebook',
            sizeMult: 0.96,
            svg: `<svg viewBox="0 0 68 68" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="9" width="46" height="50" rx="7" fill="#D96B27" stroke="#2B1A12" stroke-width="2.6"/>
                <rect x="15" y="14" width="36" height="40" rx="3.5" fill="#FAF3E4" stroke="#2B1A12" stroke-width="2"/>
                <rect x="51" y="16" width="8" height="10" rx="2" fill="#FEF08A" stroke="#2B1A12" stroke-width="2"/>
                <rect x="51" y="29" width="8" height="10" rx="2" fill="#34D899" stroke="#2B1A12" stroke-width="2"/>
                <rect x="51" y="42" width="8" height="10" rx="2" fill="#F9735B" stroke="#2B1A12" stroke-width="2"/>
                <rect x="6" y="18" width="9" height="4.5" rx="2" fill="#CBD5E1" stroke="#2B1A12" stroke-width="1.8"/>
                <rect x="6" y="31" width="9" height="4.5" rx="2" fill="#CBD5E1" stroke="#2B1A12" stroke-width="1.8"/>
                <rect x="6" y="44" width="9" height="4.5" rx="2" fill="#CBD5E1" stroke="#2B1A12" stroke-width="1.8"/>
                <line x1="21" y1="24" x2="44" y2="24" stroke="#B34F15" stroke-width="2.2" stroke-linecap="round"/>
                <line x1="21" y1="32" x2="41" y2="32" stroke="#6E5241" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
                <line x1="21" y1="39" x2="36" y2="39" stroke="#6E5241" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
            </svg>`
        },
        // 6. Тёмное глянцевое сердечко с постера
        {
            name: 'heart',
            sizeMult: 0.78,
            svg: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                <path d="M32 54 C32 54 10 40.5 10 24.5 C10 15.8 16.6 10 23.8 10 C28.1 10 30.8 12.2 32 15.2 C33.2 12.2 35.9 10 40.2 10 C47.4 10 54 15.8 54 24.5 C54 40.5 32 54 32 54 Z" fill="#352D2C" stroke="#2B1A12" stroke-width="2.8" stroke-linejoin="round"/>
                <path d="M32 49.5 C32 49.5 49 38.2 49 25 C49 18.6 44.6 14.5 39.8 14.5 C36.8 14.5 34.4 16.1 32 19.2 C38.5 17.5 45.2 21.8 44.5 28.5 C43.8 35.5 36.2 43.2 32 49.5 Z" fill="#231B1A" opacity="0.55"/>
                <path d="M17.5 25 C17.2 19.5 20.6 15.6 25.2 15.4" fill="none" stroke="#857874" stroke-width="3.2" stroke-linecap="round" opacity="0.72"/>
                <path d="M19.8 31.2 C21.2 34.4 23.6 37.5 26.8 40.2" fill="none" stroke="#6E625E" stroke-width="2.2" stroke-linecap="round" opacity="0.45"/>
            </svg>`
        }
    ];

    function createStickerNode(sticker, opts) {
        const wrap = document.createElement('div');
        wrap.className = `cnew-float-item cnew-item-${sticker.name}`;
        wrap.innerHTML = sticker.svg;

        wrap.style.left = opts.left + 'vw';
        wrap.style.width = Math.round(opts.baseSize * (sticker.sizeMult || 1)) + 'px';
        wrap.style.animationDuration = opts.duration + 's';
        wrap.style.animationDelay = opts.delay.toFixed(2) + 's';
        wrap.style.setProperty('--drift', opts.drift + 'px');
        wrap.style.setProperty('--rot-start', opts.rotStart + 'deg');
        wrap.style.setProperty('--rot-mid', (opts.rotStart + opts.spinDir * 180) + 'deg');
        wrap.style.setProperty('--rot-end', (opts.rotStart + opts.spinDir * 360) + 'deg');
        return wrap;
    }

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

        const isMobile = window.innerWidth < 768;
		
        const duration = 66;
        const perSide = FLOATING_STICKERS.length;

        if (isMobile) {
            const mobileLanes = [6, 74, 18, 66, 36, 80];
			
            for (let i = 0; i < perSide; i++) {
                motes.appendChild(createStickerNode(FLOATING_STICKERS[i], {
                    left: mobileLanes[i],
                    baseSize: 56,
                    duration,
                    delay: -(i / perSide) * duration,
                    drift: (i % 2 === 0 ? 14 : -14),
                    rotStart: (i * 45) % 360,
                    spinDir: i % 2 === 0 ? 1 : -1
                }));
            }
        } else {
            const leftLanes = [2.2, 7.2, 3.0, 7.8, 2.5, 6.8];
            for (let i = 0; i < perSide; i++) {
                motes.appendChild(createStickerNode(FLOATING_STICKERS[i], {
                    left: leftLanes[i],
                    baseSize: 78,
                    duration,
                    delay: -(i / perSide) * duration,
                    drift: (i % 2 === 0 ? 16 : -16),
                    rotStart: (i * 55) % 360,
                    spinDir: i % 2 === 0 ? 1 : -1
                }));
            }

            const rightLanes = [88.2, 92.8, 87.6, 92.4, 88.8, 93.0];
            for (let i = 0; i < perSide; i++) {
                const sticker = FLOATING_STICKERS[(i + 2) % perSide];
                motes.appendChild(createStickerNode(sticker, {
                    left: rightLanes[i],
                    baseSize: 78,
                    duration,
                    delay: -((i + 0.5) / perSide) * duration,
                    drift: (i % 2 === 0 ? -16 : 16),
                    rotStart: (i * 70 + 25) % 360,
                    spinDir: i % 2 === 0 ? -1 : 1
                }));
            }
        }

        const symbols = ['✦', '•', '✧', '⋆'];
        const sparkCount = isMobile ? 6 : 10;
        for (let i = 0; i < sparkCount; i++) {
            const el = document.createElement('span');
            const variant = i % 3 === 0 ? ' is-mint' : (i % 3 === 1 ? ' is-warm' : '');
            el.className = 'cnew-mote' + variant;
            el.textContent = symbols[i % symbols.length];

            el.style.left = (Math.random() * 96 + 2).toFixed(1) + 'vw';
            el.style.fontSize = (Math.random() * 8 + 9).toFixed(0) + 'px';
            el.style.animationDuration = (Math.random() * 14 + 16).toFixed(1) + 's';
            el.style.animationDelay = (-Math.random() * 26).toFixed(1) + 's';
            el.style.setProperty('--drift', ((Math.random() - 0.5) * 60).toFixed(0) + 'px');

            motes.appendChild(el);
        }

        layer.appendChild(motes);
        document.body.insertBefore(layer, document.body.firstChild);
    }

    function unmountAmbient() {
        const existing = document.getElementById('theme-ambient-layer');
        if (existing) existing.remove();
    }

    // --- Кастомные скруглённые выпадающие списки фильтров (только для cherteya_new) ---
    let customSelectInstances = [];
    let selectGlobalListenersBound = false;

    function closeAllCustomSelects(exceptWrap) {
        customSelectInstances.forEach(inst => {
            if (inst.wrap !== exceptWrap) inst.wrap.classList.remove('is-open');
        });
    }

    function bindSelectGlobalListeners() {
        if (selectGlobalListenersBound) return;
        selectGlobalListenersBound = true;
        document.addEventListener('click', () => closeAllCustomSelects(null));
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeAllCustomSelects(null);
        });
    }

    function mountCustomSelects() {
        if (!document.body) return;
        bindSelectGlobalListeners();

        const nativeDesc = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value');
        document.querySelectorAll('select.sort-select').forEach(sel => {
            if (sel.dataset.cnewUpgraded === '1') return;
            sel.dataset.cnewUpgraded = '1';
            sel.classList.add('cnew-native-hidden');

            const wrap = document.createElement('div');
            wrap.className = 'cnew-select';

            const trigger = document.createElement('button');
            trigger.type = 'button';
            trigger.className = 'cnew-select-trigger';

            const labelSpan = document.createElement('span');
            labelSpan.className = 'cnew-select-label';

            const arrowSpan = document.createElement('span');
            arrowSpan.className = 'cnew-select-arrow';
            arrowSpan.innerHTML = `<svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M7.247 11.14 2.451 5.658C1.885 5.013 2.345 4 3.204 4h9.592a1 1 0 0 1 .753 1.659l-4.796 5.48a1 1 0 0 1-1.506 0z"/></svg>`;

            trigger.appendChild(labelSpan);
            trigger.appendChild(arrowSpan);

            const menu = document.createElement('div');
            menu.className = 'cnew-select-menu';

            wrap.appendChild(trigger);
            wrap.appendChild(menu);
            sel.insertAdjacentElement('afterend', wrap);

            const syncSelected = () => {
                const selectedOpt = sel.options[sel.selectedIndex];
                labelSpan.textContent = selectedOpt ? selectedOpt.textContent : '';
                const currentVal = nativeDesc.get.call(sel);
                menu.querySelectorAll('.cnew-select-option').forEach(btn => {
                    btn.classList.toggle('is-selected', btn.dataset.value === currentVal);
                });
            };

            const rebuildOptions = () => {
                menu.innerHTML = '';
                Array.from(sel.options).forEach(opt => {
                    const item = document.createElement('button');
                    item.type = 'button';
                    item.className = 'cnew-select-option';
                    item.dataset.value = opt.value;
                    item.textContent = opt.textContent;
                    item.addEventListener('click', (e) => {
                        e.stopPropagation();
                        nativeDesc.set.call(sel, opt.value);
                        syncSelected();
                        wrap.classList.remove('is-open');
                        sel.dispatchEvent(new Event('change', { bubbles: true }));
                    });
                    menu.appendChild(item);
                });
                syncSelected();
            };

            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                const willOpen = !wrap.classList.contains('is-open');
                closeAllCustomSelects(willOpen ? wrap : null);
                wrap.classList.toggle('is-open', willOpen);
            });

            // Синхронизируем, даже если скрипт на странице меняет select.value напрямую
            Object.defineProperty(sel, 'value', {
                configurable: true,
                get() { return nativeDesc.get.call(this); },
                set(v) {
                    nativeDesc.set.call(this, v);
                    syncSelected();
                }
            });

            const onNativeChange = () => syncSelected();
            sel.addEventListener('change', onNativeChange);

            const observer = new MutationObserver(() => rebuildOptions());
            observer.observe(sel, { childList: true, subtree: true, characterData: true });

            rebuildOptions();
            customSelectInstances.push({ sel, wrap, observer, onNativeChange });
        });
    }

    function unmountCustomSelects() {
        customSelectInstances.forEach(inst => {
            inst.observer.disconnect();
            inst.sel.removeEventListener('change', inst.onNativeChange);
            delete inst.sel.value;
            delete inst.sel.dataset.cnewUpgraded;
            inst.sel.classList.remove('cnew-native-hidden');
            inst.wrap.remove();
        });
        customSelectInstances = [];
    }

    function mountCherteyaNewExtras() {
        mountCherteyaNewAmbient();
        mountCustomSelects();
    }

    function unmountCherteyaNewExtras() {
        unmountAmbient();
        unmountCustomSelects();
    }

    function syncAmbient(themeName) {
        if (themeName === 'cherteya_new') {
            if (document.body) {
                mountCherteyaNewExtras();
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', mountCustomSelects, { once: true });
                }
            } else {
                document.addEventListener('DOMContentLoaded', mountCherteyaNewExtras, { once: true });
            }
        } else {
            unmountCherteyaNewExtras();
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