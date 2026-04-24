// space.js
const spaceStyles = `
/* Bookshelf Space Theme */
.bookshelf-space { position: fixed; inset: 0; background: #050510; z-index: 30000; overflow: hidden; display: flex; align-items: center; justify-content: center; animation: fadeIn 0.5s ease-out; }
.space-starfield { position: absolute; inset: -50%; width: 200%; height: 200%; background-image: radial-gradient(2px 2px at 20px 30px, #eee, rgba(0, 0, 0, 0)), radial-gradient(2px 2px at 40px 70px, #fff, rgba(0, 0, 0, 0)), radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0, 0, 0, 0)), radial-gradient(2px 2px at 90px 40px, #fff, rgba(0, 0, 0, 0)), radial-gradient(2px 2px at 130px 80px, #fff, rgba(0, 0, 0, 0)), radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0, 0, 0, 0)); background-repeat: repeat; background-size: 200px 200px; pointer-events: none; animation: starDrift 100s linear infinite; opacity: 0.6; }
@keyframes starDrift { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
.planet-indicator { position: absolute; width: 40px; height: 40px; margin: -20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; z-index: 90000; pointer-events: none; transition: 0.1s linear; }
.planet-indicator-arrow { position: absolute; font-size: 1rem; top: -15px; }
.planet-indicator-label { position: absolute; bottom: -20px; font-size: 0.6rem; font-weight: bold; color: white; white-space: nowrap; text-shadow: 0 1px 3px black; }
.floating-book { position: absolute; width: 60px; cursor: pointer; }
.floating-book .inv-item-name { color: white; text-shadow: 0 2px 5px rgba(0, 0, 0, 1), 0 0 10px rgba(0, 0, 0, 0.8); font-size: 0.8rem; top: 115%; width: 200%; }
.floating-book .inv-icon { font-size: 2.2rem; }
.tiny-space-donut { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 50px; height: 50px; cursor: pointer; z-index: 100; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.glitch-donut { font-size: 2.5rem; animation: floatDonut 3s ease-in-out infinite, donutGlitch 4s infinite; filter: drop-shadow(0 0 15px #f1c40f); z-index: 2; }
.donut-label { position: absolute; top: 100%; font-family: 'Inter', sans-serif; font-weight: 900; font-size: 0.7rem; color: #f1c40f; text-shadow: 0 2px 4px rgba(0, 0, 0, 0.8), 0 0 10px rgba(241, 196, 15, 0.8); white-space: nowrap; pointer-events: none; letter-spacing: 2px; z-index: 3; animation: pulseGlow 2s infinite alternate; }
.donut-emojis { position: absolute; inset: 0; pointer-events: none; z-index: 1; }
.donut-emojis span { position: absolute; top: 50%; left: 50%; font-size: 1rem; opacity: 0; animation: emitEmojis 2s infinite linear; }
.donut-emojis span:nth-child(1) { animation-delay: 0s; }
.donut-emojis span:nth-child(2) { animation-delay: 0.6s; }
.donut-emojis span:nth-child(3) { animation-delay: 1.2s; }
@keyframes emitEmojis { 0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; } 100% { transform: translate(-50%, -200%) scale(1.5) rotate(45deg); opacity: 0; filter: blur(2px); } }
@keyframes floatDonut { 0%, 100% { transform: translateY(0) scale(1); filter: drop-shadow(0 0 10px #f1c40f); } 50% { transform: translateY(-10px) scale(1.1); filter: drop-shadow(0 0 25px #f1c40f); } }
@keyframes donutGlitch { 0%, 94%, 98%, 100% { transform: translate(0) skew(0deg); filter: drop-shadow(0 0 10px #f1c40f) hue-rotate(0deg); } 96% { transform: translate(-3px, 3px) skew(-15deg); filter: drop-shadow(0 0 10px #e74c3c) hue-rotate(90deg); } 99% { transform: translate(3px, -3px) skew(15deg); filter: drop-shadow(0 0 10px #3498db) hue-rotate(-90deg); } }
@keyframes spaceFloat { 0%, 100% { transform: translateY(0px) rotate(0deg); } 33% { transform: translateY(-15px) rotate(4deg); } 66% { transform: translateY(10px) rotate(-4deg); } }

/* Space Planets & Elements */
.planet-wrapper { position: relative; display: flex; align-items: center; justify-content: center; }
.real-donut {
    width: 140px; height: 140px; border-radius: 50%; position: relative;
    background-color: #ffb375; /* Dough base */
    box-shadow: -3px 6px 12px 1px rgba(0, 0, 0, 0.4), -1px 2px 2px 0px rgba(0, 0, 0, 0.2), inset 2px -3px 6px 0px rgba(86, 41, 28, 0.6);
    -webkit-mask-image: radial-gradient(circle at 50% 50%, transparent 22%, black 23%);
    mask-image: radial-gradient(circle at 50% 50%, transparent 22%, black 23%);
    z-index: 10;
}
.real-donut-icing {
    width: 94%; height: 94%; border-radius: 50%; position: absolute; top: 3%; left: 3%;
    box-shadow: inset 0 0 10px rgba(255,255,255,0.3);
    filter: drop-shadow(0 0 2px rgba(45, 10, 23, 0.5));
    z-index: 2; overflow: hidden;
}
.real-sprinkle {
    position: absolute; width: 4px; height: 12px; border-radius: 2px; z-index: 30;
    box-shadow: -1px 1px 2px rgba(136, 14, 79, 0.4);
}
.real-sprinkle::before {
    content: ""; position: absolute; inset: 0; border-radius: inherit;
    background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 50%, rgba(255,255,255,0) 100%);
}
.planet-orbital {
    position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
    border-radius: 50%; pointer-events: none;
}
.orb-1 { width: 180px; height: 180px; border: 2px dashed rgba(255,255,255,0.2); animation: spinOrbital 15s linear infinite; transition: all 0.3s; }
.orb-1.orbiting-active { border: 4px solid #4ade80; box-shadow: 0 0 20px #4ade80, inset 0 0 20px #4ade80; background: rgba(74, 222, 128, 0.1); animation: spinOrbital 2s linear infinite; z-index: 50; }
.orb-2 { width: 220px; height: 220px; border: 2px dotted rgba(255,255,255,0.15); animation: spinOrbital 25s linear infinite reverse; }
.orb-3 { width: 260px; height: 260px; border: 1px solid rgba(255,255,255,0.1); animation: spinOrbital 35s linear infinite; }
@keyframes spinOrbital { 100% { transform: translate(-50%, -50%) rotate(360deg); } }
@keyframes radarSweep { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
@keyframes radarColorCycle {
    0%, 24.99% { filter: hue-rotate(0deg); }
    25%, 49.99% { filter: hue-rotate(90deg); }
    50%, 74.99% { filter: hue-rotate(180deg); }
    75%, 99.99% { filter: hue-rotate(270deg); }
    100% { filter: hue-rotate(360deg); }
}
.black-die-cut {
    color: #fff;
    text-shadow: 1px 1px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000, 0 2px 0 #000, 0 -2px 0 #000, 2px 0 0 #000, -2px 0 0 #000;
    filter: drop-shadow(0 4px 4px rgba(0,0,0,0.6));
}
.speed-hud {
    position: absolute; bottom: 80px; right: 32px; display: flex; gap: 10px; align-items: center; z-index: 50; pointer-events: auto;
}
.brake-btn {
    background: rgba(231, 76, 60, 0.2); border: 1px solid rgba(231, 76, 60, 0.5);
    color: #e74c3c; width: 44px; height: 44px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; font-size: 1.4rem;
    cursor: pointer; backdrop-filter: blur(4px); transition: 0.2s;
    box-shadow: 0 0 10px rgba(231, 76, 60, 0.2);
}
.brake-btn:hover { background: rgba(231, 76, 60, 0.5); color: white; transform: scale(1.1); box-shadow: 0 0 15px rgba(231, 76, 60, 0.5); }
.brake-btn:active { transform: scale(0.9); }
.asteroid-wrapper { position: absolute; pointer-events: auto; display: flex; align-items: center; z-index: 20; }
.asteroid-trail {
    position: absolute; right: 80%; top: 50%; height: 2px; width: 80px;
    background: linear-gradient(to right, transparent, rgba(255,255,255,0.6));
    transform-origin: right center; filter: blur(1px); pointer-events: none;
}
.die-cut {
    filter: drop-shadow(0 4px 6px rgba(0,0,0,0.4));
    text-shadow: 2px 0 0 white, -2px 0 0 white, 0 2px 0 white, 0 -2px 0 white, 1px 1px 0 white, -1px -1px 0 white, 1px -1px 0 white, -1px 1px 0 white;
}
.target-labels { font-family: 'Courier New', monospace; font-weight: 900; font-size: 11px; color: #4ade80; text-shadow: 0 0 5px #4ade80, 0 0 10px #4ade80, 0 2px 2px #000; letter-spacing: 1px; }

#global-space-fx { position: fixed; inset: 0; z-index: 8500; pointer-events: none; overflow: visible; }
.rocket-trail-particle { position: absolute; width: 6px; height: 6px; background: #00cec9; border-radius: 50%; box-shadow: 0 0 10px #00cec9, 0 0 20px #81ecec; pointer-events: none; animation: fadeTrail 1s forwards; transform: translate(-50%, -50%); }
@keyframes fadeTrail { 0% { opacity: 1; transform: translate(-50%, -50%) scale(1.5); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(0.1); } }
.tippy-box[data-theme~='asteroid-ad'] { background-color: #ffffff; color: #1a1a1a; border-radius: 12px; font-family: 'Nunito', sans-serif; font-size: 1rem; border: 1px solid rgba(0, 0, 0, 0.1); box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); padding: 6px 12px; font-weight: 800; }
.tippy-box[data-theme~='asteroid-ad'][data-placement^='top']>.tippy-arrow::before { border-top-color: #ffffff; }
.tippy-box[data-theme~='asteroid-ad'][data-placement^='bottom']>.tippy-arrow::before { border-bottom-color: #ffffff; }
.tippy-box[data-theme~='asteroid-ad'][data-placement^='left']>.tippy-arrow::before { border-left-color: #ffffff; }
.tippy-box[data-theme~='asteroid-ad'][data-placement^='right']>.tippy-arrow::before { border-right-color: #ffffff; }

/* Space Context Menu */
.space-context-menu {
    position: fixed;
    z-index: 100000;
    background: rgba(15, 23, 42, 0.7);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border-radius: 12px;
    padding: 4px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 180px;
    transform: scale(0.9);
    opacity: 0;
    transition: 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    pointer-events: none;
    box-shadow: 0 10px 40px rgba(0,0,0,0.6);
}
.space-context-menu.active {
    transform: scale(1);
    opacity: 1;
    pointer-events: auto;
}
.space-context-menu::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 14px;
    z-index: -1;
    background: linear-gradient(135deg, #00cec9, #6c5ce7, #fd79a8, #f1c40f, #00cec9);
    background-size: 200% 200%;
    animation: auroraBorder 4s linear infinite;
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
}
@keyframes auroraBorder { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
.space-menu-item {
    padding: 10px 14px;
    color: white;
    font-family: 'Nunito', sans-serif;
    font-weight: 800;
    font-size: 0.85rem;
    cursor: pointer;
    border-radius: 8px;
    transition: 0.2s;
    display: flex;
    align-items: center;
    gap: 8px;
}
.space-menu-item:hover { background: rgba(255,255,255,0.15); transform: translateX(4px); }
.algo-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; max-height: 300px; overflow-y: auto; padding: 4px; }
.algo-cat { display: flex; align-items: center; gap: 8px; background: rgba(0,0,0,0.05); padding: 8px; border-radius: 8px; cursor: pointer; border: 1px solid rgba(0,0,0,0.1); transition: 0.2s; }
.algo-cat:hover { background: rgba(0,0,0,0.1); }
.algo-cat input { pointer-events: none; }

.health-bar-container { width: 100%; height: 6px; background: rgba(0,0,0,0.6); border: 1px solid rgba(255,255,255,0.2); border-radius: 3px; overflow: hidden; margin-top: 2px; }
.health-bar-fill { height: 100%; background: #2ecc71; transition: width 0.2s, background 0.2s; }
.health-bar-fill.low { background: #e74c3c; }
.space-explosion { position: absolute; width: 60px; height: 60px; background: radial-gradient(circle, #f1c40f, #e74c3c, transparent 70%); border-radius: 50%; pointer-events: none; animation: explodeAnim 0.5s ease-out forwards; z-index: 5000; mix-blend-mode: screen; }
@keyframes explodeAnim { 0% { transform: translate(-50%, -50%) scale(0.2); opacity: 1; } 100% { transform: translate(-50%, -50%) scale(2.5); opacity: 0; } }
.radar-slider { -webkit-appearance: none; width: 60%; background: rgba(255,255,255,0.2); height: 4px; border-radius: 2px; outline: none; margin-top: 20px; }
.radar-slider::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; background: #4ade80; border-radius: 50%; cursor: pointer; box-shadow: 0 0 10px #4ade80; }
.universe-bg { will-change: transform; position: absolute; inset: 0; pointer-events: none; }
.star-layer { will-change: background-position; }
.speed-lines {
    position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background: repeating-radial-gradient(circle at center, transparent 0, transparent 100px, rgba(255,255,255,0.2) 101px, transparent 105px);
    animation: warpSpeed 0.6s linear infinite; mix-blend-mode: screen;
}
@keyframes warpSpeed {
    0% { transform: scale(1); opacity: 0; }
    50% { opacity: 1; }
    100% { transform: scale(2.5); opacity: 0; }
}

/* Discovery System Styles */
.discovery-card-wrapper {
    position: absolute;
    pointer-events: auto;
    transition: z-index 0.2s;
    will-change: transform;
    transform-style: preserve-3d;
}
.discovery-card {
    width: 180px;
    background: #ffffff;
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s;
    box-shadow: 0 10px 30px rgba(0,0,0,0.4);
    overflow: hidden;
    border: 4px solid var(--cat-color, #fff);
    position: relative;
}
.discovery-header {
    padding: 8px 10px;
    display: flex;
    align-items: center;
    gap: 8px;
    background: #fff;
    border-bottom: 1px solid rgba(0,0,0,0.05);
}
.discovery-avatar {
    width: 22px; height: 22px; border-radius: 50%; background: var(--cat-color); display:flex; align-items:center; justify-content:center; font-size:11px; color:white; font-weight:bold; box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}
.discovery-header-text {
    font-family: 'Nunito', sans-serif; font-weight: 800; font-size: 0.7rem; color: #1a1a1a; text-transform: uppercase; letter-spacing: 0.5px;
}
.discovery-image-container {
    width: 100%; aspect-ratio: 1/1; position: relative; overflow: hidden;
    background: linear-gradient(135deg, var(--cat-color), #f8f9fa);
    display: flex; align-items: center; justify-content: center;
}
.discovery-image-container img {
    width: 100%; height: 100%; object-fit: cover;
}
.discovery-footer {
    padding: 10px;
    background-color: #fdfbf7;
    background-image: 
        url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.06'/%3E%3C/svg%3E"),
        radial-gradient(rgba(0,0,0,0.1) 1px, transparent 1px);
    background-size: 100% 100%, 10px 10px;
}
.discovery-action-icon {
    font-size: 1.1rem; cursor: pointer; color: #1a1a1a;
}
.discovery-action-icon.active { color: #e74c3c; }
.discovery-title {
    font-family: 'Nunito', sans-serif; font-weight: 900; font-size: 0.85rem; color: #1a1a1a; line-height: 1.2;
}
.discovery-bio {
    font-family: 'Nunito', sans-serif; font-weight: 600; font-size: 0.7rem; color: #555; margin-top: 4px;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.radar-fav-btn {
    position: absolute;
    top: 0px;
    left: -20px;
    width: 36px;
    height: 36px;
    background: #fff;
    border: 3px solid #1a1a1a;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 3px 3px 0px rgba(0,0,0,0.8);
    z-index: 60;
    cursor: pointer;
    transition: 0.2s;
}
.radar-fav-btn:hover { transform: scale(1.1) rotate(-10deg); }
`;

if (!document.getElementById("space-styles")) {
    const s = document.createElement("style");
    s.id = "space-styles";
    s.textContent = spaceStyles;
    document.head.appendChild(s);
}

window.DiscoveryEngine = (function () {
    let db = JSON.parse(localStorage.getItem('discovery_db') || '{}');
    let gaQueue = [];

    // Config holds credentials and global settings
    let config = {
        ga4_measurement_id: '',
        ga4_api_secret: '',
        client_id: localStorage.getItem('twogether_uid') || 'anonymous_user',
        // Fallback thumbnail generator using Google API if 'thumb' is omitted
        screenshotService: (url) => `https://s2.googleusercontent.com/s2/favicons?domain_url=${encodeURIComponent(url)}&sz=256`
    };

    const CATEGORY_COLORS = {
        'art': '#ff9ff3',
        'tech': '#48dbfb',
        'lifestyle': '#1dd1a1',
        'finance': '#feca57',
        'gaming': '#ff6b6b',
        'social': '#9b59b6',
        'news': '#e74c3c',
        'music': '#00d2d3',
        'science': '#54a0ff',
        'fashion': '#ff9f43',
        'food': '#ff6b81',
        'sports': '#10ac84',
        'travel': '#01a3a4',
        'education': '#f368e0',
        'history': '#9980FA',
        'philosophy': '#D1C4E9',
        'health': '#81C784'
    };

    function pseudoNoise(seed, idStr, offset) {
        let hash = seed;
        for (let i = 0; i < idStr.length; i++) hash += idStr.charCodeAt(i) * offset;
        hash = Math.imul(hash ^ hash >>> 15, hash | 1);
        hash ^= hash + Math.imul(hash ^ hash >>> 7, hash | 61);
        return ((hash ^ hash >>> 14) >>> 0) / 4294967296;
    }

    function saveDB() {
        localStorage.setItem('discovery_db', JSON.stringify(db));
    }

    function trackEvent(type, card) {
        const siteId = card.id;
        const category = card.category || 'general';

        if (!db[siteId]) {
            db[siteId] = { impressions: 0, clicks: 0, hovers: 0, weight_dynamic: 0, last_seen: Date.now() };
        }
        const record = db[siteId];
        if (type === 'impression') {
            record.impressions++;
            record.last_seen = Date.now();
        } else if (type === 'click') {
            record.clicks++;
            record.weight_dynamic += 10;
        } else if (type === 'hover') {
            record.hovers++;
            record.weight_dynamic += 1;
        }
        saveDB();

        // Update category preferences for the user
        let categoryPrefs = JSON.parse(localStorage.getItem('discovery_category_prefs') || '{}');
        if (!categoryPrefs[category]) categoryPrefs[category] = 0;
        if (type === 'click') categoryPrefs[category] += 10;
        else if (type === 'hover') categoryPrefs[category] += 1;
        localStorage.setItem('discovery_category_prefs', JSON.stringify(categoryPrefs));

        gaQueue.push({ event: type, site_id: siteId, category: category, timestamp: Date.now() });
        if (gaQueue.length >= 10) flushGA4(); // Batch size
    }

    // Listen for the custom event to remove fav from modal globally
    window.addEventListener('remove-fav', (e) => {
        const id = e.detail;
        let favs = JSON.parse(localStorage.getItem('twogether_space_favs') || '[]');
        const idx = favs.findIndex(f => f.id === id);
        if (idx > -1) {
            favs.splice(idx, 1);
            localStorage.setItem('twogether_space_favs', JSON.stringify(favs));
            if (window.closePopup) window.closePopup();
            // Re-trigger the show event automatically
            setTimeout(() => document.dispatchEvent(new Event('show-favs')), 300);
        }
    });

    function flushGA4() {
        if (gaQueue.length === 0 || !config.ga4_measurement_id || !config.ga4_api_secret) return;

        const events = gaQueue.map(q => {
            let eventName = 'view_item';
            if (q.event === 'click') eventName = 'select_content';
            if (q.event === 'hover') eventName = 'hover_item';

            return {
                name: eventName,
                params: {
                    item_id: q.site_id,
                    content_type: 'discovery_card'
                }
            };
        });

        // Send batched payload via GA4 Measurement Protocol
        fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${config.ga4_measurement_id}&api_secret=${config.ga4_api_secret}`, {
            method: 'POST',
            body: JSON.stringify({
                client_id: config.client_id,
                events: events
            })
        }).catch(e => console.log("[DiscoveryEngine] GA4 Sync Error (Ignored in game loop):", e.message));

        gaQueue = [];
    }

    // Flush every 20 seconds regardless of queue size
    setInterval(flushGA4, 20000);

    function getCardsForSector(secX, secY, catalog, baseSeed) {
        if (!catalog || catalog.length === 0) return [];

        const sectorKey = `${secX}_${secY}`;
        const secSeed = Math.floor(pseudoNoise(baseSeed, sectorKey, 1) * 100000);

        // Guarantee at least 1 site per sector. Max 3 based on noise.
        const count = Math.max(1, Math.min(3, 1 + Math.floor(pseudoNoise(baseSeed, sectorKey, 2) * 3)));

        // Score all sites dynamically to find best candidates
        let categoryPrefs = JSON.parse(localStorage.getItem('discovery_category_prefs') || '{}');
        const disabledCats = JSON.parse(localStorage.getItem('discovery_disabled_cats') || '[]');
        const CATEGORY_PREFERENCE_FACTOR = 0.8; // How much category preference influences the score

        let filteredCatalog = catalog.filter(site => !disabledCats.includes(site.category));
        if (filteredCatalog.length === 0) filteredCatalog = catalog; // Fallback if all disabled

        let scoredCatalog = filteredCatalog.map(site => {
            const record = db[site.id] || { impressions: 0, clicks: 0, hovers: 0, weight_dynamic: 0, last_seen: 0 };
            const ctr = record.impressions > 0 ? (record.clicks / record.impressions) : 0;
            const daysSinceSeen = (Date.now() - record.last_seen) / (1000 * 60 * 60 * 24);
            const decay = Math.min(daysSinceSeen * 0.5, 10);
            const recencyBoost = daysSinceSeen > 7 ? 5 : 0;

            let categoryBoost = (categoryPrefs[site.category] || 0) * CATEGORY_PREFERENCE_FACTOR;

            // Apply slight random noise variation per site per sector to avoid absolute staleness
            const siteNoise = pseudoNoise(secSeed, site.id, 4);
            const score = ((site.weight_base || 10) + (ctr * 100) + record.weight_dynamic + recencyBoost - decay + categoryBoost) * siteNoise;

            return { ...site, score };
        }).sort((a, b) => b.score - a.score);

        let cards = [];
        for (let i = 0; i < count; i++) {
            // Pick randomly from the ENTIRE catalog to ensure all kinds of sites show up
            const pickIndex = Math.floor(pseudoNoise(secSeed, `pick_${i}`, 5) * scoredCatalog.length);
            const selectedSite = scoredCatalog[pickIndex % scoredCatalog.length];

            // Scatter securely within the 4000x4000 sector bounds (avoid exact edges)
            const offsetX = 500 + pseudoNoise(secSeed, `x_${i}`, 6) * 3000;
            const offsetY = 500 + pseudoNoise(secSeed, `y_${i}`, 7) * 3000;
            const rot = (pseudoNoise(secSeed, `rot_${i}`, 8) - 0.5) * 16; // -8 to +8 deg
            const rx = (pseudoNoise(secSeed, `rx_${i}`, 9) - 0.5) * 40; // -20 to 20 deg
            const ry = (pseudoNoise(secSeed, `ry_${i}`, 10) - 0.5) * 40; // -20 to 20 deg

            const absoluteX = (secX * 4000) + offsetX;
            const absoluteY = (secY * 4000) + offsetY;

            const finalThumb = selectedSite.thumb || config.screenshotService(selectedSite.url);

            cards.push({
                ...selectedSite,
                instance_id: `${sectorKey}_${i}_${selectedSite.id}`, // Unique DOM key per spawn
                thumb: finalThumb,
                x: absoluteX,
                y: absoluteY,
                rot: rot,
                rx: rx,
                ry: ry,
                color: CATEGORY_COLORS[selectedSite.category] || '#34495e'
            });
        }

        return cards;
    }

    return {
        init: (options = {}) => {
            if (options.ga4_measurement_id) config.ga4_measurement_id = options.ga4_measurement_id;
            if (options.ga4_api_secret) config.ga4_api_secret = options.ga4_api_secret;
            if (options.screenshotService) config.screenshotService = options.screenshotService;
            console.log("[DiscoveryEngine] Ready for production telemetry.");
        },
        getCardsForSector,
        trackEvent,
        CATEGORY_COLORS,
        handleCardClick: (card) => {
            // This function is now called AFTER the modal is confirmed.
            trackEvent('click', card); // Pass full card for category tracking
            if (card.url) {
                window.open(card.url, '_blank', 'noopener,noreferrer');
            }
        }
    };
})();

window.SpaceBackground = {
    props: ['donnect', 'isBookOpen'],
    template: `
    <div>
        <!-- Global Space Artifacts & Ads -->
        <div id="global-space-fx" v-if="!isBookOpen || donnect.state.portalsOpen"
          :style="{ transform: 'translate(' + donnect.state.globalCamera.x + 'px, ' + donnect.state.globalCamera.y + 'px)' }">
        </div>

        <!-- Space Background for Closed Book -->
        <div v-if="!isBookOpen && !donnect.state.portalsOpen"
          class="fixed inset-0 z-[1] pointer-events-none overflow-hidden bg-[#050510]">
          <div class="absolute inset-0 opacity-40"
            :style="{ backgroundPosition: (donnect.state.globalCamera.x * 0.05) + 'px ' + (donnect.state.globalCamera.y * 0.05) + 'px', backgroundImage: 'radial-gradient(1px 1px at 10% 10%, #fff, transparent), radial-gradient(1px 1px at 30% 40%, #fff, transparent), radial-gradient(2px 2px at 60% 80%, #ddd, transparent), radial-gradient(1px 1px at 80% 20%, #fff, transparent), radial-gradient(1.5px 1.5px at 90% 90%, #eee, transparent)', backgroundSize: '100px 100px' }">
          </div>
          <div class="absolute inset-0 opacity-60"
            :style="{ backgroundPosition: (donnect.state.globalCamera.x * 0.1) + 'px ' + (donnect.state.globalCamera.y * 0.1) + 'px', backgroundImage: 'radial-gradient(2px 2px at 15% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 45% 45%, #fff, transparent), radial-gradient(2.5px 2.5px at 75% 15%, #ddd, transparent), radial-gradient(2px 2px at 25% 85%, #fff, transparent)', backgroundSize: '150px 150px' }">
          </div>
          <div class="absolute inset-0 opacity-80"
            :style="{ backgroundPosition: (donnect.state.globalCamera.x * 0.2) + 'px ' + (donnect.state.globalCamera.y * 0.2) + 'px', backgroundImage: 'radial-gradient(3px 3px at 5% 5%, #fff, transparent), radial-gradient(2px 2px at 55% 55%, #fff, transparent), radial-gradient(3px 3px at 95% 35%, #ddd, transparent), radial-gradient(2.5px 2.5px at 35% 95%, #fff, transparent)', backgroundSize: '250px 250px' }">
          </div>
        </div>
    </div>
    `
};

window.SpaceEngine = {
    clearAll: () => {
        if (window.ActiveAsteroids) {
            window.ActiveAsteroids.forEach(ast => {
                if (ast.el) {
                    if (ast.el._tippy) { ast.el._tippy.destroy(); ast.el._tippy = null; }
                    if (window.gsap) window.gsap.killTweensOf(ast.el);
                    ast.el.remove();
                }
            });
            window.ActiveAsteroids = [];
        }
    },
    destroyAsteroid: (ast) => {
        if (ast.el) {
            if (ast.el._tippy) { ast.el._tippy.destroy(); ast.el._tippy = null; }
            if (window.gsap) window.gsap.killTweensOf(ast.el);
            ast.el.remove();
        }
        window.ActiveAsteroids = window.ActiveAsteroids.filter(a => a.id !== ast.id);
    },
    init: (donnect, isBookOpenRef) => {
        window.ActiveAsteroids = window.ActiveAsteroids || [];
        const spawnGlobalAsteroid = () => {
            if (document.hidden) {
                setTimeout(spawnGlobalAsteroid, 3000);
                return;
            }

            const rState = window.__ROCKET_STATE__;
            const isPassenger = rState && rState.driver && rState.driver !== donnect.state.user.id;
            if (isPassenger) {
                setTimeout(spawnGlobalAsteroid, 3000);
                return;
            }

            const container = document.getElementById('global-space-fx');
            if (!container) {
                window.SpaceEngine.clearAll();
                setTimeout(spawnGlobalAsteroid, 3000);
                return;
            }

            const allWrappers = container.querySelectorAll('.asteroid-wrapper');
            if (allWrappers.length > 12) {
                setTimeout(spawnGlobalAsteroid, 3000);
                return;
            }

            if (window.gsap && (donnect.state.portalsOpen || !isBookOpenRef.value)) {
                const activeAdCount = window.ActiveAsteroids.length;
                const isArtifact = Math.random() > 0.6;

                if (!isArtifact && activeAdCount >= 6) {
                    setTimeout(spawnGlobalAsteroid, 2000);
                    return;
                }

                const wrapper = document.createElement('div');
                wrapper.className = 'asteroid-wrapper die-cut';
                wrapper.style.position = 'absolute';

                const rotator = document.createElement('div');
                rotator.style.position = 'relative';
                rotator.style.display = 'flex';
                rotator.style.alignItems = 'center';
                rotator.style.justifyContent = 'center';
                wrapper.appendChild(rotator);

                const w = window.innerWidth;
                const h = window.innerHeight;
                const camX = donnect.state.globalCamera.x;
                const camY = donnect.state.globalCamera.y;

                const worldCenterX = -camX + w / 2;
                const worldCenterY = -camY + h / 2;

                const spawnRadius = Math.max(w, h) * 1.2;
                const angleRad = Math.random() * Math.PI * 2;

                const startX = worldCenterX + Math.cos(angleRad) * spawnRadius;
                const startY = worldCenterY + Math.sin(angleRad) * spawnRadius;

                const targetX = worldCenterX + (Math.random() - 0.5) * (w * 0.7);
                const targetY = worldCenterY + (Math.random() - 0.5) * (h * 0.7);

                const travelAngleRad = Math.atan2(targetY - startY, targetX - startX);
                const travelAngleDeg = travelAngleRad * 180 / Math.PI;

                const endX = startX + Math.cos(travelAngleRad) * (spawnRadius * 2.5);
                const endY = startY + Math.sin(travelAngleRad) * (spawnRadius * 2.5);
                const totalDist = Math.hypot(endX - startX, endY - startY);

                let size, duration;
                let astData = null;

                if (isArtifact) {
                    const artifacts = ['🪐', '🌍', '🌌', '🌟', '🌙', '✨', '☄️'];
                    rotator.innerHTML = artifacts[Math.floor(Math.random() * artifacts.length)];
                    size = 10 + Math.random() * 20;
                    rotator.style.fontSize = size + 'px';
                    wrapper.style.filter = `blur(${6 + Math.random() * 6}px) opacity(${0.02 + Math.random() * 0.08})`;
                    wrapper.style.zIndex = '-10';
                    duration = totalDist / (30 + Math.random() * 30);
                } else {
                    duration = totalDist / (150 + Math.random() * 100);
                    const speedPxPerSec = totalDist / duration;
                    const trailLength = Math.max(15, speedPxPerSec * 0.3);

                    const el = document.createElement('div');
                    const ads = [
                        { content: '☄️', text: 'Space dust! Catch it!', color: '#f1c40f' },
                        { content: '🌕', text: 'Moon rocks for sale! 50% off.', color: '#ecf0f1' },
                        { content: '🛰️', text: 'Donut delivery satellite passing by...', color: '#3498db' },
                        { content: '🛸', text: 'Alien abduction insurance. 5 🍩/month.', color: '#2ecc71' },
                        { content: '🛒', text: 'Relationship Shop is OPEN! Get ur partner a gift! 🎁', color: '#e74c3c' },
                        { content: 'https://cdn-icons-png.flaticon.com/512/3014/3014491.png', text: 'Relationshop: Limited magic rings! 💍', color: '#9b59b6' }
                    ];
                    const ad = ads[Math.floor(Math.random() * ads.length)];

                    size = 20 + Math.random() * 30;
                    el.innerHTML = ad.content.startsWith('http') ? `<img src="${ad.content}" style="width:${size}px;height:${size}px;object-fit:contain; transform: rotate(90deg);">` : `<span style="display:inline-block; transform: rotate(90deg);">${ad.content}</span>`;
                    el.style.cursor = 'pointer';
                    el.style.pointerEvents = 'auto';
                    if (!ad.content.startsWith('http')) el.style.fontSize = size + 'px';

                    const trail = document.createElement('div');
                    trail.className = 'asteroid-trail';

                    const gradientTypes = [
                        `linear-gradient(to right, transparent, ${ad.color || '#ff4757'})`,
                        `linear-gradient(to right, transparent, ${ad.color || '#ff4757'}, transparent)`,
                        `radial-gradient(ellipse at right, ${ad.color || '#ff4757'}, transparent 70%)`
                    ];
                    trail.style.background = gradientTypes[Math.floor(Math.random() * gradientTypes.length)];
                    trail.style.height = Math.max(2, size * (0.1 + Math.random() * 0.2)) + 'px';
                    trail.style.width = trailLength + 'px';
                    trail.style.position = 'absolute';
                    trail.style.right = '50%';
                    trail.style.top = '50%';
                    trail.style.transform = 'translateY(-50%)';

                    rotator.appendChild(trail);
                    rotator.appendChild(el);

                    if (window.tippy) {
                        wrapper._tippy = window.tippy(wrapper, {
                            content: ad.text, theme: 'asteroid-ad', placement: 'top', hideOnClick: false, trigger: 'manual', arrow: true
                        });
                    }

                    wrapper.addEventListener('mouseenter', () => {
                        window.gsap.getTweensOf(wrapper).forEach(t => t.pause());
                        if (wrapper._tippy) wrapper._tippy.show();
                    });
                    wrapper.addEventListener('mouseleave', () => {
                        window.gsap.getTweensOf(wrapper).forEach(t => t.play());
                        if (wrapper._tippy) {
                            if (window.activeAsteroidTippy !== wrapper) {
                                wrapper._tippy.hide();
                            }
                        }
                    });

                    wrapper.style.zIndex = '20';

                    astData = { id: Math.random(), x: 0, y: 0, color: ad.color || '#ff4757', el: wrapper, size: size, dead: false };

                    wrapper.addEventListener('click', () => {
                        if (wrapper._tippy) wrapper._tippy.show();
                        wrapper._hasShownTippy = true;
                    });

                    window.ActiveAsteroids.push(astData);
                }

                container.appendChild(wrapper);
                window.gsap.set(rotator, { rotation: travelAngleDeg });

                window.gsap.fromTo(wrapper,
                    { x: startX, y: startY },
                    {
                        x: endX,
                        y: endY,
                        duration: duration,
                        ease: 'none',
                        onUpdate: () => {
                            if (astData) {
                                astData.x = window.gsap.getProperty(wrapper, "x");
                                astData.y = window.gsap.getProperty(wrapper, "y");
                            }
                            if (!isArtifact && wrapper._tippy) {
                                if (wrapper._tippy.popperInstance) wrapper._tippy.popperInstance.update();

                                const screenX = window.gsap.getProperty(wrapper, "x") + donnect.state.globalCamera.x;
                                const screenY = window.gsap.getProperty(wrapper, "y") + donnect.state.globalCamera.y;

                                const inMiddleArea = screenX > 100 && screenX < w - 100 && screenY > 100 && screenY < h - 100;

                                if (inMiddleArea && !wrapper._hasShownTippy) {
                                    if (!window.activeAsteroidTippy) {
                                        window.activeAsteroidTippy = wrapper;
                                        wrapper._tippy.show();
                                        wrapper._hasShownTippy = true;
                                        setTimeout(() => {
                                            if (wrapper._tippy) wrapper._tippy.hide();
                                            if (window.activeAsteroidTippy === wrapper) window.activeAsteroidTippy = null;
                                        }, 4000);
                                    }
                                }
                            }
                        },
                        onComplete: () => {
                            if (astData) {
                                window.ActiveAsteroids = window.ActiveAsteroids.filter(a => a.id !== astData.id);
                            }
                            if (window.activeAsteroidTippy === wrapper) window.activeAsteroidTippy = null;
                            if (wrapper._tippy) wrapper._tippy.destroy();
                            wrapper.remove();
                        }
                    }
                );
            }
            setTimeout(spawnGlobalAsteroid, 4000 + Math.random() * 4000);
        };
        spawnGlobalAsteroid();
    }
};

window.CosmicSpace = {
    props: ['donnect'],
    emits: ['close', 'switch-book'],
    template: `
<div class="fixed inset-0 z-[8000] bg-[#050510] overflow-hidden font-nunito portals-root">
          
          <!-- Background Interaction Layer -->
          <div class="absolute inset-0 z-0"
               @click="closeSpaceMenu" 
               @contextmenu.prevent="openSpaceMenu($event)"
               @touchstart="startSpaceMenuHold($event)"
               @touchend="cancelSpaceMenuHold"
               @touchmove="cancelSpaceMenuHold"></div>

          <!-- Space Context Menu -->
          <div class="space-context-menu" :class="{ active: spaceMenu.show }" :style="{ left: spaceMenu.x + 'px', top: spaceMenu.y + 'px' }" @click.stop>
              <div class="space-menu-item" @click="handleMenuAction('search')">🔭 Search Cosmos</div>
              <div class="space-menu-item" @click="handleMenuAction('refresh')">📡 Refresh Map</div>
              <div class="space-menu-item" @click="handleMenuAction('algo')">🎛️ Adjust Algorithm</div>
          </div>

          <!-- Star Layers (Pointer Events Disabled) -->
          <div class="absolute inset-0 opacity-40 star-layer pointer-events-none" :style="{ backgroundPosition: (camera.x * 0.05) + 'px ' + (camera.y * 0.05) + 'px', backgroundImage: 'radial-gradient(1px 1px at 10% 10%, #fff, transparent), radial-gradient(1px 1px at 30% 40%, #fff, transparent), radial-gradient(2px 2px at 60% 80%, #ddd, transparent), radial-gradient(1px 1px at 80% 20%, #fff, transparent), radial-gradient(1.5px 1.5px at 90% 90%, #eee, transparent)', backgroundSize: '100px 100px' }"></div>
          <div class="absolute inset-0 opacity-60 star-layer pointer-events-none" :style="{ backgroundPosition: (camera.x * 0.1) + 'px ' + (camera.y * 0.1) + 'px', backgroundImage: 'radial-gradient(2px 2px at 15% 15%, #fff, transparent), radial-gradient(1.5px 1.5px at 45% 45%, #fff, transparent), radial-gradient(2.5px 2.5px at 75% 15%, #ddd, transparent), radial-gradient(2px 2px at 25% 85%, #fff, transparent)', backgroundSize: '150px 150px' }"></div>
          <div class="absolute inset-0 opacity-80 star-layer pointer-events-none" :style="{ backgroundPosition: (camera.x * 0.2) + 'px ' + (camera.y * 0.2) + 'px', backgroundImage: 'radial-gradient(3px 3px at 5% 5%, #fff, transparent), radial-gradient(2px 2px at 55% 55%, #fff, transparent), radial-gradient(3px 3px at 95% 35%, #ddd, transparent), radial-gradient(2.5px 2.5px at 35% 95%, #fff, transparent)', backgroundSize: '250px 250px' }"></div>
          <div v-if="speed > 20" class="speed-lines" :style="{ opacity: Math.min(1, (speed - 20) / 15) }"></div>
          
          <div class="absolute top-8 left-8 text-white z-50 pointer-events-none">
              <h2 class="text-4xl font-bold font-handwritten tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Cosmic Map</h2>
              <p class="text-sm opacity-70">Use joystick to fly your rocket!</p>
              <p class="text-sm font-bold text-yellow-300">Click empty space to search.</p>
          </div>
         
          <div class="absolute bottom-8 left-8 flex gap-4 z-50">
              <button v-if="isPassenger" @click="takeWheel()" class="bg-purple-600/80 hover:bg-purple-500 text-white px-4 py-2 rounded-full border border-white/30 backdrop-blur font-bold shadow-lg transition-all active:scale-95 pointer-events-auto">🕹️ Take Wheel</button>
              <button v-if="rocketDriver === donnect.state.user.id && rocketPassengers.length > 1" @click="yieldWheel()" class="bg-blue-600/80 hover:bg-blue-500 text-white px-4 py-2 rounded-full border border-white/30 backdrop-blur font-bold shadow-lg transition-all active:scale-95 pointer-events-auto">🛑 Yield Wheel</button>
              <button v-if="isInSharedRocket || isEVA" @click="toggleEVA()" class="bg-teal-600/80 hover:bg-teal-500 text-white px-4 py-2 rounded-full border border-white/30 backdrop-blur font-bold shadow-lg transition-all active:scale-95 pointer-events-auto">
                  {{ isEVA ? '🚪 Enter Ship' : '🧑‍🚀 Spacewalk' }}
              </button>
          </div>

          <div class="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 z-50 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 pointer-events-auto shadow-lg">
              <span class="text-xs text-white/70 font-bold mr-2">CREW:</span>
              <div v-for="pid in rocketPassengers" :key="pid" class="relative group cursor-pointer">
                  <div class="w-8 h-8 rounded-full bg-white/20 border border-white/50 flex items-center justify-center text-sm shadow-lg transition-transform group-hover:scale-110">
                      {{ getAvatar(pid) }}
                  </div>
                  <div v-if="pid === rocketDriver" class="absolute -top-2 -right-2 text-[10px] filter drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">👑</div>
                  <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[9px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-white/10">
                      {{ getName(pid) }}
                  </div>
              </div>
          </div>

          <!-- Radar Minimap (Funky Dark Theme & Die-Cut) -->
          <div :class="isRadarExpanded ? 'fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-black/80 backdrop-blur-md' : 'absolute top-8 right-8 flex flex-col items-center gap-2 z-50 pointer-events-auto die-cut'">
              
              <!-- Nav Computer Panel (Expanded Only) -->
              <div v-if="isRadarExpanded" class="absolute top-6 left-1/2 -translate-x-1/2 bg-[#0d1015]/95 border border-[#4ade80]/50 p-4 rounded-xl z-50 flex flex-col gap-3 shadow-[0_0_20px_rgba(74,222,128,0.2)]" @click.stop>
                  <div class="text-[#4ade80] font-mono text-sm font-bold text-center border-b border-[#4ade80]/30 pb-2 drop-shadow-[0_0_5px_#4ade80]">NAV COMPUTER</div>
                  <div class="flex gap-2 justify-center">
                      <button @click="navInputType = 'sector'" :class="navInputType === 'sector' ? 'bg-[#4ade80] text-black' : 'bg-transparent text-[#4ade80] border border-[#4ade80]/50'" class="flex-1 px-2 py-1 rounded text-[10px] font-bold font-mono transition-colors">SECTOR</button>
                      <button @click="navInputType = 'coord'" :class="navInputType === 'coord' ? 'bg-[#4ade80] text-black' : 'bg-transparent text-[#4ade80] border border-[#4ade80]/50'" class="flex-1 px-2 py-1 rounded text-[10px] font-bold font-mono transition-colors">COORD</button>
                  </div>
                  <div class="flex gap-2">
                      <div class="flex flex-col flex-1">
                          <label class="text-[#4ade80]/70 text-[10px] font-mono">X</label>
                          <input type="number" v-model.number="navInputX" class="w-full bg-black border border-[#4ade80]/50 rounded px-2 py-1 text-[#4ade80] font-mono text-sm outline-none focus:border-[#4ade80] focus:shadow-[0_0_5px_#4ade80]">
                      </div>
                      <div class="flex flex-col flex-1">
                          <label class="text-[#4ade80]/70 text-[10px] font-mono">Y</label>
                          <input type="number" v-model.number="navInputY" class="w-full bg-black border border-[#4ade80]/50 rounded px-2 py-1 text-[#4ade80] font-mono text-sm outline-none focus:border-[#4ade80] focus:shadow-[0_0_5px_#4ade80]">
                      </div>
                  </div>
                  <button @click="startNavAutopilot" class="w-full bg-[#4ade80] hover:bg-[#4ade80]/80 text-black font-black font-mono py-2 rounded mt-1 transition-colors text-xs shadow-[0_0_10px_#4ade80]">ENGAGE WARP</button>
              </div>

             <!-- Close Button -->
              <button v-if="isRadarExpanded" @click.stop="isRadarExpanded = false" class="absolute top-8 right-8 text-white text-3xl font-bold bg-white/10 w-12 h-12 rounded-full hover:bg-white/20 hover:scale-110 transition-all shadow-[0_0_15px_rgba(255,255,255,0.2)]">✕</button>
              <div v-if="!isRadarExpanded" class="radar-fav-btn" @click.stop="showFavs" title="Saved Posts">❤️</div>
              
              <!-- Circular Radar Base (Die-cut Border) -->
              <div class="relative rounded-full bg-[#181a1f] shadow-[0_6px_20px_rgba(0,0,0,0.8),_inset_0_4px_15px_rgba(0,0,0,0.6)] border-4 border-white transition-all duration-300"
                   :class="isRadarExpanded ? 'w-[80vw] h-[80vw] max-w-[500px] max-h-[500px]' : 'w-36 h-36 md:w-48 md:h-48'"
                   @click="!isRadarExpanded && (isRadarExpanded = true)">
                  
                  <!-- Click area for cancel auto-pilot -->
                  <div class="absolute inset-0 z-0 cursor-pointer rounded-full" @click.stop="isRadarExpanded ? cancelAutoPilot() : (isRadarExpanded = true)" title="Click to interact"></div>

                  <!-- Inner Clipping for Sweep & Grid -->
                  <div class="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
                      <!-- Big Sector Background Text -->
                      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[3rem] md:text-[5rem] font-mono font-black z-0 whitespace-nowrap transition-colors duration-500" :style="{ color: currentSectorColor, opacity: isRadarExpanded ? 0.3 : 0.5 }">
                          [{{sectorX}},{{sectorY}}]
                      </div>

                      <!-- Crosshairs & Rings -->
                      <div class="absolute top-1/2 left-0 w-full h-[1px] bg-white/5 -translate-y-1/2"></div>
                      <div class="absolute left-1/2 top-0 h-full w-[1px] bg-white/5 -translate-x-1/2"></div>
                      
                      <div class="absolute top-1/2 left-1/2 w-3/4 h-3/4 border border-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[inset_0_0_15px_rgba(0,0,0,0.5)]"></div>
                      <div class="absolute top-1/2 left-1/2 w-1/2 h-1/2 border border-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                      <div class="absolute top-1/2 left-1/2 w-1/4 h-1/4 border border-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                      
                      <!-- Sweeping Green Beam -->
                      <div class="absolute top-1/2 left-1/2 w-[150%] h-[150%] rounded-full z-10 origin-center mix-blend-screen" style="background: conic-gradient(from 0deg, transparent 60%, rgba(46,204,113,0.1) 80%, rgba(46,204,113,0.4) 99%, rgba(74,222,128,1) 100%); animation: radarSweep 2.5s linear infinite, radarColorCycle 10s step-end infinite;"></div>
                  </div>
                  
                  <!-- Center (You) with Coordinates -->
                  <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none transition-transform" :class="isRadarExpanded ? 'scale-150' : ''">
                      <div class="text-[16px] md:text-[20px] filter drop-shadow-[0_0_8px_#4ade80]">🚀</div>
                      <div v-if="isRadarExpanded" class="text-[8px] md:text-[10px] text-[#4ade80] font-mono font-bold bg-[#0d1015]/90 px-1.5 rounded-sm border border-[#4ade80]/50 mt-1 whitespace-nowrap shadow-[0_0_5px_rgba(74,222,128,0.5)]">
                          {{Math.round(worldX)}}:{{Math.round(worldY)}}
                      </div>
                  </div>
                  
                  <!-- Tracked Planets (Inner) -->
                  <div v-for="p in radarPlanets" :key="'rad-'+p.id" class="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer hover:scale-125 transition-transform" :style="{ left: p.rx + '%', top: p.ry + '%' }" @click.stop="autoMoveTo(p.planet)">
                       <div class="text-[12px] md:text-[14px]" :style="{ filter: 'drop-shadow(0 0 4px ' + p.dotColor + ')' }">{{p.avatar}}</div>
                       <div class="absolute top-1/2 left-1/2 w-5 h-5 border rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none animate-ping" :style="{ borderColor: p.dotColor, animationDuration: '2s' }"></div>
                  </div>
                  
                  <!-- Tracked Sectors Removed for Radar Clarity -->

                  <!-- Tracked Asteroids/Ads (Tiny Dots) -->
                  <div v-for="a in radarAsteroids" :key="'ast-'+a.id" class="absolute w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 z-10 pointer-events-none" :style="{ left: a.rx + '%', top: a.ry + '%', backgroundColor: a.color, boxShadow: '0 0 8px ' + a.color, border: '1px solid rgba(255,255,255,0.5)' }"></div>

                  <!-- Tracked Discovery Sites (Diamonds) -->
                  <div v-for="s in radarSites" :key="'site-'+s.instance_id" class="absolute w-2 h-2 -translate-x-1/2 -translate-y-1/2 z-[15] pointer-events-none" :style="{ left: s.rx + '%', top: s.ry + '%', backgroundColor: s.color, transform: 'translate(-50%, -50%) rotate(45deg)', boxShadow: '0 0 6px ' + s.color, border: '1px solid rgba(255,255,255,0.8)' }"></div>

                  <!-- Tracked Discovery Edge (Outer Circle) -->
                  <div v-for="e in radarSiteEdges" :key="'site-edge-'+e.instance_id" class="absolute -translate-x-1/2 -translate-y-1/2 z-[35] pointer-events-none" :style="{ left: e.ex + '%', top: e.ey + '%', color: e.color }">
                      <div class="absolute text-[14px] font-black -z-10" :style="{ transform: 'rotate(' + e.deg + 'deg) translateX(25px)', textShadow: '0 0 4px #000' }">➤</div>
                  </div>

                  <!-- Tracked Players -->
                  <div v-for="rp in radarPlayers" :key="'rp-'+rp.id" class="absolute w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2 z-[25] pointer-events-none" :style="{ left: rp.rx + '%', top: rp.ry + '%', background: rp.bg, boxShadow: rp.isPartner ? '0 0 10px #4ade80' : '0 0 10px #e67e22' }"></div>

                  <!-- Far Targets (Outer Edge Rim - Popping Out) -->
                  <div v-for="e in radarEdge" :key="'edge-'+e.id" class="absolute -translate-x-1/2 -translate-y-1/2 z-30 cursor-pointer hover:scale-125 transition-transform group" :style="{ left: e.ex + '%', top: e.ey + '%' }" @click.stop="autoMoveTo(e.planet)">
                      <div class="relative flex flex-col items-center justify-center">
                          <!-- Pointing Arrow rotated towards edge -->
                          <div class="absolute text-[12px] font-black -z-10 opacity-80" :style="{ color: e.dotColor, transform: 'rotate(' + e.deg + 'deg) translateX(' + (isRadarExpanded ? '35px' : '25px') + ')' }">➔</div>
                          <span class="text-[14px] bg-[#181a1f] rounded-full p-1 border border-white/10" :style="{ filter: 'drop-shadow(0 0 4px ' + e.dotColor + ')' }">{{e.avatar}}</span>
                          <span class="absolute top-[120%] text-[11px] target-labels whitespace-nowrap mt-1 black-die-cut px-1.5 py-0.5 rounded bg-black/50 border border-white/20">
                              {{e.distLabel}}
                          </span>
                      </div>
                  </div>
                  
                  <!-- Auto-Pilot Overlay -->
                  <div v-if="autoTarget" class="absolute inset-0 bg-[#4ade80]/10 rounded-full z-10 flex items-center justify-center pointer-events-none animate-pulse">
                      <span class="text-[10px] font-black text-[#181a1f] bg-[#4ade80] px-3 py-1 rounded-full shadow-[0_0_15px_#4ade80]">AUTO-PILOT</span>
                  </div>
              </div>
              <input v-if="isRadarExpanded" type="range" v-model.number="radarRadius" min="500" max="10000" step="500" class="radar-slider absolute bottom-10 z-50" @click.stop>
              <div v-if="isRadarExpanded" class="absolute bottom-4 text-[#4ade80] font-mono text-[10px] font-bold z-50 drop-shadow-[0_0_5px_#4ade80]">RANGE: {{Math.round(radarRadius/100)}} KM</div>
          </div>

           

          <div class="absolute inset-0 pointer-events-none">
               <div class="absolute inset-0 universe-bg" style="transform-origin: center center;" :style="{ transform: 'translate(' + camera.x + 'px, ' + camera.y + 'px)' }">
                  <div id="sector-grid" class="absolute inset-0 pointer-events-none z-0">
                       <div v-for="sec in visibleSectors" :key="sec.id" class="absolute border-4 border-dashed transition-colors duration-1000" :style="{ transform: 'translate3d(' + (sec.x * 4000) + 'px, ' + (sec.y * 4000) + 'px, 0)', width: '4000px', height: '4000px', borderColor: sec.color, backgroundColor: sec.bgColor }">
                           <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center leading-[0.8] text-[4rem] md:text-[8rem] cursor-pointer pointer-events-auto hover:scale-105 transition-transform" :style="{ fontFamily: '\\'VT323\\', monospace', backgroundImage: 'linear-gradient(to bottom, #fff, ' + sec.textColor + ')', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', WebkitTextStroke: '1px #fff', filter: 'drop-shadow(0 0 15px ' + sec.textColor + ')' }" @click.stop="showSectorInfo(sec, $event)">
                               <div>{{ sec.x }}</div>
                               <div>{{ sec.y }}</div>
                           </div>
                       </div>
                  </div>

                  <div id="asteroid-container" class="absolute inset-0 pointer-events-none z-10 overflow-visible"></div>

             <!-- Discovery Engine Cards (Controlled Chaos) -->
                  <div id="discovery-container" class="absolute inset-0 pointer-events-none z-15">
                      <div v-for="(card, i) in visibleDiscoveryCards" :key="'disc-'+card.instance_id"
                           class="discovery-card-wrapper"
                           :style="{
                              transform: 'translate3d(' + card.x + 'px, ' + card.y + 'px, 0) translate(-50%, -50%) perspective(800px) rotateX(' + card.rx + 'deg) rotateY(' + card.ry + 'deg) rotateZ(' + card.rot + 'deg)',
                              zIndex: 15 + i
                           }">
                          <div :id="card.instance_id"
                               class="discovery-card"
                               :style="{ '--cat-color': card.color }"
                               @click.stop="handleCardClick(card)"
                               @mouseenter="handleCardHover(card)">
                              
                              <div class="discovery-header">
                                  <div class="discovery-avatar">{{ card.title ? card.title.charAt(0).toUpperCase() : '🪐' }}</div>
                                  <div class="discovery-header-text">{{ card.category }}</div>
                                  <div class="ml-auto discovery-action-icon" :class="{ active: isFav(card.id) }" @click.stop="toggleFav(card)">
                                      {{ isFav(card.id) ? '❤️' : '🤍' }}
                                  </div>
                              </div>
                              <div class="discovery-image-container">
                                  <img :src="card.thumb" loading="lazy">
                              </div>
                              <div class="discovery-footer">
                                  <div class="discovery-title">{{ card.title }}</div>
                                  <div class="discovery-bio">{{ card.bio }}</div>
                              </div>
                          </div>
                      </div>
                  </div>

                  <!-- Bots and Projectiles -->
                  <div v-for="bot in activeBots" :key="'bot-'+bot.id" class="absolute w-12 h-12 z-20 pointer-events-none" :style="{ transform: 'translate3d(' + bot.x + 'px, ' + bot.y + 'px, 0) translate(-50%, -50%) rotate(' + bot.angle + 'deg)' }">
                      <div class="text-[3rem] drop-shadow-[0_0_15px_red] filter brightness-150">🚀</div>
                  </div>
                  <div v-for="proj in activeProjectiles" :key="'proj-'+proj.id" class="absolute w-4 h-4 bg-red-500 rounded-full z-20 pointer-events-none shadow-[0_0_15px_red,0_0_30px_yellow]" :style="{ transform: 'translate3d(' + proj.x + 'px, ' + proj.y + 'px, 0) translate(-50%, -50%)' }"></div>

                  <!-- SVG Tethers -->
                  <svg class="absolute inset-0 z-[10] pointer-events-none" style="overflow: visible;">
                      <line v-for="pid in currentEVAPlayers" :key="'tether-'+pid" :x1="sharedRocketDisplay.x" :y1="sharedRocketDisplay.y" :x2="getAvatarX(pid)" :y2="getAvatarY(pid)" stroke="rgba(255,255,255,0.4)" stroke-width="2" stroke-dasharray="6 6" />
                  </svg>

                  <!-- Shared Rocket Entity -->
                  <div class="absolute z-[60] transition-transform pointer-events-auto cursor-pointer"
                       :style="{ left: sharedRocketDisplay.x + 'px', top: sharedRocketDisplay.y + 'px', transform: 'translate(-50%, -50%)' }"
                       @click.stop="showRocketInfoDirect($event)">
                       
                       <div class="absolute inset-0" :style="{ transform: 'rotate(' + sharedRocketDisplay.rotation + 'deg)' }">
                           <div v-if="driverProfile?.rocket?.img" class="absolute inset-0 flex items-center justify-center filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.5)] transform rotate-90" style="width: 64px; height: 64px; margin: -32px;">
                               <img v-if="driverProfile.rocket.img.startsWith('http')" :src="driverProfile.rocket.img" class="w-full h-full object-contain pointer-events-none">
                               <span v-else class="text-5xl leading-none pointer-events-none">{{ driverProfile.rocket.img }}</span>
                           </div>
                           <div v-else ref="fallbackRocketRef" class="absolute inset-0 flex items-center justify-center" style="width: 64px; height: 64px; margin: -32px; pointer-events-none;">
                           </div>
                       </div>
                       
                       <div class="absolute top-[-30px] left-1/2 transform -translate-x-1/2 bg-black/70 border border-white/20 text-white text-[9px] font-bold px-1.5 py-0.5 rounded pointer-events-none whitespace-nowrap shadow-md">
                           {{ sharedRocketDisplay.name }}
                       </div>
                  </div>
              </div>
          </div>
      </div>
    `,
    setup(props, { emit }) {
        const { reactive, ref, onMounted, onUnmounted, nextTick, watch } = window.Vue;

        const camera = reactive({ x: 0, y: 0 });
        const speed = ref(0);
        const rocketHealth = ref(100);
        const autoTarget = ref(null);

        // Minimap tracking
        const worldX = ref(0);
        const worldY = ref(0);
        const sectorX = ref(0);
        const sectorY = ref(0);
        const radarPlanets = ref([]);
        const radarEdge = ref([]);
        const radarAsteroids = ref([]);
        const radarSectors = ref([]);
        const radarPlayers = ref([]);
        const radarSites = ref([]);
        const radarRadius = ref(1000);
        const visiblePlanets = ref([]);
        const visibleSectors = ref([]);
        const isRadarExpanded = ref(false);
        const activeOrbitPlanet = ref(null);

        const activeBots = ref([]);
        const clickableRockets = ref([]);
        let targetWorldX = null;
        let targetWorldY = null;
        let targetWorldVx = 0;
        let targetWorldVy = 0;
        let builtCover = false;

        const showRocketInfo = (r, event) => {
            if (event.target._tippy) {
                event.target._tippy.destroy();
            }

            const isMe = r.isMe || r.id === props.donnect.state.user.id;
            const title = isMe ? "My Rocket" : `${r.name}'s Rocket`;
            const actionBtn = isMe
                ? `<button id="btn-visit-${r.id}" style="margin-top:8px; width:100%; padding:6px; background:#3498db; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold;">Visit My Session</button>`
                : `<button id="btn-visit-${r.id}" style="margin-top:8px; width:100%; padding:6px; background:#e74c3c; color:white; border:none; border-radius:4px; cursor:pointer; font-weight:bold;">Request Boarding</button>`;

            const content = `
                <div style="text-align:center; padding: 4px; font-family: 'Nunito', sans-serif;">
                    <b style="color:#fff; font-size:1.1rem; text-shadow:0 1px 2px black;">${title}</b><br/>
                    ${actionBtn}
                </div>
            `;

            event.target._tippy = window.tippy(event.target, {
                content: content,
                allowHTML: true,
                theme: 'custom',
                trigger: 'manual',
                interactive: true,
                placement: 'top',
                arrow: true,
                onMount(instance) {
                    const btn = document.getElementById(`btn-visit-${r.id}`);
                    if (btn) {
                        btn.onclick = () => {
                            instance.hide();
                            if (isMe) {
                                emit('switch-book', { planetId: props.donnect.getBondedSession() || props.donnect.getPrivateSession(), isMe: true });
                            } else {
                                openPlanet(r.id);
                            }
                        };
                    }
                }
            });
            event.target._tippy.show();

            setTimeout(() => {
                if (event.target._tippy) event.target._tippy.hide();
            }, 5000);
        };

        // Discovery Engine Reactive States
        const radarSiteEdges = ref([]);
        const favSites = ref(JSON.parse(localStorage.getItem('twogether_space_favs') || '[]'));

        const toggleFav = (card) => {
            const idx = favSites.value.findIndex(f => f.id === card.id);
            if (idx > -1) favSites.value.splice(idx, 1);
            else favSites.value.push({ id: card.id, title: card.title, url: card.url, thumb: card.thumb });
            localStorage.setItem('twogether_space_favs', JSON.stringify(favSites.value));
        };
        const isFav = (id) => favSites.value.some(f => f.id === id);
        const showFavs = () => {
            favSites.value = JSON.parse(localStorage.getItem('twogether_space_favs') || '[]');
            if (favSites.value.length === 0) {
                window.showModal({ title: 'Favorites', body: 'You have no saved cosmic sites yet! Click the heart on a post to save it.', icon: '❤️' });
                return;
            }
            const listHtml = favSites.value.map(f => `
                <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px; background:rgba(0,0,0,0.05); padding:8px; border-radius:8px;">
                    <img src="${f.thumb}" style="width:40px; height:40px; border-radius:8px; object-fit:cover;">
                    <div style="flex:1; text-align:left;">
                        <div style="font-weight:bold; font-size:0.9rem; color:#2c3e50;">${f.title}</div>
                        <a href="${f.url}" target="_blank" style="font-size:0.7rem; color:#3498db; text-decoration:underline; pointer-events:auto;">Visit Link</a>
                    </div>
                    <button onclick="document.dispatchEvent(new CustomEvent('remove-fav', {detail:'${f.id}'}))" style="background:transparent; border:none; color:#e74c3c; cursor:pointer; font-size:1.2rem; pointer-events:auto;">✖</button>
                </div>
            `).join('');

            window.showModal({
                title: 'Saved Cosmic Sites',
                body: `<div style="max-height: 300px; overflow-y: auto;">${listHtml}</div>`,
                icon: '❤️'
            });
        };

        window.addEventListener('show-favs', showFavs);

        const visibleDiscoveryCards = ref([]);
        const dailySeed = ref(Math.floor(Date.now() / 86400000));
        const activeProjectiles = ref([]);
        const currentSectorColor = ref('rgba(255,255,255,0.3)');

        const consumedCards = ref(new Set());

        const spaceMenu = reactive({ show: false, x: 0, y: 0 });
        let menuHoldTimer = null;

        const showCollisionModal = (card) => {
            window.showModal({
                title: card.title,
                body: `<div style="text-align:center; padding: 5px;">
                           <div style="width: 100%; aspect-ratio: 16/9; margin-bottom: 15px; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 20px rgba(0,0,0,0.3); background: #000; border: 2px solid ${card.category ? (window.DiscoveryEngine.CATEGORY_COLORS[card.category] || '#333') : '#333'};">
                               <img src="${card.thumb}" style="width: 100%; height: 100%; object-fit: cover;">
                           </div>
                           <h3 style="font-family: 'Nunito', sans-serif; font-weight: 900; font-size: 1.2rem; color: #1a1a1a; margin-bottom: 5px;">${card.title}</h3>
                           <p style="font-size:0.95rem; color:#555; margin-bottom:15px; line-height: 1.4;">${card.bio}</p>
                       </div>`,
                icon: card.category ? `<span style="color:${window.DiscoveryEngine.CATEGORY_COLORS[card.category] || '#fff'}; text-shadow: 0 0 10px ${window.DiscoveryEngine.CATEGORY_COLORS[card.category] || '#fff'}">🪐</span>` : '🚀',
                preventClose: false,
                forceAction: false,
                keybinds: {
                    enter: () => { window.DiscoveryEngine.handleCardClick(card); window.closePopup(); },
                    escape: () => { window.closePopup(); }
                },
                actions: [
                    { label: 'Cancel', class: 'secondary', handler: () => { window.closePopup(); } },
                    { label: 'Engage Warp 🚀', class: 'primary', handler: () => { window.DiscoveryEngine.handleCardClick(card); window.closePopup(); } }
                ]
            });
        };

        const rocketState = window.Vue.computed(() => {
            const yState = props.donnect.state.diaryData && props.donnect.state.diaryData['GLOBAL_SHARED_ROCKET'];
            if (yState) {
                window.__ROCKET_STATE__ = yState;
                return yState;
            }
            return window.__ROCKET_STATE__ || null;
        });

        const isPassenger = window.Vue.computed(() => {
            const rState = rocketState.value;
            return rState && rState.passengers && rState.passengers.includes(props.donnect.state.user.id) && rState.driver !== props.donnect.state.user.id;
        });

        const rocketPassengers = window.Vue.computed(() => rocketState.value?.passengers || []);
        const rocketDriver = window.Vue.computed(() => rocketState.value?.driver || null);
        const getAvatar = (id) => {
            if (id === props.donnect.state.user.id) return props.donnect.state.user.avatar;
            const u = props.donnect.state.users.find(u => u.id === id);
            return u ? u.avatar : '👤';
        };
        const getName = (id) => {
            if (id === props.donnect.state.user.id) return props.donnect.state.user.name;
            const u = props.donnect.state.users.find(u => u.id === id);
            return u ? u.name : 'Unknown';
        };

        const isInSharedRocket = window.Vue.computed(() => {
            const rState = rocketState.value;
            return rState && rState.passengers && rState.passengers.includes(props.donnect.state.user.id);
        });

        const isEVA = ref(false);
        const sharedRocketDisplay = reactive({ x: 2000, y: 2000, rotation: 0, speed: 0, name: 'Ship', trailGradient: 'linear-gradient(to right, transparent, #e74c3c, #f39c12)' });
        const fallbackRocketRef = ref(null);

        const driverProfile = window.Vue.computed(() => {
            const yState = props.donnect.state.diaryData && props.donnect.state.diaryData['GLOBAL_SHARED_ROCKET'];
            const rState = yState || window.__ROCKET_STATE__ || null;
            if (!rState || !rState.driver) return null;
            if (rState.driver === props.donnect.state.user.id) return props.donnect.state.user.profile;
            const u = props.donnect.state.users.find(x => x.id === rState.driver);
            return u ? u.profile : null;
        });

        const currentEVAPlayers = window.Vue.computed(() => {
            const yState = props.donnect.state.diaryData && props.donnect.state.diaryData['GLOBAL_SHARED_ROCKET'];
            const rState = yState || window.__ROCKET_STATE__ || null;
            return rState?.eva || [];
        });

        window.Vue.watch(driverProfile, () => {
            builtCover = false;
        });

        const toggleEVA = () => {
            isEVA.value = !isEVA.value;
            const rState = rocketState.value || { passengers: [], eva: [], worldX: 2000, worldY: 2000 };
            let evaList = [...(rState.eva || [])];

            if (isEVA.value) {
                if (!evaList.includes(props.donnect.state.user.id)) evaList.push(props.donnect.state.user.id);
                window.DoMate.setPassengerMode(false);
                window.DoMate.setEVA(props.donnect.state.user.id, true);
                window.DoMate.applyForce((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15);
                if (window.DoDo) window.DoDo.say(`${props.donnect.state.user.name} initiated a spacewalk! 🧑‍🚀`, 'system');
            } else {
                evaList = evaList.filter(id => id !== props.donnect.state.user.id);
                window.DoMate.setPassengerMode(rocketDriver.value !== props.donnect.state.user.id);
                window.DoMate.setEVA(props.donnect.state.user.id, false);
                if (window.DoDo) window.DoDo.say(`${props.donnect.state.user.name} returned to the ship. 🚪`, 'system');
            }

            const newState = { ...rState, eva: evaList };
            if (props.donnect.setRocketState) props.donnect.setRocketState(newState);
            props.donnect.broadcast({ type: "ROCKET_STATE_UPDATE", state: newState });
        };

        const getAvatarX = (id) => {
            if (id === props.donnect.state.user.id) return worldX.value;
            if (window.DoMate && window.DoMate.getAvatars) {
                const av = window.DoMate.getAvatars().find(a => a.id === id);
                if (av) return av.x + 32;
            }
            return sharedRocketDisplay.x;
        };

        const getAvatarY = (id) => {
            if (id === props.donnect.state.user.id) return worldY.value;
            if (window.DoMate && window.DoMate.getAvatars) {
                const av = window.DoMate.getAvatars().find(a => a.id === id);
                if (av) return av.y + 32;
            }
            return sharedRocketDisplay.y;
        };

        const showRocketInfoDirect = (event) => {
            const rState = rocketState.value || {};
            const r = {
                id: rState.driver || props.donnect.state.user.id,
                isMe: rState.driver === props.donnect.state.user.id || (!rState.driver && isInSharedRocket.value),
                name: rState.driver ? (props.donnect.state.users.find(u => u.id === rState.driver)?.name || 'Unknown') : 'Our'
            };
            showRocketInfo(r, event);
        };

        const yieldWheel = () => {
            const rState = props.donnect.state.diaryData && props.donnect.state.diaryData['GLOBAL_SHARED_ROCKET'];
            if (rState && rState.driver === props.donnect.state.user.id) {
                const nextDriver = rState.passengers.find(id => id !== props.donnect.state.user.id) || null;
                const newState = { ...rState, driver: nextDriver, lastSwap: Date.now() };

                if (props.donnect.setRocketState) props.donnect.setRocketState(newState);
                props.donnect.broadcast({ type: "ROCKET_STATE_UPDATE", state: newState });

                if (window.DoDo) window.DoDo.say(`${props.donnect.state.user.name} yielded the wheel! 🚀`, 'system');
                props.donnect.broadcast({ type: "DODO_CMD", action: "say", message: `${props.donnect.state.user.name} yielded the wheel! 🚀` });
            }
        };

        const takeWheel = () => {
            if (props.donnect.takeWheel) props.donnect.takeWheel();
        };

        const showSectorInfo = (sec, event) => {
            if (event.target._tippy) {
                event.target._tippy.destroy();
            }

            let playersInSec = [];
            if (window.DoMate && window.DoMate.getAvatars) {
                window.DoMate.getAvatars().forEach(av => {
                    const ax = Math.floor((av.x + 32) / 4000);
                    const ay = Math.floor((av.y + 32) / 4000);
                    if (ax === sec.x && ay === sec.y) playersInSec.push(av.name);
                });
            }

            const content = `
                <div style="text-align:center; padding: 4px;">
                    <b style="color:${sec.color}; font-size:1.1rem; text-shadow:0 1px 2px black;">${sec.name}</b><br/>
                    <div style="margin-top:4px; font-size:0.9rem; color: white;">
                        <b>Players:</b> ${playersInSec.length > 0 ? playersInSec.join(', ') : 'None'}<br/>
                        <b>Type:</b> ${sec.type.toUpperCase()}
                    </div>
                </div>
            `;

            event.target._tippy = window.tippy(event.target, {
                content: content,
                allowHTML: true,
                theme: 'custom',
                trigger: 'manual',
                interactive: true,
                placement: 'top',
                arrow: true
            });
            event.target._tippy.show();

            setTimeout(() => {
                if (event.target._tippy) event.target._tippy.hide();
            }, 4000);
        };

        const navInputType = ref('sector');
        const navInputX = ref(0);
        const navInputY = ref(0);

        let lastJoinedSector = null;

        const startNavAutopilot = () => {
            let targetWorldX, targetWorldY;
            if (navInputType.value === 'sector') {
                targetWorldX = navInputX.value * 1000 + 500;
                targetWorldY = navInputY.value * 1000 + 500;
            } else {
                targetWorldX = navInputX.value;
                targetWorldY = navInputY.value;
            }
            autoTarget.value = { x: targetWorldX / 50, y: targetWorldY / 50 };
            isRadarExpanded.value = false;

            if (window.DoMate) {
                const pos = window.DoMate.getLocalPos();
                window.DoMate.applyForce(-pos.vx * 0.8, -pos.vy * 0.8);
            }
        };

        let orbitData = null;
        let orbitCooldown = 0;

        const onSpaceSync = (e) => {
            if (isPassenger.value || isEVA.value) {
                window.lastSpaceSyncReceived = Date.now();

                if (e.detail.rocketX !== undefined) {
                    targetWorldX = e.detail.rocketX;
                    targetWorldY = e.detail.rocketY;
                    targetWorldVx = e.detail.rocketVx || 0;
                    targetWorldVy = e.detail.rocketVy || 0;
                } else {
                    targetWorldX = e.detail.worldX;
                    targetWorldY = e.detail.worldY;
                    targetWorldVx = e.detail.vx || 0;
                    targetWorldVy = e.detail.vy || 0;
                }

                if (!isEVA.value && Math.hypot(worldX.value - targetWorldX, worldY.value - targetWorldY) > 800) {
                    worldX.value = targetWorldX;
                    worldY.value = targetWorldY;
                }

                activeBots.value = e.detail.bots || [];
                activeProjectiles.value = e.detail.projectiles || [];

                if (e.detail.discoveryCards) {
                    visibleDiscoveryCards.value = e.detail.discoveryCards;
                    radarSites.value = e.detail.radarSites || [];
                    radarSiteEdges.value = e.detail.radarSiteEdges || [];
                }

                let incomingAsteroids = e.detail.isHeavy ? e.detail.asteroids : e.detail.asteroidsLight;
                if (incomingAsteroids) {
                    if (!window.ActiveAsteroids) window.ActiveAsteroids = [];
                    const incomingAstIds = incomingAsteroids.map(a => a.id);

                    window.ActiveAsteroids.forEach(ast => {
                        if (!incomingAstIds.includes(ast.id) || incomingAsteroids.find(a => a.id === ast.id).dead) {
                            ast.dead = true;
                            if (ast.el) {
                                if (ast.el._tippy) { ast.el._tippy.destroy(); ast.el._tippy = null; }
                                if (window.gsap) window.gsap.killTweensOf(ast.el);
                                ast.el.remove();
                            }
                        }
                    });
                    window.ActiveAsteroids = window.ActiveAsteroids.filter(a => !a.dead);

                    const container = document.getElementById('global-space-fx');
                    if (container) {
                        incomingAsteroids.forEach(incAst => {
                            if (incAst.dead) return;
                            let existing = window.ActiveAsteroids.find(a => a.id === incAst.id);
                            if (!existing && e.detail.isHeavy) {
                                const wrapper = document.createElement('div');
                                wrapper.className = 'asteroid-wrapper die-cut';
                                wrapper.style.position = 'absolute';
                                wrapper.style.zIndex = '20';
                                wrapper.innerHTML = incAst.html;
                                container.appendChild(wrapper);

                                existing = { id: incAst.id, el: wrapper, size: incAst.size, color: incAst.color, x: incAst.x, y: incAst.y, dead: false };
                                window.ActiveAsteroids.push(existing);
                            }
                            if (existing) {
                                existing.x = incAst.x;
                                existing.y = incAst.y;
                                if (window.gsap) window.gsap.set(existing.el, { x: incAst.x, y: incAst.y });
                            }
                        });
                    }
                }
            }
        };

        const createExplosion = (x, y) => {
            const container = document.getElementById('global-space-fx');
            if (!container) return;
            const exp = document.createElement('div');
            exp.className = 'space-explosion';
            exp.style.left = (x + camera.x) + 'px';
            exp.style.top = (y + camera.y) + 'px';
            container.appendChild(exp);
            setTimeout(() => exp.remove(), 500);
        };

        const space = reactive({
            planets: [],
            asteroids: [],
            activeGalaxy: null
        });

        let animationFrameId;
        let asteroidTimer;
        let slowLoopInterval;

        const cancelAutoPilot = () => {
            autoTarget.value = null;
            if (window.DoMate) {
                const pos = window.DoMate.getLocalPos();
                window.DoMate.applyForce(-pos.vx * 0.8, -pos.vy * 0.8);
            }
        };

        const autoMoveTo = (ind) => {
            autoTarget.value = space.planets.find(p => p.id === ind.id);
        };

        const getRoleColor = (role) => {
            const r = (role || 'beginner').toLowerCase();
            if (r === 'admin') return '#f5576c';
            if (r === 'premium') return '#f1c40f';
            if (r === 'love bird') return '#ff9a9e';
            return '#3498db';
        };

        const generateSprinkles = () => {
            const arr = [];
            const colors = ['#ebebeb', '#1976d2', '#689f38', '#fbc02d', '#e74c3c'];
            for (let i = 0; i < 15; i++) {
                const angle = Math.random() * Math.PI * 2;
                const r = 28 + Math.random() * 18;
                arr.push({
                    top: (50 + Math.sin(angle) * r) + '%',
                    left: (50 + Math.cos(angle) * r) + '%',
                    rot: Math.random() * 360,
                    color: colors[Math.floor(Math.random() * colors.length)]
                });
            }
            return arr;
        };

        const getSafePos = (existing) => {
            let px = 0, py = 0, valid = false, attempts = 0;
            while (!valid && attempts < 100) {
                const secX = Math.floor((Math.random() - 0.5) * 20); // -10 to 10
                const secY = Math.floor((Math.random() - 0.5) * 20);
                px = (secX * 4000) + 2000;
                py = (secY * 4000) + 2000;

                if (secX === 0 && secY === 0) continue; // Reserve 0,0 for system

                valid = true;
                for (let g of existing) {
                    if (g.x && g.y) {
                        const gpx = g.x * 50;
                        const gpy = g.y * 50;
                        if (Math.abs(gpx - px) < 2000 && Math.abs(gpy - py) < 2000) {
                            valid = false; break;
                        }
                    }
                }
                attempts++;
            }
            return { x: px / 50, y: py / 50 };
        };

        const centerCamera = () => {
            const myPlanet = space.planets.find(p => p.isMe);
            if (myPlanet && window.DoMate) {
                window.DoMate.setPos(myPlanet.x * 50 - 32, myPlanet.y * 50 - 32);
            }
        };

        const slowLoop = async () => {
            if (!window.DoMate) return;

            const rState = rocketState.value;
            if (rState && rState.passengers && rState.passengers.includes(props.donnect.state.user.id)) {
                const driverId = rState.driver;
                const driverUser = props.donnect.state.users.find(u => u.id === driverId);
                if (!driverId || !driverUser || driverUser.status === 'offline') {
                    const activePassengers = rState.passengers.filter(pid => props.donnect.state.users.some(u => u.id === pid && u.status !== 'offline'));
                    if (activePassengers.length > 0 && activePassengers[0] === props.donnect.state.user.id) {
                        const newState = { ...rState, driver: props.donnect.state.user.id, lastSwap: Date.now() };
                        if (props.donnect.setRocketState) props.donnect.setRocketState(newState);
                        props.donnect.broadcast({ type: "ROCKET_STATE_UPDATE", state: newState });
                        if (window.DoDo) window.DoDo.say(`${props.donnect.state.user.name} took the wheel due to driver absence! 🚀`, 'system');
                        props.donnect.broadcast({ type: "DODO_CMD", action: "say", message: `${props.donnect.state.user.name} took the wheel due to driver absence! 🚀` });
                    }
                }
            }

            const SECTOR_SIZE = 4000;
            const newSectors = [];

            for (let x = sectorX.value - 1; x <= sectorX.value + 1; x++) {
                for (let y = sectorY.value - 1; y <= sectorY.value + 1; y++) {
                    let type = 'gray';
                    let color = 'rgba(255,255,255,0.05)';
                    let bgColor = 'transparent';
                    let name = `SEC-[${x},${y}]`;

                    if (Math.abs(x * 17 + y * 31) % 7 === 0 && (x !== 0 || y !== 0)) { type = 'red'; color = 'rgba(231, 76, 60, 0.3)'; bgColor = 'rgba(231, 76, 60, 0.02)'; name += ' [HOSTILE]'; }
                    else if (x === 0 && y === 0) { type = 'purple'; color = 'rgba(155, 89, 182, 0.3)'; bgColor = 'rgba(155, 89, 182, 0.02)'; name += ' [SYSTEM]'; }
                    else { color = 'rgba(255,255,255,0.1)'; bgColor = 'transparent'; }

                    let isMyPlanet = false;
                    let hasOtherPlanet = false;
                    space.planets.forEach(p => {
                        const px = Math.floor((p.x * 50) / SECTOR_SIZE);
                        const py = Math.floor((p.y * 50) / SECTOR_SIZE);
                        if (px === x && py === y) {
                            if (p.isMe) isMyPlanet = true;
                            else hasOtherPlanet = true;
                        }
                    });

                    let hasOtherPlayer = false;
                    if (window.DoMate && window.DoMate.getAvatars) {
                        window.DoMate.getAvatars().forEach(av => {
                            if (av.id !== props.donnect.state.user.id) {
                                const rState = rocketState.value;
                                if (rState && rState.passengers && rState.passengers.includes(av.id)) {
                                    const amIInThisRocket = rState.passengers.includes(props.donnect.state.user.id);
                                    if (amIInThisRocket) return;
                                    if (rState.driver !== av.id && rState.passengers[0] !== av.id) return;
                                }
                                const ax = Math.floor((av.x + 32) / SECTOR_SIZE);
                                const ay = Math.floor((av.y + 32) / SECTOR_SIZE);
                                if (ax === x && ay === y) hasOtherPlayer = true;
                            }
                        });
                    }

                    if (isMyPlanet) { type = 'green'; color = 'rgba(46, 204, 113, 0.4)'; bgColor = 'rgba(46, 204, 113, 0.02)'; name += ' [HOME]'; }
                    else if (hasOtherPlanet) { type = 'orange'; color = 'rgba(230, 126, 34, 0.4)'; bgColor = 'rgba(230, 126, 34, 0.02)'; name += ' [OCCUPIED]'; }
                    else if (hasOtherPlayer) { type = 'yellow'; color = 'rgba(241, 196, 15, 0.4)'; bgColor = 'rgba(241, 196, 15, 0.02)'; name += ' [ACTIVITY]'; }
                    if (x === sectorX.value && y === sectorY.value) {
                        currentSectorColor.value = color;
                    }

                    if (type === 'red') {
                        const botId = `bot_${x}_${y}`;
                        if (!isPassenger.value && !activeBots.value.find(b => b.id === botId)) {
                            activeBots.value.push({
                                id: botId, secX: x, secY: y,
                                x: (x * SECTOR_SIZE) + (SECTOR_SIZE / 2),
                                y: (y * SECTOR_SIZE) + (SECTOR_SIZE / 2),
                                vx: 0, vy: 0, angle: 0, lastFire: Date.now()
                            });
                        }
                    }

                    const showBorder = (Math.abs(x) + Math.abs(y)) % 2 === 0;
                    const finalColor = showBorder ? color : 'transparent';

                    newSectors.push({ id: `${x}_${y}`, x, y, color: finalColor, textColor: color, bgColor, name, type });
                }
            }
            visibleSectors.value = newSectors;

            const rp = [];
            if (window.DoMate && window.DoMate.getAvatars) {
                window.DoMate.getAvatars().forEach(av => {
                    if (av.id === props.donnect.state.user.id) return;

                    const rState = rocketState.value;
                    if (rState && rState.passengers && rState.passengers.includes(av.id)) {
                        const amIInThisRocket = rState.passengers.includes(props.donnect.state.user.id);
                        if (amIInThisRocket) return;
                        if (rState.driver !== av.id && rState.passengers[0] !== av.id) return;
                    }

                    const ax = av.x + 32;
                    const ay = av.y + 32;
                    const dx = ax - worldX.value;
                    const dy = ay - worldY.value;
                    const dist = Math.hypot(dx, dy);

                    if (dist <= radarRadius.value) {
                        const isPartner = props.donnect.getBondedSession() && (props.donnect.state.user.profile?.partner?.toLowerCase() === av.name.toLowerCase());
                        const bg = isPartner ? 'linear-gradient(135deg, #4ade80, #2ecc71)' : '#e67e22';
                        rp.push({
                            id: av.id,
                            rx: 50 + (dx / radarRadius.value) * 50,
                            ry: 50 + (dy / radarRadius.value) * 50,
                            bg, isPartner
                        });
                    }
                });
            }
            radarPlayers.value = rp;

            const newRadarAst = [];
            if (window.ActiveAsteroids) {
                window.ActiveAsteroids.forEach(ast => {
                    if (ast.dead) return;
                    const dx = ast.x - worldX.value;
                    const dy = ast.y - worldY.value;
                    const dist = Math.hypot(dx, dy);

                    if (dist <= radarRadius.value) {
                        newRadarAst.push({
                            id: ast.id,
                            rx: 50 + (dx / radarRadius.value) * 50,
                            ry: 50 + (dy / radarRadius.value) * 50,
                            color: ast.color
                        });
                    }
                });
            }
            radarAsteroids.value = newRadarAst;

            const newRadar = [];
            const newEdge = [];
            const newVisible = [];
            space.planets.forEach(p => {
                const px = p.x * 50;
                const py = p.y * 50;
                const dx = px - worldX.value;
                const dy = py - worldY.value;
                const dist = Math.hypot(dx, dy);

                if (p.isMe || dist < 6000) {
                    newVisible.push(p);
                }

                if (p.isMe) return;

                let dotColor = '#4ade80';
                if (dist > 3000) dotColor = '#e74c3c';
                else if (dist > 1500) dotColor = '#f1c40f';

                if (dist <= radarRadius.value) {
                    newRadar.push({
                        id: p.id,
                        avatar: p.avatar,
                        rx: 50 + (dx / radarRadius.value) * 50,
                        ry: 50 + (dy / radarRadius.value) * 50,
                        dotColor: dotColor,
                        planet: p
                    });
                } else if (dist <= radarRadius.value * 5) {
                    const angle = Math.atan2(dy, dx);
                    newEdge.push({
                        id: p.id,
                        avatar: p.avatar,
                        angle: angle,
                        deg: angle * 180 / Math.PI,
                        ex: 50 + Math.cos(angle) * 60,
                        ey: 50 + Math.sin(angle) * 60,
                        distLabel: Math.round(dist / 50) + 'km',
                        dotColor: dotColor,
                        planet: p
                    });
                }
            });

            radarPlanets.value = newRadar;
            radarEdge.value = newEdge;
            visiblePlanets.value = newVisible;

            // Discovery Engine: Sector-Based Infinite Generation & Lazy Loading (Optimized)
            if (!isPassenger.value) {
                if (!window._lastDiscUpdate) window._lastDiscUpdate = 0;
                if (!window._lastDiscSector) window._lastDiscSector = '';

                const currentSecStr = `${sectorX.value}_${sectorY.value}`;
                const now = Date.now();

                if (now - window._lastDiscUpdate > 1000 || window._lastDiscSector !== currentSecStr) {
                    window._lastDiscUpdate = now;
                    window._lastDiscSector = currentSecStr;

                    const viewportRadius = 1800; // Load distance
                    const radarDistLimit = radarRadius.value;
                    const newVisibleCards = [];
                    const newRadarSites = [];
                    const newRadarSiteEdges = [];
                    const categoryCounts = {};

                    // Ensure the user provided catalog exists, else fallback to empty
                    let catalog = [];
                    if (!window._discoveryCatalog) {
                        try {
                            const response = await fetch('./spaceDB.json');
                            const rawCatalog = await response.json();
                            window._discoveryCatalog = rawCatalog.map((site, idx) => ({
                                ...site,
                                id: site.id || 'space_post_' + idx + '_' + (site.url ? site.url.replace(/[^a-zA-Z0-9]/g, '').substring(0, 10) : idx),
                                category: site.category || 'general'
                            }));
                        } catch (e) {
                            console.error("[DiscoveryEngine] Failed to load spaceDB.json, falling back to defaults:", e);
                            window._discoveryCatalog = [
                                { url: 'https://nasa.gov', title: 'NASA', bio: 'Explore the cosmos with NASA.', category: 'tech' },
                                { url: 'https://en.wikipedia.org/wiki/Outer_space', title: 'Outer Space', bio: 'The expanse that exists beyond Earth.', category: 'news' },
                                { url: 'https://spacex.com', title: 'SpaceX', bio: 'Making humanity multiplanetary.', category: 'tech' },
                                { url: 'https://artsandculture.google.com/', title: 'Google Arts & Culture', bio: 'Explore art and culture from around the world.', category: 'art' },
                                { url: 'https://www.nationalgeographic.com/', title: 'National Geographic', bio: 'Inspiring people to care about the planet.', category: 'science' },
                                { url: 'https://www.goodnewsnetwork.org/', title: 'Good News Network', bio: 'Daily doses of positive news.', category: 'news' },
                                { url: 'https://itch.io/', title: 'Itch.io', bio: 'Indie game hosting marketplace.', category: 'gaming' },
                                { url: 'https://www.music-map.com/', title: 'Music Map', bio: 'The tourist map of music.', category: 'music' },
                                { url: 'https://myfridgefood.com/', title: 'My Fridge Food', bio: 'Find recipes based on what is in your fridge.', category: 'food' },
                                { url: 'https://www.duolingo.com/', title: 'Duolingo', bio: 'Learn languages for free.', category: 'education' },
                                { url: 'https://www.atlasobscura.com/', title: 'Atlas Obscura', bio: 'Curious and wondrous travel destinations.', category: 'travel' },
                                { url: 'https://www.dailyartmagazine.com/', title: 'DailyArt', bio: 'Art history stories delivered daily.', category: 'art' },
                                { url: 'https://waitbutwhy.com/', title: 'Wait But Why', bio: 'Deep dives into interesting topics.', category: 'philosophy' },
                                { url: 'https://www.instructables.com/', title: 'Instructables', bio: 'Step-by-step DIY projects.', category: 'lifestyle' },
                                { url: 'https://www.window-swap.com/', title: 'Window Swap', bio: 'Open a new window somewhere in the world.', category: 'travel' }
                            ].map((site, idx) => ({
                                ...site,
                                id: site.id || 'space_post_' + idx + '_' + (site.url ? site.url.replace(/[^a-zA-Z0-9]/g, '').substring(0, 10) : idx),
                                category: site.category || 'general'
                            }));
                        }
                    }
                    catalog = window._discoveryCatalog;

                    const cX = sectorX.value;
                    const cY = sectorY.value;

                    for (let sx = cX - 1; sx <= cX + 1; sx++) {
                        for (let sy = cY - 1; sy <= cY + 1; sy++) {
                            const sectorCards = window.DiscoveryEngine.getCardsForSector(sx, sy, catalog, dailySeed.value);

                            sectorCards.forEach(card => {
                                if (consumedCards.value.has(card.instance_id)) return;

                                const dx = card.x - worldX.value;
                                const dy = card.y - worldY.value;
                                const dist = Math.hypot(dx, dy);

                                // Map to Radar
                                const siteRadarLimit = radarDistLimit * 0.5; // Severely reduce detection distance
                                if (dist <= siteRadarLimit) {
                                    newRadarSites.push({
                                        instance_id: card.instance_id,
                                        color: card.color,
                                        rx: 50 + (dx / siteRadarLimit) * 50,
                                        ry: 50 + (dy / siteRadarLimit) * 50
                                    });
                                } else if (dist <= siteRadarLimit * 1.5) {
                                    const angle = Math.atan2(dy, dx);
                                    newRadarSiteEdges.push({
                                        instance_id: card.instance_id,
                                        color: card.color,
                                        deg: angle * 180 / Math.PI,
                                        ex: 50 + Math.cos(angle) * 50,
                                        ey: 50 + Math.sin(angle) * 50
                                    });
                                }

                                // Render visually if close
                                if (dist < viewportRadius) {
                                    const cat = card.category || 'general';
                                    if (!categoryCounts[cat]) categoryCounts[cat] = 0;
                                    // Diversity constraint: Keep it fresh, avoid category overwhelming
                                    if (categoryCounts[cat] < 25) {
                                        newVisibleCards.push(card);
                                        categoryCounts[cat]++;
                                    }
                                }
                            });
                        }
                    }

                    // Track impressions only for newly rendered items
                    newVisibleCards.forEach(card => {
                        if (!visibleDiscoveryCards.value.find(c => c.instance_id === card.instance_id)) {
                            window.DiscoveryEngine.trackEvent('impression', card.id);
                        }
                    });

                    visibleDiscoveryCards.value = newVisibleCards;
                    radarSites.value = newRadarSites;
                    radarSiteEdges.value = newRadarSiteEdges;
                }
            }
        };

        const loop = () => {
            if (!window.DoMate) return;

            let targetX = 0, targetY = 0, targetVx = 0, targetVy = 0;
            let rawPos = window.DoMate.getLocalPos();
            const pos = rawPos;

            // Rocket State Parsing
            let rState = rocketState.value || { passengers: [], eva: [], worldX: 2000, worldY: 2000, vx: 0, vy: 0 };
            let rX = rState.worldX !== undefined ? rState.worldX : 2000;
            let rY = rState.worldY !== undefined ? rState.worldY : 2000;
            let rVx = rState.vx || 0;
            let rVy = rState.vy || 0;

            const evaList = rState.eva || [];
            const myEVA = evaList.includes(props.donnect.state.user.id);
            if (myEVA !== isEVA.value) {
                isEVA.value = myEVA;
                window.DoMate.setPassengerMode(false);
                window.DoMate.setEVA(props.donnect.state.user.id, true);
            }

            const amInside = (rState.passengers || []).includes(props.donnect.state.user.id) && !myEVA;

            // Sync EVA states visually to remote avatars
            if (window.DoMate.getAvatars) {
                window.DoMate.getAvatars().forEach(av => {
                    const shouldBeEVA = evaList.includes(av.id);
                    if (av.isEVA !== shouldBeEVA) window.DoMate.setEVA(av.id, shouldBeEVA);
                });
            }

            if (rocketDriver.value === props.donnect.state.user.id) {
                // Driver determines the rocket's physics
                if (amInside) {
                    window.DoMate.setPassengerMode(false);
                    targetX = rawPos.x; targetY = rawPos.y; targetVx = rawPos.vx; targetVy = rawPos.vy;
                    rX = targetX + 32; rY = targetY + 32; rVx = targetVx; rVy = targetVy;
                    worldX.value = rX; worldY.value = rY;
                } else if (myEVA) {
                    window.DoMate.setPassengerMode(false);
                    targetX = rawPos.x; targetY = rawPos.y; targetVx = rawPos.vx; targetVy = rawPos.vy;
                    worldX.value = targetX + 32; worldY.value = targetY + 32;

                    // Rocket drifts independently
                    rX = sharedRocketDisplay.x + rVx;
                    rY = sharedRocketDisplay.y + rVy;
                    rVx *= 0.98; rVy *= 0.98;
                }

                const nowTime = Date.now();
                if (!window.lastYjsSyncTime) window.lastYjsSyncTime = 0;
                if (nowTime - window.lastYjsSyncTime > 1000) {
                    window.lastYjsSyncTime = nowTime;
                    const newState = { ...rState, worldX: rX, worldY: rY, vx: rVx, vy: rVy };
                    if (props.donnect.setRocketState) props.donnect.setRocketState(newState);
                }
            } else {
                // Not the driver: strictly track the driver's synced position to prevent lagging behind
                if (targetWorldX !== null) {
                    // Use actual current state (sharedRocketDisplay) as baseline, NOT the slow Yjs rState
                    rX = sharedRocketDisplay.x + targetWorldVx;
                    rY = sharedRocketDisplay.y + targetWorldVy;

                    // Smoothly close any gap to the true target
                    rX += (targetWorldX - rX) * 0.4;
                    rY += (targetWorldY - rY) * 0.4;

                    rVx = targetWorldVx;
                    rVy = targetWorldVy;
                } else if (rState.worldX !== undefined) {
                    // Fallback using sharedRocketDisplay
                    rX = sharedRocketDisplay.x + (rState.worldX - sharedRocketDisplay.x) * 0.1;
                    rY = sharedRocketDisplay.y + (rState.worldY - sharedRocketDisplay.y) * 0.1;
                }

                if (amInside) {
                    window.DoMate.setPassengerMode(true);
                    worldX.value = rX;
                    worldY.value = rY;
                    window.DoMate.setPosAndVel(worldX.value - 32, worldY.value - 32, rVx, rVy);
                    // Pass velocity to trigger speed lines for passenger
                    targetVx = rVx;
                    targetVy = rVy;
                } else if (myEVA) {
                    window.DoMate.setPassengerMode(false);
                    targetX = rawPos.x; targetY = rawPos.y; targetVx = rawPos.vx; targetVy = rawPos.vy;
                    worldX.value = targetX + 32; worldY.value = targetY + 32;
                } else {
                    window.DoMate.setPassengerMode(false);
                    targetX = rawPos.x; targetY = rawPos.y; targetVx = rawPos.vx; targetVy = rawPos.vy;
                    worldX.value = targetX + 32; worldY.value = targetY + 32;
                }
            }

            // Tether Elastic Physics
            if (myEVA) {
                const dx = rX - worldX.value;
                const dy = rY - worldY.value;
                const dist = Math.hypot(dx, dy);
                if (dist > 300) {
                    const pull = (dist - 300) * 0.005;
                    window.DoMate.applyForce(dx / dist * pull, dy / dist * pull);
                }
            }

            // Health Regen
            if (rocketHealth.value < 100) {
                rocketHealth.value = Math.min(100, rocketHealth.value + 0.05);
                if (window.DoMate) window.DoMate.setHealth(rocketHealth.value);
            }

            sectorX.value = Math.floor(worldX.value / 4000);
            sectorY.value = Math.floor(worldY.value / 4000);

            // Update Rocket Visual State
            sharedRocketDisplay.x = rX;
            sharedRocketDisplay.y = rY;
            sharedRocketDisplay.vx = rVx;
            sharedRocketDisplay.vy = rVy;
            sharedRocketDisplay.speed = Math.hypot(rVx, rVy);

            const dUser = props.donnect.state.users.find(u => u.id === rState.driver);
            const dProfile = dUser?.profile || props.donnect.state.user.profile;
            sharedRocketDisplay.name = dProfile?.customSessionName || dUser?.name || props.donnect.state.user.name || 'Ship';

            if (sharedRocketDisplay.speed > 0.1) {
                sharedRocketDisplay.rotation = Math.atan2(rVy, rVx) * 180 / Math.PI;
            }
            if (driverProfile.value?.rocket?.trail) {
                sharedRocketDisplay.trailGradient = driverProfile.value.rocket.trail === 'rainbow'
                    ? 'linear-gradient(to right, transparent, red, orange, yellow, green, blue, violet)'
                    : `linear-gradient(to right, transparent, ${driverProfile.value.rocket.trail})`;
            } else {
                sharedRocketDisplay.trailGradient = 'linear-gradient(to right, transparent, #e74c3c, #f39c12)';
            }

            if (!driverProfile.value?.rocket?.img && fallbackRocketRef.value && !builtCover) {
                fallbackRocketRef.value.innerHTML = '';
                const realCover = document.querySelector('.ref-page-0 .page-face.front');
                if (realCover) {
                    const clone = realCover.cloneNode(true);
                    clone.style.transformOrigin = 'top left';
                    clone.style.transform = 'scale(0.08)';
                    clone.style.position = 'absolute';
                    clone.style.top = '0';
                    clone.style.left = '0';
                    clone.style.width = realCover.offsetWidth + 'px';
                    clone.style.height = realCover.offsetHeight + 'px';
                    clone.style.pointerEvents = 'none';

                    const wrapper = document.createElement('div');
                    wrapper.style.position = 'absolute';
                    wrapper.style.width = (realCover.offsetWidth * 0.08) + 'px';
                    wrapper.style.height = (realCover.offsetHeight * 0.08) + 'px';
                    wrapper.style.transform = 'rotate(90deg)';

                    const paper = document.createElement('div');
                    paper.style.position = 'absolute';
                    paper.style.inset = '2px -6px -2px 2px';
                    paper.style.background = '#f2e8d5';
                    paper.style.borderRadius = '0 6px 6px 0';
                    paper.style.border = '1px solid #dcd0b0';
                    paper.style.borderLeft = 'none';
                    paper.style.zIndex = '-1';

                    wrapper.appendChild(paper);
                    wrapper.appendChild(clone);
                    fallbackRocketRef.value.appendChild(wrapper);
                    builtCover = true;
                } else {
                    const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f1c40f', '#9b59b6'];
                    const code = (props.donnect.state.user.id && props.donnect.state.user.id.charCodeAt(0)) || 0;
                    const bgColor = colors[code % colors.length];
                    const shortName = sharedRocketDisplay.name ? sharedRocketDisplay.name.substring(0, 3) : 'SHP';
                    fallbackRocketRef.value.innerHTML = `<div class="flying-notebook" style="position:relative; width:32px; height:44px; transform: rotate(90deg);">
                        <div style="position:absolute; inset:2px -6px -2px 2px; background:#f2e8d5; border-radius:0 6px 6px 0; border:1px solid #dcd0b0; border-left:none; z-index:1;"></div>
                        <div class="flying-cover" style="position:absolute; inset:0; background:${bgColor}; border-radius:0 6px 6px 0; border:1px solid rgba(0,0,0,0.4); box-shadow: 2px 2px 5px rgba(0,0,0,0.3); z-index:2; display:flex; align-items:center; justify-content:center; color:white; font-size:10px; font-weight:bold; overflow:hidden;">${shortName}</div>
                    </div>`;
                    builtCover = true;
                }
            }

            if (sharedRocketDisplay.speed > 2 && Math.random() > 0.2) {
                const fxContainer = document.getElementById('asteroid-container');
                if (fxContainer) {
                    const trail = document.createElement('div');
                    trail.className = 'asteroid-trail';
                    const trailLength = Math.max(10, sharedRocketDisplay.speed * 3);
                    const trailHeight = Math.max(2, sharedRocketDisplay.speed * 0.4);
                    trail.style.width = trailLength + 'px';
                    trail.style.height = trailHeight + 'px';
                    trail.style.position = 'absolute';

                    trail.style.left = (rX - trailLength) + 'px';
                    trail.style.top = (rY - trailHeight / 2) + 'px';
                    trail.style.background = sharedRocketDisplay.trailGradient;

                    const angle = Math.atan2(rVy, rVx);
                    trail.style.transformOrigin = "right center";
                    trail.style.transform = `rotate(${angle}rad) translateX(-24px)`;

                    fxContainer.appendChild(trail);
                    if (window.gsap) {
                        window.gsap.to(trail, { opacity: 0, scaleX: 0.2, duration: 0.5, ease: "power2.out", onComplete: () => trail.remove() });
                    } else {
                        setTimeout(() => trail.remove(), 500);
                    }
                }
            }

            // Portal System Sync
            if (props.donnect.state.portalsOpen) {
                const currentSecStr = `${sectorX.value}_${sectorY.value}`;
                if (currentSecStr !== lastJoinedSector) {
                    let flyingWithSomeone = false;
                    if (window.DoMate && window.DoMate.getAvatars) {
                        window.DoMate.getAvatars().forEach(av => {
                            if (av.id !== props.donnect.state.user.id) {
                                const dist = Math.hypot(av.x + 32 - worldX.value, av.y + 32 - worldY.value);
                                if (dist < 800) flyingWithSomeone = true;
                            }
                        });
                    }
                    const modX = (worldX.value % 4000 + 4000) % 4000;
                    const modY = (worldY.value % 4000 + 4000) % 4000;
                    const deepX = modX > 500 && modX < 3500;
                    const deepY = modY > 500 && modY < 3500;

                    if (lastJoinedSector === null || (deepX && deepY && !flyingWithSomeone)) {
                        lastJoinedSector = currentSecStr;
                        const newSession = 'SPACE_SEC_' + lastJoinedSector;
                        // Only driver pulls people
                        if (rocketDriver.value === props.donnect.state.user.id && amInside) {
                            props.donnect.broadcast({ type: 'FORCE_FOLLOW_SESSION', session: newSession });
                        }
                        props.donnect.joinSpaceSector(newSession);
                    }
                }
            }

            // Sync to network if I am Driver (EVA avatars are synced automatically via DOMATE_POS)
            if (rocketDriver.value === props.donnect.state.user.id && props.donnect.state.portalsOpen) {
                const now = Date.now();
                if (!window.lastSpaceSyncTime) window.lastSpaceSyncTime = 0;
                if (now - window.lastSpaceSyncTime > 50) { // 20fps Throttle
                    window.lastSpaceSyncTime = now;

                    let syncPayload = {
                        type: 'SPACE_SYNC',
                        worldX: worldX.value,
                        worldY: worldY.value,
                        vx: rawPos.vx,
                        vy: rawPos.vy,
                        rocketX: rX,
                        rocketY: rY,
                        rocketVx: rVx,
                        rocketVy: rVy,
                        bots: activeBots.value,
                        projectiles: activeProjectiles.value
                    };

                    if (!window.lastHeavySpaceSync || now - window.lastHeavySpaceSync > 1000) {
                        window.lastHeavySpaceSync = now;
                        syncPayload.asteroids = window.ActiveAsteroids ? window.ActiveAsteroids.map(ast => ({ id: ast.id, x: ast.x, y: ast.y, color: ast.color, size: ast.size, dead: ast.dead, html: ast.el ? ast.el.innerHTML : '' })) : [];
                        syncPayload.discoveryCards = visibleDiscoveryCards.value;
                        syncPayload.radarSites = radarSites.value;
                        syncPayload.radarSiteEdges = radarSiteEdges.value;
                        syncPayload.isHeavy = true;
                    } else {
                        syncPayload.asteroidsLight = window.ActiveAsteroids ? window.ActiveAsteroids.map(ast => ({ id: ast.id, x: ast.x, y: ast.y, dead: ast.dead })) : [];
                        syncPayload.isHeavy = false;
                    }

                    props.donnect.broadcast(syncPayload);
                }
            }

            const SECTOR_SIZE = 4000;
            activeBots.value.forEach(bot => {
                const dx = worldX.value - bot.x;
                const dy = worldY.value - bot.y;
                const dist = Math.hypot(dx, dy);

                bot.angle = (Math.atan2(dy, dx) * 180 / Math.PI) + 45;

                if (dist < 2500) {
                    bot.vx += (dx / dist) * 0.8;
                    bot.vy += (dy / dist) * 0.8;
                }

                bot.vx *= 0.98;
                bot.vy *= 0.98;
                bot.x += bot.vx;
                bot.y += bot.vy;

                const minX = bot.secX * SECTOR_SIZE;
                const maxX = minX + SECTOR_SIZE;
                const minY = bot.secY * SECTOR_SIZE;
                const maxY = minY + SECTOR_SIZE;

                if (bot.x < minX) { bot.x = minX; bot.vx *= -1; }
                if (bot.x > maxX) { bot.x = maxX; bot.vx *= -1; }
                if (bot.y < minY) { bot.y = minY; bot.vy *= -1; }
                if (bot.y > maxY) { bot.y = maxY; bot.vy *= -1; }

                if (dist < 64) {
                    rocketHealth.value = Math.max(0, rocketHealth.value - 2);
                    window.DoMate.applyForce((dx / dist) * 15, (dy / dist) * 15);
                    bot.vx *= -1.5;
                    bot.vy *= -1.5;
                    if (rocketHealth.value <= 0) {
                        window.DoMate.applyForce(-pos.vx, -pos.vy);
                        rocketHealth.value = 10;
                    }
                    if (window.DoMate) {
                        window.DoMate.setHealth(rocketHealth.value);
                        window.DoMate.triggerDamageEffect();
                    }
                }

                if (dist < 1500 && Date.now() - bot.lastFire > 1500) {
                    bot.lastFire = Date.now();
                    const pAngle = Math.atan2(dy, dx);
                    activeProjectiles.value.push({
                        id: Math.random(),
                        x: bot.x, y: bot.y,
                        vx: Math.cos(pAngle) * 20,
                        vy: Math.sin(pAngle) * 20,
                        life: 80
                    });
                }
            });

            activeBots.value = activeBots.value.filter(bot => {
                return Math.abs(bot.secX - sectorX.value) <= 1 && Math.abs(bot.secY - sectorY.value) <= 1;
            });

            activeProjectiles.value.forEach(proj => {
                proj.x += proj.vx;
                proj.y += proj.vy;
                proj.life--;

                const pdx = proj.x - worldX.value;
                const pdy = proj.y - worldY.value;
                const pdist = Math.hypot(pdx, pdy);

                if (pdist < 40) {
                    proj.life = 0;
                    rocketHealth.value = Math.max(0, rocketHealth.value - 5);
                    window.DoMate.applyForce((pdx / pdist) * 8, (pdy / pdist) * 8);
                    if (rocketHealth.value <= 0) {
                        window.DoMate.applyForce(-pos.vx, -pos.vy);
                        rocketHealth.value = 10;
                    }
                    if (window.DoMate) {
                        window.DoMate.setHealth(rocketHealth.value);
                        window.DoMate.triggerDamageEffect();
                    }
                }
            });

            activeProjectiles.value = activeProjectiles.value.filter(p => p.life > 0);

            if (window.DoMate && window.DoMate.getAvatars) {
                window.DoMate.getAvatars().forEach(av => {
                    if (av.id === props.donnect.state.user.id) return;

                    const remoteRState = rocketState.value;
                    if (remoteRState && remoteRState.passengers && remoteRState.passengers.includes(av.id) && !evaList.includes(av.id)) {
                        return; // Ignore passengers inside
                    }

                    const ax = av.x + 32;
                    const ay = av.y + 32;
                    const dx = ax - worldX.value;
                    const dy = ay - worldY.value;
                    const dist = Math.hypot(dx, dy);

                    if (dist < 64) {
                        rocketHealth.value = Math.max(0, rocketHealth.value - 0.5);
                        window.DoMate.applyForce(dx / dist * 0.5, dy / dist * 0.5);
                        if (window.DoMate) {
                            window.DoMate.setHealth(rocketHealth.value);
                            window.DoMate.triggerDamageEffect();
                        }
                        if (rocketHealth.value <= 0) {
                            window.DoMate.applyForce(-dx / dist * 8, -dy / dist * 8);
                            rocketHealth.value = 10;
                        }
                    }
                });
            }

            let inGravityWell = false;
            if (orbitCooldown > 0) orbitCooldown--;

            if (autoTarget.value) {
                const px = autoTarget.value.x * 50;
                const py = autoTarget.value.y * 50;
                const dx = px - worldX.value;
                const dy = py - worldY.value;
                const dist = Math.hypot(dx, dy);
                if (dist > 50) {
                    const fx = dx / dist;
                    const fy = dy / dist;
                    window.DoMate.applyForce(fx * 2.5, fy * 2.5);
                } else {
                    autoTarget.value = null;
                    const cPos = window.DoMate.getLocalPos();
                    window.DoMate.applyForce(-cPos.vx * 0.8, -cPos.vy * 0.8);
                }
            } else if (orbitData) {
                const p = orbitData;
                const diffX = pos.vx - p.lastReqVx;
                const diffY = pos.vy - p.lastReqVy;
                const diffMag = Math.hypot(diffX, diffY);

                if (diffMag > 0.1) {
                    activeOrbitPlanet.value = null;
                    orbitData = null;
                    orbitCooldown = 120;
                    const dirX = diffX / diffMag;
                    const dirY = diffY / diffMag;
                    window.DoMate.applyForce(-pos.vx * 0.4, -pos.vy * 0.4);
                    window.DoMate.applyForce(dirX * 30, dirY * 30);
                } else {
                    p.angle += (p.speed / p.radius) * p.dir;
                    const nextX = p.cx + Math.cos(p.angle) * p.radius;
                    const nextY = p.cy + Math.sin(p.angle) * p.radius;
                    const reqVx = nextX - worldX.value;
                    const reqVy = nextY - worldY.value;
                    const cTargetVx = reqVx / 0.998;
                    const cTargetVy = reqVy / 0.998;
                    window.DoMate.applyForce(cTargetVx - pos.vx, cTargetVy - pos.vy);
                    p.lastReqVx = reqVx;
                    p.lastReqVy = reqVy;
                }
            } else {
                space.planets.forEach(p => {
                    if (p.isMe) return;
                    const px = p.x * 50;
                    const py = p.y * 50;
                    const dx = px - worldX.value;
                    const dy = py - worldY.value;
                    const dist = Math.hypot(dx, dy);

                    if (dist < 150 && dist > 50 && orbitCooldown <= 0) {
                        activeOrbitPlanet.value = p.id;
                        const currentAngle = Math.atan2(-dy, -dx);
                        const cross = (pos.vx * dy) - (pos.vy * dx);
                        const dir = cross >= 0 ? 1 : -1;

                        orbitData = {
                            id: p.id, cx: px, cy: py, radius: 90,
                            angle: currentAngle, speed: 5, dir: dir,
                            lastReqVx: pos.vx, lastReqVy: pos.vy
                        };
                    } else if (dist < 800 && dist > 150) {
                        inGravityWell = true;
                        const force = 80000 / (dist * dist);
                        window.DoMate.applyForce((dx / dist) * force, (dy / dist) * force);
                    }
                });

                const MAX_SPEED = inGravityWell ? 35 : 20;
                if (speed.value > MAX_SPEED) {
                    window.DoMate.applyForce(-pos.vx * 0.04, -pos.vy * 0.04);
                }
            }

            camera.x = window.innerWidth / 2 - worldX.value;
            camera.y = window.innerHeight / 2 - worldY.value;
            props.donnect.state.globalCamera.x = camera.x;
            props.donnect.state.globalCamera.y = camera.y;
            window.DoMate.setCameraOffset(camera.x, camera.y);

            speed.value = Math.hypot(targetVx, targetVy);

            if (!isPassenger.value && window.ActiveAsteroids) {
                for (let i = 0; i < window.ActiveAsteroids.length; i++) {
                    for (let j = i + 1; j < window.ActiveAsteroids.length; j++) {
                        let a1 = window.ActiveAsteroids[i];
                        let a2 = window.ActiveAsteroids[j];
                        if (a1.dead || a2.dead) continue;
                        let adist = Math.hypot(a1.x - a2.x, a1.y - a2.y);
                        if (adist < ((a1.size || 30) / 2 + (a2.size || 30) / 2)) {
                            a1.dead = true; a2.dead = true;
                            createExplosion((a1.x + a2.x) / 2, (a1.y + a2.y) / 2);
                            if (window.SpaceEngine.destroyAsteroid) { window.SpaceEngine.destroyAsteroid(a1); window.SpaceEngine.destroyAsteroid(a2); }
                        }
                    }
                }

                window.ActiveAsteroids.forEach(ast => {
                    if (ast.dead) return;
                    const dx = ast.x - worldX.value;
                    const dy = ast.y - worldY.value;
                    const dist = Math.hypot(dx, dy);

                    if (dist < 150 && ast.el && ast.el._tippy && !ast.el._hasShownTippy) {
                        ast.el._tippy.show();
                        ast.el._hasShownTippy = true;
                        window.activeAsteroidTippy = ast.el;
                        setTimeout(() => { if (ast.el && ast.el._tippy) ast.el._tippy.hide(); if (window.activeAsteroidTippy === ast.el) window.activeAsteroidTippy = null; }, 4000);
                    }

                    if (dist < ((ast.size || 30) / 2 + 32)) {
                        ast.dead = true;
                        rocketHealth.value = Math.max(0, rocketHealth.value - 15);
                        if (window.DoMate) {
                            window.DoMate.setHealth(rocketHealth.value);
                            window.DoMate.triggerDamageEffect();
                        }
                        createExplosion(ast.x, ast.y);
                        if (window.SpaceEngine.destroyAsteroid) window.SpaceEngine.destroyAsteroid(ast);

                        if (rocketHealth.value <= 0) {
                            window.DoMate.applyForce(-pos.vx, -pos.vy);
                            rocketHealth.value = 10;
                            if (window.DoMate) window.DoMate.setHealth(10);
                        } else {
                            window.DoMate.applyForce(-dx / dist * 8, -dy / dist * 8);
                        }
                    }
                });

                // Post Collision Detection
                visibleDiscoveryCards.value.forEach(card => {
                    if (consumedCards.value.has(card.instance_id)) return;

                    const dx = card.x - worldX.value;
                    const dy = card.y - worldY.value; // Fixed: Use direct worldY.value
                    const dist = Math.hypot(dx, dy);

                    // Card collision radius (adjusted for smaller card)
                    if (dist < 110) {
                        consumedCards.value.add(card.instance_id);

                        // Immediately stop the rocket and prevent drifting (fixed scope issue)
                        const currentPos = window.DoMate.getLocalPos();
                        window.DoMate.applyForce(-currentPos.vx, -currentPos.vy);

                        // Broadcast to passengers to open the site too
                        props.donnect.broadcast({ type: 'FORCE_OPEN_SITE_MODAL', card: card });

                        // Open locally
                        showCollisionModal(card);
                    }
                });
            }

            animationFrameId = requestAnimationFrame(loop);
        };

        const loadUniverse = () => {
            camera.x = 0; camera.y = 0;
            const rState = rocketState.value;
            if (rState && typeof rState.worldX === 'number' && !isNaN(rState.worldX)) {
                worldX.value = rState.worldX;
                worldY.value = rState.worldY;
                if (window.DoMate) window.DoMate.setPos(worldX.value - 32, worldY.value - 32);
            } else {
                let rawPos = window.DoMate ? window.DoMate.getLocalPos() : { x: 2000, y: 2000 };
                worldX.value = (isNaN(rawPos.x) ? 2000 : rawPos.x) + 32;
                worldY.value = (isNaN(rawPos.y) ? 2000 : rawPos.y) + 32;
                if (window.DoMate) window.DoMate.setPos(worldX.value - 32, worldY.value - 32);
            }

            space.planets = []; // Removed all planets/donuts, rockets are the new entities

            nextTick(() => {
                if (window.gsap) {
                    window.gsap.fromTo('.portals-root', { opacity: 0 }, { opacity: 1, duration: 0.8 });
                }
            });
        };

        const refreshPlanets = () => {
            window.showModal({ title: 'Scanning Cosmos...', body: 'Pinging mapped planets...', icon: '📡', preventClose: true });
            let pending = space.planets.filter(p => !p.isMe).length;
            if (pending === 0) return window.closePopup();
            const peer = props.donnect.getPeer();
            space.planets.forEach(p => {
                if (p.isMe) return;
                if (peer && !peer.disconnected) {
                    const tempConn = peer.connect(p.id, { reliable: true });
                    const to = setTimeout(() => { if (tempConn) tempConn.close(); p.status = 'offline'; done(); }, 3000);
                    tempConn.on('open', () => { clearTimeout(to); p.status = 'online'; tempConn.close(); done(); });
                    tempConn.on('error', () => { clearTimeout(to); p.status = 'offline'; done(); });
                } else { p.status = 'offline'; done(); }
                function done() { pending--; if (pending <= 0) window.closePopup(); }
            });
        };

        const searchPlanet = async () => {
            const query = await window.showModal({ type: 'prompt', title: 'Search Cosmos', body: 'Enter traveler username:', icon: '🔭' });
            if (!query) return;

            const supabase = props.donnect.getSupabase();
            if (!supabase) return window.showModal({ title: 'Offline', body: 'Connect to database first.', icon: '🔌' });

            const { data } = await supabase.from('user_profiles').select('*').ilike('id', query.trim().toLowerCase()).maybeSingle();
            if (!data) return window.showModal({ title: 'Not Found', body: 'No planet found for this traveler.', icon: '❌' });

            let targetId = data.id;
            let partnerData = null;
            const partnerName = data.profile_data?.partner;

            if (partnerName) {
                targetId = [data.id, partnerName.toLowerCase().replace(/[^a-z0-9]/g, '')].sort().join('-');
                const pRes = await supabase.from('user_profiles').select('*').ilike('id', partnerName.toLowerCase().replace(/[^a-z0-9]/g, '')).maybeSingle();
                partnerData = pRes.data;
            }

            const existing = space.planets.find(p => p.id === targetId);
            if (existing) {
                window.showModal({ title: 'Already Mapped', body: 'This planet is already on your map!', icon: '✨' });
                if (window.gsap) window.gsap.to(camera, { x: (50 - existing.x) * (window.innerWidth / 100), y: (50 - existing.y) * (window.innerHeight / 100), duration: 1, ease: 'power3.out' });
                return;
            }

            const displayName = data.profile_data?.customSessionName || (partnerName ? `${data.profile_data?.display_name || data.id} & ${partnerData?.profile_data?.display_name || partnerName}` : data.profile_data?.display_name || data.id);
            window.showModal({ title: 'Pinging...', body: `Scanning the cosmos for <b>${displayName}</b>...`, icon: '📡', preventClose: true });

            let isOnline = false;
            const peer = props.donnect.getPeer();
            if (peer && !peer.disconnected) {
                const tempConn = peer.connect(targetId, { reliable: true });
                const pingTimeout = setTimeout(() => { if (tempConn) tempConn.close(); finishSearch(false); }, 5000);
                tempConn.on('open', () => { clearTimeout(pingTimeout); isOnline = true; tempConn.close(); finishSearch(true); });
                tempConn.on('error', () => { clearTimeout(pingTimeout); finishSearch(false); });
            } else {
                finishSearch(false);
            }

            async function finishSearch(online) {
                window.closePopup();
                const confirmed = await new Promise(resolve => {
                    window.showModal({
                        title: 'Planet Found!',
                        body: `Discovered <b>${displayName}</b>.<br><br>Status: <b style="color:${online ? '#2ecc71' : '#e74c3c'}">${online ? 'ONLINE' : 'OFFLINE'}</b><br><br>Add their session planet to your cosmic map?`,
                        icon: data.profile_data?.avatar || '🪐',
                        preventClose: true, forceAction: true,
                        actions: [
                            { label: 'Cancel', class: 'secondary', handler: () => { window.closePopup(); resolve(false); } },
                            { label: 'Add to Map', class: 'primary', handler: () => { window.closePopup(); resolve(true); } }
                        ]
                    });
                });

                if (confirmed) {
                    const pos = getSafePos(space.planets);
                    space.planets.push({
                        id: targetId, name: displayName,
                        color1: getRoleColor(data.role), color2: partnerData ? getRoleColor(partnerData.role) : null,
                        x: pos.x, y: pos.y, isMe: false, status: online ? 'online' : 'offline',
                        avatar: data.profile_data?.avatar || '👤', avatar2: partnerData?.profile_data?.avatar,
                        planetImage: data.profile_data?.planetImage || partnerData?.profile_data?.planetImage,
                        sprinkles: generateSprinkles()
                    });
                    if (window.gsap) {
                        window.gsap.to(camera, { x: (50 - pos.x) * (window.innerWidth / 100), y: (50 - pos.y) * (window.innerHeight / 100), duration: 1, ease: 'power3.out' });
                        setTimeout(() => window.gsap.fromTo('.planet-node:last-child', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'elastic.out(1, 0.5)' }), 500);
                    }
                }
            }
        };

        const closeSpaceMenu = () => { spaceMenu.show = false; };

        const openSpaceMenu = (e) => {
            let cx = e.clientX;
            let cy = e.clientY;
            if (e.touches && e.touches.length > 0) {
                cx = e.touches[0].clientX;
                cy = e.touches[0].clientY;
            }

            const menuWidth = 200;
            const menuHeight = 150;
            if (cx + menuWidth > window.innerWidth) cx = window.innerWidth - menuWidth - 10;
            if (cy + menuHeight > window.innerHeight) cy = window.innerHeight - menuHeight - 10;

            spaceMenu.x = cx;
            spaceMenu.y = cy;
            spaceMenu.show = true;
        };

        const startSpaceMenuHold = (e) => {
            if (menuHoldTimer) clearTimeout(menuHoldTimer);
            menuHoldTimer = setTimeout(() => {
                openSpaceMenu(e);
            }, 600);
        };

        const cancelSpaceMenuHold = () => {
            if (menuHoldTimer) clearTimeout(menuHoldTimer);
        };

        const handleMenuAction = (action) => {
            closeSpaceMenu();
            if (action === 'search') searchPlanet();
            if (action === 'refresh') refreshPlanets();
            if (action === 'algo') openAlgorithmSettings();
        };

        const openAlgorithmSettings = () => {
            const allCats = Object.keys(window.DiscoveryEngine.CATEGORY_COLORS);
            const disabled = JSON.parse(localStorage.getItem('discovery_disabled_cats') || '[]');

            const html = `
                <div style="font-size: 0.9rem; color: #555; margin-bottom: 10px;">Select the topics you want to discover in deep space:</div>
                <div class="algo-grid" id="algo-grid-container">
                    ${allCats.map(cat => `
                        <label class="algo-cat">
                            <input type="checkbox" value="${cat}" ${!disabled.includes(cat) ? 'checked' : ''}>
                            <span style="font-weight:bold; color:${window.DiscoveryEngine.CATEGORY_COLORS[cat]}; text-transform:uppercase; font-size:0.8rem;">${cat}</span>
                        </label>
                    `).join('')}
                </div>
            `;

            window.showModal({
                title: 'Algorithm Tuning',
                icon: '🎛️',
                body: html,
                actions: [
                    { label: 'Cancel', class: 'secondary', handler: () => window.closePopup() },
                    {
                        label: 'Save & Re-Scan', class: 'primary', handler: () => {
                            const container = document.getElementById('algo-grid-container');
                            if (container) {
                                const unselected = Array.from(container.querySelectorAll('input:not(:checked)')).map(inp => inp.value);
                                localStorage.setItem('discovery_disabled_cats', JSON.stringify(unselected));
                                visibleDiscoveryCards.value = []; // Force radar refresh
                            }
                            window.closePopup();
                        }
                    }
                ]
            });
        };

        const openPlanet = async (planetId) => {
            if (planetId === props.donnect.state.user.id || planetId === props.donnect.getPrivateSession() || planetId === props.donnect.getBondedSession()) {
                emit('switch-book', { planetId: props.donnect.getBondedSession() || props.donnect.getPrivateSession(), isMe: true });
                return;
            }

            const u = props.donnect.state.users.find(x => x.id === planetId);
            if (!u || u.status === 'offline') return window.showModal({ title: 'Offline', body: 'This traveler is currently offline.', icon: '😴' });

            window.showModal({ title: 'Requesting Warp...', body: `Asking ${u.name} for permission to enter their session...`, icon: '📡', preventClose: true });

            const peer = props.donnect.getPeer();
            const tempConn = peer.connect(planetId, { reliable: true });
            let timeout = setTimeout(() => { window.closePopup(); window.showModal({ title: 'No Response', body: 'Host did not answer the transmission.', icon: '🔇' }); tempConn.close(); }, 10000);

            tempConn.on('open', () => tempConn.send({ type: 'BOARDING_REQ', fromName: props.donnect.state.user.name, fromId: props.donnect.state.user.id, fromAvatar: props.donnect.state.user.avatar, planetId: 'PLANET' }));
            tempConn.on('data', (d) => {
                if (d.type === 'BOARDING_RES') {
                    clearTimeout(timeout); tempConn.close(); window.closePopup();
                    if (d.approved) emit('switch-book', { planetId, isMe: false });
                    else window.showModal({ title: 'Denied', body: 'The host denied your warp request.', icon: '🛑' });
                }
            });
        };

        onMounted(() => {
            loadUniverse();
            if (window.DoMate) {
                window.DoMate.setPhysics({ friction: 0.99, speed: 0.3 });
                window.DoMate.setEnv({ bounds: false });
                window.DoMate.setRocketMode(true);
            }

            // Initialize Discovery Engine for GA4 (Credentials can be injected globally)
            window.DiscoveryEngine.init({
                ga4_measurement_id: window.GA4_MEASUREMENT_ID || '',
                ga4_api_secret: window.GA4_API_SECRET || ''
            });
            window.addEventListener('space_sync', onSpaceSync);
            slowLoopInterval = setInterval(slowLoop, 150);
            animationFrameId = requestAnimationFrame(loop);
        });

        onUnmounted(() => {
            props.donnect.leaveSpaceSector();
            window.removeEventListener('space_sync', onSpaceSync);
            cancelAnimationFrame(animationFrameId);
            clearInterval(slowLoopInterval);
            clearTimeout(asteroidTimer);
            if (window.DoMate) {
                window.DoMate.setPhysics({ friction: 0.98, speed: 0.5 });
                window.DoMate.setEnv({ bounds: true });
                window.DoMate.setRocketMode(false);
                window.DoMate.setCameraOffset(0, 0);
            }
        });

        return {
            camera, speed, rocketHealth, radarRadius, space, centerCamera, refreshPlanets, searchPlanet, openPlanet, worldX, worldY, sectorX, sectorY, radarPlanets, radarEdge, radarAsteroids, radarSectors, radarPlayers, radarSites, autoTarget, cancelAutoPilot, isRadarExpanded, visiblePlanets, visibleSectors, activeOrbitPlanet, navInputType, navInputX, navInputY, startNavAutopilot, activeBots, activeProjectiles, currentSectorColor, showSectorInfo, isPassenger, takeWheel, yieldWheel, rocketPassengers, rocketDriver, getAvatar, getName, spaceMenu, closeSpaceMenu, openSpaceMenu, startSpaceMenuHold, cancelSpaceMenuHold, handleMenuAction,
            visibleDiscoveryCards, radarSiteEdges, isFav, toggleFav, showFavs,
            isEVA, toggleEVA, sharedRocketDisplay, currentEVAPlayers, getAvatarX, getAvatarY, showRocketInfoDirect, driverProfile, isInSharedRocket, fallbackRocketRef,
            handleCardClick: (c) => {
                consumedCards.value.add(c.instance_id);
                showCollisionModal(c);
            },
            handleCardHover: (c) => window.DiscoveryEngine.trackEvent('hover', c.id)
        };
    }
}