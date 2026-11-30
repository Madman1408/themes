(function () {
    const STORAGE_KEY = 'streamer_site_theme';
    const DEFAULT_THEME = 'cherteya_old';

	// Мгновенная защита от вспышки старых фонов (background.webp / background1.webp) до загрузки themes.css
    (function injectAntiFlash() {
        if (document.getElementById('cnew-antiflash')) return;
        const style = document.createElement('style');
        style.id = 'cnew-antiflash';
        style.textContent = `
            html[data-theme="cherteya_new"] {
                background-color: #16362C !important;
            }
            html[data-theme="cherteya_new"] body {
                background-color: #1F4B3C !important;
                background-image: linear-gradient(155deg, #275C4A 0%, #16362C 100%) !important;
            }
            html[data-theme="cherteya_new"] .content-wrapper,
            html[data-theme="cherteya_new"] .modal-inner {
                background-color: #FAF3E4 !important;
                background-image: none !important;
            }
        `;
        const host = document.head || document.documentElement;
        host.insertBefore(style, host.firstChild);
    })();

    // Бесшовный сброс кэша themes.css (старый CSS не сбрасывается, пока новый не загрузится)
    function bustThemeCssCache() {
        if (window.location.protocol !== 'http:' && window.location.protocol !== 'https:') return;
        document.querySelectorAll('link[rel="stylesheet"][href*="themes.css"]').forEach(link => {
            if (link.dataset.cacheBusted === '1') return;
            link.dataset.cacheBusted = '1';
            const base = (link.getAttribute('href') || '').split('?')[0];
            const fresh = document.createElement('link');
            fresh.rel = 'stylesheet';
            fresh.href = base + '?t=' + Date.now();
            fresh.dataset.cacheBusted = '1';
            fresh.onload = () => link.remove();
            fresh.onerror = () => fresh.remove();
            link.insertAdjacentElement('afterend', fresh);
        });
    }
    bustThemeCssCache();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bustThemeCssCache, { once: true });
    }


    const FLOATING_STICKERS = [
        // 1. Белая кружка на зелёной подставке-лягушке с анимированным дымком
        {
            name: 'mug',
            sizeMult: 1.08,
            svg: `<svg viewBox="0 0 86 84" xmlns="http://www.w3.org/2000/svg">
                <!-- Анимированный дымок -->
                <path class="cnew-steam cnew-steam-1" d="M31 18 Q27 11 32 5" fill="none" stroke="#FFFDF8" stroke-width="2.5" stroke-linecap="round"/>
                <path class="cnew-steam cnew-steam-2" d="M43 16 Q47 9 42 3" fill="none" stroke="#FFFDF8" stroke-width="2.5" stroke-linecap="round"/>
                <!-- Общий тёмный контур зелёной подставки с ушками -->
                <g fill="#3B1D14" stroke="#3B1D14" stroke-width="5.6" stroke-linejoin="round">
                    <circle cx="20.5" cy="25.5" r="9.2"/>
                    <circle cx="55.5" cy="25.5" r="9.2"/>
                    <circle cx="38" cy="48" r="27"/>
                </g>
                <!-- Оливковая заливка подставки (без швов между ушками и кругом) -->
                <g fill="#5C7934">
                    <circle cx="20.5" cy="25.5" r="9.2"/>
                    <circle cx="55.5" cy="25.5" r="9.2"/>
                    <circle cx="38" cy="48" r="27"/>
                </g>
                <!-- Три бордовых штриха на каждом ушке -->
                <g stroke="#4E1F1B" stroke-width="2.3" stroke-linecap="round">
                    <line x1="17.2" y1="26.5" x2="15.2" y2="23.2"/>
                    <line x1="20.2" y1="25.2" x2="19.8" y2="21.0"/>
                    <line x1="23.2" y1="25.8" x2="24.5" y2="22.0"/>
                    <line x1="52.8" y1="25.8" x2="51.5" y2="22.0"/>
                    <line x1="55.8" y1="25.2" x2="56.2" y2="21.0"/>
                    <line x1="58.8" y1="26.5" x2="60.8" y2="23.2"/>
                </g>
                <!-- Сплошная белая ручка кружки справа -->
                <path d="M59 44.5 L74.5 47.2 C78.8 48 79.8 51.2 79.2 54.4 C78.6 57.4 76 59.4 71.8 58.6 L57.5 55.8 Z" fill="#FFFDF9" stroke="#3B1D14" stroke-width="2.6" stroke-linejoin="round"/>
                <path d="M58.5 53.5 L72.2 56.2 C75.2 56.8 77.2 55.6 77.8 53.8" fill="none" stroke="#E5DDD2" stroke-width="2" stroke-linecap="round"/>
                <!-- Белый ободок кружки + тёплый золотистый внутренний кант -->
                <circle cx="38" cy="48" r="22.2" fill="#FFFDF9" stroke="#3B1D14" stroke-width="2.5"/>
                <circle cx="38" cy="48" r="20.0" fill="#F2CA52"/>
                <!-- Напиток: тёмная тень сверху-справа + светлая дуга какао снизу-слева -->
                <circle cx="38" cy="48" r="18.2" fill="#8A4E35" stroke="#4D2619" stroke-width="1.2"/>
                <path d="M27.2 33.4 A18.2 18.2 0 1 0 49.4 62.2 C51.2 49.2 42.8 36.2 27.2 33.4 Z" fill="#C9784E"/>
                <path d="M23.5 41.5 A16 16 0 0 1 35 31.8" fill="none" stroke="#E29A71" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
            </svg>`
        },
        // 2. Батончик Snickers с красной рамкой, синей надписью и коричневым сердечком
        {
            name: 'snickers',
            sizeMult: 1.28,
            svg: `<svg viewBox="0 0 112 42" xmlns="http://www.w3.org/2000/svg">
                <!-- Мелкие зубчатые края обёртки слева и справа -->
                <path d="M5 6 L11 6 L11 36 L5 36 L7 33.5 L5 31 L7 28.5 L5 26 L7 23.5 L5 21 L7 18.5 L5 16 L7 13.5 L5 11 L7 8.5 Z" fill="#1E110B" stroke="#160B07" stroke-width="1.2" stroke-linejoin="round"/>
                <path d="M107 6 L101 6 L101 36 L107 36 L105 33.5 L107 31 L105 28.5 L107 26 L105 23.5 L107 21 L105 18.5 L107 16 L105 13.5 L107 11 L105 8.5 Z" fill="#1E110B" stroke="#160B07" stroke-width="1.2" stroke-linejoin="round"/>
                <!-- Основной корпус батончика -->
                <rect x="9.5" y="5.5" width="93" height="31" rx="3.5" fill="#23130C" stroke="#140A06" stroke-width="2"/>
                <line x1="12" y1="7.4" x2="100" y2="7.4" stroke="#4D3022" stroke-width="1.6" stroke-linecap="round" opacity="0.75"/>
                <!-- Карамельно-коричневая вставка справа -->
                <path d="M84.5 9.5 L96.5 9.5 Q99.5 9.5 99.5 13 L99.5 29 Q99.5 32.5 96.5 32.5 L77 32.5 Z" fill="#BC6C25"/>
                <!-- Белая этикетка с косым срезом и красной обводкой -->
                <path d="M15.5 9.5 L86.5 9.5 L78.5 32.5 L15.5 32.5 Q12.5 32.5 12.5 29 L12.5 13 Q12.5 9.5 15.5 9.5 Z" fill="#FFFBF4" stroke="#C93B1E" stroke-width="1.8" stroke-linejoin="round"/>
                <!-- Рукописная синяя надпись SNICKERS -->
                <g fill="none" stroke="#1F2B6B" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21.8 14.5 C19.2 12.6 15.6 14 16 17.3 C16.4 20.1 21.8 20.3 21.8 24.4 C21.8 28 18 29.2 15.3 27.3"/>
                    <path d="M25.2 28.2 L25.6 14 L31.2 27.4 L31.6 13.8"/>
                    <path d="M35.5 14 L35.1 28.2"/>
                    <path d="M44.6 15.2 C42 12.6 38.6 15.5 38.6 21.2 C38.6 26.8 42.2 28.8 45 26.4"/>
                    <path d="M48.2 13.8 L47.8 28.2 M53.8 14.2 L48.2 21.2 L54 28"/>
                    <path d="M62 14.2 L56.8 14.4 L56.6 27.8 L62.4 27.4 M56.7 20.8 L61.2 20.5"/>
                    <path d="M65.6 28.2 L65.6 14.2 C69.2 13.8 71.2 15.5 70.8 18.4 C70.4 20.8 68.2 21.4 65.6 21.4 L71 28"/>
                    <path d="M79.2 14.6 C76.6 12.8 73.4 14.2 73.7 17.3 C74.1 20.1 79 20.4 79 24.4 C79 28 75.5 29 73 27.2"/>
                </g>
                <!-- Контурное коричневое сердечко справа -->
                <path d="M90.8 29.2 C87.2 24.4 85.4 19.8 85.6 16.4 C85.8 13.6 88.6 13.4 90.8 16.8 C92.8 13.4 95.8 13.6 95.8 16.6 C95.8 20.2 93.6 24.8 90.8 29.2 Z" fill="none" stroke="#4A1B10" stroke-width="2.1" stroke-linejoin="round"/>
            </svg>`
        },
        // 3. Очки Wayfarer в оливковой оправе со сложенными дужками
        {
            name: 'glasses',
            sizeMult: 1.24,
            svg: `<svg viewBox="0 0 104 48" xmlns="http://www.w3.org/2000/svg">
                <!-- Сложенные дужки сзади линз (тёмный контур + приглушённая заливка) -->
                <g fill="none" stroke-linecap="round">
                    <path d="M16 16 C38 19 64 25 91 37" stroke="#3B1D14" stroke-width="10"/>
                    <path d="M16 16 C38 19 64 25 91 37" stroke="#5E5D4F" stroke-width="5.2"/>
                    <path d="M88 16 C66 19 40 25 13 37" stroke="#3B1D14" stroke-width="10"/>
                    <path d="M88 16 C66 19 40 25 13 37" stroke="#535648" stroke-width="5.2"/>
                </g>
                <!-- Полупрозрачные линзы с лёгким бликом -->
                <path d="M15 16.5 C24 15.2 37 15.8 43.5 17.5 C44.5 28 40 36.8 29 36.8 C18 36.8 14 28.5 15 16.5 Z" fill="rgba(255,248,230,0.16)"/>
                <path d="M89 16.5 C80 15.2 67 15.8 60.5 17.5 C59.5 28 64 36.8 75 36.8 C86 36.8 90 28.5 89 16.5 Z" fill="rgba(255,248,230,0.16)"/>
                <path d="M19 21 L26 18.5" stroke="#FFFDF8" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
                <path d="M65 21 L72 18.5" stroke="#FFFDF8" stroke-width="1.8" stroke-linecap="round" opacity="0.55"/>
                <!-- Основная оливковая оправа Wayfarer с толстым мостиком и уголками -->
                <path fill="#637E35" stroke="#3B1D14" stroke-width="2.7" stroke-linejoin="round" fill-rule="evenodd" d="
                    M8.5 9.5 L15.5 9.5 L17 11.2 C28 10.6 41 11.5 47 13.2 Q52 14.4 57 13.2 C63 11.5 76 10.6 87 11.2 L88.5 9.5 L95.5 9.5
                    Q98 9.5 98 12 L97.5 16.5 Q97 19 94.8 20 C94.2 31.5 88.8 41.8 75 41.8 C63 41.8 58 34.5 56.5 25.5
                    Q52 21.8 47.5 25.5 C46 34.5 41 41.8 29 41.8 C15.2 41.8 9.8 31.5 9.2 20 Q7 19 6.5 16.5 L6 12 Q6 9.5 8.5 9.5 Z
                    M15 16.5 C24 15.2 37 15.8 43.5 17.5 C44.5 28 40 36.8 29 36.8 C18 36.8 14 28.5 15 16.5 Z
                    M89 16.5 C80 15.2 67 15.8 60.5 17.5 C59.5 28 64 36.8 75 36.8 C86 36.8 90 28.5 89 16.5 Z
                "/>
                <!-- Светлый блик по верхнему краю оправы -->
                <path d="M18 13.2 C28 12.6 39 13.2 45.5 14.6 M58.5 14.6 C65 13.2 76 12.6 86 13.2" fill="none" stroke="#85A24C" stroke-width="1.5" stroke-linecap="round" opacity="0.75"/>
            </svg>`
        },
        // 4. Белый стилус (Apple Pencil) с тёмно-коричневым контуром
        {
            name: 'pencil',
            sizeMult: 1.26,
            svg: `<svg viewBox="0 0 112 24" xmlns="http://www.w3.org/2000/svg">
                <!-- Основной корпус стилуса -->
                <path d="M7 6.5 L88 6.5 C95 6.5 101.5 8.8 106.5 12 C101.5 15.2 95 17.5 88 17.5 L7 17.5 Q5 17.5 5 15.5 L5 8.5 Q5 6.5 7 6.5 Z" fill="#FAF0E4" stroke="#3E1D17" stroke-width="2.7" stroke-linejoin="round"/>
                <!-- Мягкий блик по верхнему краю и лёгкая тень снизу -->
                <path d="M8.5 8.6 L86 8.6" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round"/>
                <path d="M8.5 15.2 L86 15.2" stroke="#E5CEB8" stroke-width="2" stroke-linecap="round" opacity="0.8"/>
                <!-- Тёмная полоска-кольцо у наконечника -->
                <line x1="88" y1="6.8" x2="88" y2="17.2" stroke="#3E1D17" stroke-width="2.5"/>
                <!-- Тёмный кончик -->
                <path d="M102.2 10.1 L106.5 12 L102.2 13.9 Z" fill="#3E1D17"/>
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
        // 6. Чёрное глянцевое сердечко с круглым углублением в центре
        {
            name: 'heart',
            sizeMult: 0.88,
            svg: `<svg viewBox="0 0 72 68" xmlns="http://www.w3.org/2000/svg">
                <!-- Основной силуэт чёрного сердца -->
                <path d="M36 60.5 C26 53.5 9.5 41.5 9.5 24.5 C9.5 13.5 17.8 7.5 26.8 7.5 C31.8 7.5 34.8 10.2 36.2 13.8 C37.8 10.2 41 7.8 46.2 7.8 C55 7.8 62.5 14.2 62.5 25 C62.5 41.8 45.8 53.5 36 60.5 Z" fill="#1F1C1B" stroke="#0F0D0C" stroke-width="2.4" stroke-linejoin="round"/>
                <!-- Мягкий глянцевый блик по правому краю -->
                <path d="M49 12.6 C57 15.8 59.2 25.5 54 36.2 C52.2 40 49.4 43.2 46.4 45.8" fill="none" stroke="#5A534F" stroke-width="2.8" stroke-linecap="round" opacity="0.65"/>
                <!-- Круглое углубление в центре -->
                <circle cx="36" cy="34.5" r="14.2" fill="#141211" stroke="#2D2826" stroke-width="1.8"/>
                <!-- Светлый блик по верхне-левой дуге углубления -->
                <path d="M24.2 40.2 A13.8 13.8 0 0 1 42.2 22.2" fill="none" stroke="#756E6A" stroke-width="2.8" stroke-linecap="round" opacity="0.78"/>
                <path d="M26.5 29.5 A11.2 11.2 0 0 1 37.5 23.8" fill="none" stroke="#9B938E" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>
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

    // --- Точная адаптация заголовков (список, модалка, плитка) для cherteya_new ---
    let titleFitTimer = null;
    let titleObservers = [];
    let titleResizeHandler = null;

    function fitSingleOrTwoLines(el, maxSize, minOneLine, minTwoLines) {
        if (!el || el.offsetParent === null || el.clientWidth === 0) return;

        const range = document.createRange();
        range.selectNodeContents(el);

        el.style.display = 'block';
        el.style.whiteSpace = 'nowrap';
        el.style.overflow = 'hidden';
        el.style.textOverflow = 'clip';
        el.style.webkitLineClamp = '';
        el.style.webkitBoxOrient = '';

        let size = maxSize;
        el.style.fontSize = size + 'px';

        const getAvailW = () => {
            const cs = getComputedStyle(el);
            return el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
        };

        // 1. Пытаемся уместить в 1 строку за счёт уменьшения шрифта
        while (range.getBoundingClientRect().width > getAvailW() + 1 && size > minOneLine) {
            size -= 1;
            el.style.fontSize = size + 'px';
        }

        // 2. Если даже на минимальном размере длинное — переносим на 2 строки
        if (range.getBoundingClientRect().width > getAvailW() + 1) {
            el.style.whiteSpace = 'normal';
            el.style.overflow = 'visible';

            let lh = parseFloat(getComputedStyle(el).lineHeight) || (size * 1.2);
            while (range.getBoundingClientRect().height > lh * 2.35 && size > minTwoLines) {
                size -= 1;
                el.style.fontSize = size + 'px';
                lh = parseFloat(getComputedStyle(el).lineHeight) || (size * 1.2);
            }

            if (range.getBoundingClientRect().height > lh * 2.35) {
                el.style.display = '-webkit-box';
                el.style.webkitLineClamp = '2';
                el.style.webkitBoxOrient = 'vertical';
                el.style.overflow = 'hidden';
            }
        } else {
            el.style.overflow = 'visible';
        }
    }

    function fitAllCherteyaTitles() {
        if (document.documentElement.getAttribute('data-theme') !== 'cherteya_new') return;
        const is4k = window.innerWidth >= 2560;

        // Список (названия фильмов/игр в таблице)
        document.querySelectorAll('.movie-row .movie-title').forEach(el => {
            fitSingleOrTwoLines(el, is4k ? 28 : 24, is4k ? 20 : 16, is4k ? 16 : 13);
        });

        // Модальное окно (десктоп)
        if (window.innerWidth >= 768) {
            const modalTitle = document.getElementById('modalTitle');
            if (modalTitle) {
                fitSingleOrTwoLines(modalTitle, is4k ? 36 : 32, 18, 15);
            }
        }

        // Плитка (с учётом внутренних отступов новой рамки)
        document.querySelectorAll('.card-title-container').forEach(container => {
            const titleEl = container.querySelector('.resize-title');
            if (!titleEl || container.offsetParent === null) return;
            const cs = getComputedStyle(container);
            const maxH = container.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
            const maxW = container.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
            if (maxH <= 0 || maxW <= 0) return;

            titleEl.style.display = 'block';
            titleEl.style.whiteSpace = 'normal';
            titleEl.style.overflow = 'visible';
            titleEl.style.webkitLineClamp = '';
            titleEl.style.webkitBoxOrient = '';

            let size = 16;
            titleEl.style.fontSize = size + 'px';
            while ((titleEl.scrollHeight > maxH || titleEl.scrollWidth > maxW + 1) && size > 9) {
                size -= 0.5;
                titleEl.style.fontSize = size + 'px';
            }
            if (titleEl.scrollHeight > maxH) {
                titleEl.style.display = '-webkit-box';
                titleEl.style.webkitLineClamp = '3';
                titleEl.style.webkitBoxOrient = 'vertical';
                titleEl.style.overflow = 'hidden';
            }
        });
    }

    function scheduleTitleFit(delay = 50) {
        clearTimeout(titleFitTimer);
        titleFitTimer = setTimeout(fitAllCherteyaTitles, delay);
    }

    function mountTitleAutoFit() {
        if (titleResizeHandler) return;

        const renderArea = document.getElementById('render-area');
        if (renderArea) {
            const obs = new MutationObserver(() => scheduleTitleFit(60));
            obs.observe(renderArea, { childList: true, subtree: true });
            titleObservers.push(obs);
        }

        const modal = document.getElementById('movieModal');
        if (modal) {
            const mObs = new MutationObserver(() => {
                if (modal.classList.contains('active')) scheduleTitleFit(40);
            });
            mObs.observe(modal, { attributes: true, attributeFilter: ['class'] });
            titleObservers.push(mObs);
        }

        titleResizeHandler = () => scheduleTitleFit(80);
        window.addEventListener('resize', titleResizeHandler);

        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => scheduleTitleFit(30));
        }
        document.querySelectorAll('link[rel="stylesheet"][href*="themes.css"]').forEach(link => {
            link.addEventListener('load', () => scheduleTitleFit(30), { once: true });
        });

        scheduleTitleFit(80);
    }

    function unmountTitleAutoFit() {
        clearTimeout(titleFitTimer);
        titleObservers.forEach(o => o.disconnect());
        titleObservers = [];
        if (titleResizeHandler) {
            window.removeEventListener('resize', titleResizeHandler);
            titleResizeHandler = null;
        }
    }

    function mountCherteyaNewExtras() {
        if (document.documentElement.getAttribute('data-theme') !== 'cherteya_new') return;
        mountCherteyaNewAmbient();
        mountCustomSelects();
        mountTitleAutoFit();
    }

    function unmountCherteyaNewExtras() {
        unmountAmbient();
        unmountCustomSelects();
        unmountTitleAutoFit();
    }

    function syncAmbient(themeName) {
        if (themeName === 'cherteya_new') {
            if (document.body) {
                mountCherteyaNewExtras();
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', mountCherteyaNewExtras, { once: true });
                }
            } else {
                document.addEventListener('DOMContentLoaded', mountCherteyaNewExtras, { once: true });
            }
        } else {
            unmountCherteyaNewExtras();
        }
    }

    function applyTheme(name, persist = true) {
        const clean = (name || DEFAULT_THEME).trim();
        document.documentElement.setAttribute('data-theme', clean);
        if (persist) {
            try { localStorage.setItem(STORAGE_KEY, clean); } catch (e) {}
        }
        syncAmbient(clean);
        window.dispatchEvent(new CustomEvent('siteThemeChanged', { detail: { theme: clean } }));
    }

    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get('siteTheme') || params.get('theme');
    if (urlTheme) {
        applyTheme(urlTheme, false);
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
            .then(r => {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                return r.json();
            })
            .then(data => {
                if (data && data.theme) applyTheme(data.theme, true);
                else applyTheme(DEFAULT_THEME, true);
            })
            .catch(err => {
                console.warn('[ThemeLoader] Ошибка загрузки /themes/theme.json:', err);
                if (!document.documentElement.getAttribute('data-theme')) applyTheme(DEFAULT_THEME, false);
            });
    }
})();