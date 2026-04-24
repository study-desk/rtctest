// inventory.js

const { ref, computed, onMounted, nextTick } = window.Vue;

// --- INJECT CSS GLOBALLY ---
const styleEl = document.createElement('style');
styleEl.textContent = `
/* --- CORE INVENTORY & SHOP CSS --- */
.inventory-layout {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background: transparent;
    color: #2c3e50;
    font-family: 'Patrick Hand', sans-serif;
    padding: 15px 20px;
    position: relative;
    overflow: hidden;
}
.inv-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
    padding-bottom: 5px;
    border-bottom: 2px dashed #bdc3c7;
}
.inv-title { font-size: 2rem; font-weight: bold; color: #2c3e50; }
.inv-gold {
    font-family: monospace; font-size: 1.2rem; color: #f39c12;
    background: white; padding: 2px 8px; border-radius: 12px; border: 1px solid #ddd;
}
.inv-tabs { display: flex; gap: 4px; margin-bottom: 15px; align-items: flex-end; }
.inv-tab {
    flex: 1; text-align: center; padding: 8px; cursor: pointer; font-size: 1rem;
    font-weight: 800; color: #7f8c8d; border-radius: 16px 16px 0 0; transition: all 0.3s ease;
    border: 1px solid rgba(0, 0, 0, 0.05); border-bottom: none;
    box-shadow: inset 0 -4px 10px rgba(0, 0, 0, 0.02); overflow: hidden; position: relative;
}
.inv-tab.active { color: #2c3e50; box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.05); z-index: 10; }
.inv-close-fold {
        position: absolute; top: 0; left: 0; width: 60px; height: 60px;
        cursor: pointer; z-index: 1000; pointer-events: auto;
    }
    .inv-close-fold-inner {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        background: linear-gradient(135deg, transparent 50%, #f9f9f9 50%, #fff 100%);
        box-shadow: 3px 3px 10px rgba(0,0,0,0.3);
        border-bottom-right-radius: 6px;
        transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
        transform-origin: top left;
    }
    .inv-close-fold:hover .inv-close-fold-inner {
        transform: scale(1.2); box-shadow: 4px 4px 15px rgba(0,0,0,0.4);
    }
    .inv-close-fold span {
        position: absolute; top: 10px; left: 10px; color: #e74c3c;
        font-size: 1.2rem; font-family: 'Patrick Hand', sans-serif;
        font-weight: bold; pointer-events: none; z-index: 2;
        transform: rotate(-45deg);
    }
.inv-close-fold:hover { filter: drop-shadow(3px 3px 6px rgba(0, 0, 0, 0.25)); border-color: #fff transparent transparent transparent; }
.inv-close-fold span { position: absolute; top: -42px; left: 8px; color: #e74c3c; font-size: 1.2rem; font-family: 'Patrick Hand'; font-weight: bold; pointer-events: none; }
.tab-pages { background: linear-gradient(to bottom, #ffeaa7, #fdfbf7); }
.tab-items { background: linear-gradient(to bottom, #81ecec, #fdfbf7); }
.tab-stickers { background: linear-gradient(to bottom, #a29bfe, #fdfbf7); }
.tab-crafts { background: linear-gradient(to bottom, #ff9ff3, #fdfbf7); }
.inv-category-divider { grid-column: 1 / -1; width: 100%; border-bottom: 2px dashed #bdc3c7; margin-top: 15px; margin-bottom: 5px; font-weight: 800; color: #7f8c8d; font-size: 1.2rem; display: flex; align-items: center; justify-content: center; }
.inv-category-divider span { background: #fdfbf7; padding: 0 15px; transform: translateY(12px); color: #95a5a6; }
.tab-rewards { background: linear-gradient(to bottom, #fab1a0, #fdfbf7); }
.inv-search-bar {
    width: 100%; background: white; border: 2px solid #bdc3c7; padding: 8px 12px;
    border-radius: 20px; font-family: inherit; font-size: 1.1rem; outline: none; margin-bottom: 10px;
}
.inv-search-bar:focus { border-color: #f1c40f; }
.inv-grid-container {
    flex: 1; overflow-y: auto; overflow-x: hidden; touch-action: pan-y;
    overscroll-behavior: contain; transform: translateZ(0); pointer-events: auto; padding: 5px;
}
.inv-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 12px; row-gap: 35px; padding-bottom: 20px; align-content: start; }
@media (max-width: 600px) { .inv-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
.inv-slot, .inv-slot-empty { aspect-ratio: 1/1; border-radius: 16px; position: relative; border: 4px solid white; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15); }
.inv-slot { cursor: pointer; transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.2s; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 6px; overflow: visible; }
.inv-slot:hover { transform: scale(1.08) rotate(-3deg); z-index: 10; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); }
.highlight-pulse { animation: invPulse 1s cubic-bezier(0.4, 0, 0.2, 1) infinite; z-index: 50; border-color: #ffd700 !important; box-shadow: 0 0 30px rgba(255, 215, 0, 0.8) !important; }
@keyframes invPulse { 0% { transform: scale(1) rotate(0deg); } 50% { transform: scale(1.1) rotate(3deg); filter: brightness(1.2); } 100% { transform: scale(1) rotate(0deg); } }
.inv-slot-empty { background: transparent; border: none; box-shadow: inset 4px 4px 10px rgba(0, 0, 0, 0.1), inset -4px -4px 10px rgba(255, 255, 255, 0.7); pointer-events: auto; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
.inv-slot-empty.add-slot:hover { transform: scale(1.05); box-shadow: inset 2px 2px 5px rgba(0, 0, 0, 0.15), inset -2px -2px 5px rgba(255, 255, 255, 0.9); }
.inv-rarity-common { background: linear-gradient(135deg, #2ecc71, #27ae60); color: white; }
.inv-rarity-rare { background: linear-gradient(135deg, #3498db, #2980b9); color: white; }
.inv-rarity-epic { background: linear-gradient(135deg, #9b59b6, #8e44ad); color: white; }
.inv-rarity-legendary { background: linear-gradient(135deg, #f1c40f, #f39c12); color: white; }
.inv-rarity-mythic { background: linear-gradient(135deg, #e74c3c, #c0392b); color: white; }
.inv-empty { grid-column: 1 / -1; text-align: center; color: #95a5a6; padding: 20px; font-style: italic; font-size: 1.2rem; }
.inv-item { position: relative; z-index: 2; width: 100%; height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.inv-icon { font-size: 2.2rem; filter: drop-shadow(0 4px 4px rgba(0, 0, 0, 0.15)); }
.inv-qty { position: absolute; top: -4px; right: -4px; background: #e74c3c; color: white; min-width: 20px; height: 20px; border-radius: 10px; padding: 0 4px; font-size: 0.75rem; font-weight: bold; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2); z-index: 20; border: 2px solid white; }
.inv-item-name { position: absolute; top: 125%; left: 50%; transform: translateX(-50%); font-size: 0.7rem; font-weight: 800; text-align: center; line-height: 1.1; color: #2c3e50; width: 140%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; background: transparent; text-shadow: 0 1px 3px rgba(255, 255, 255, 1); pointer-events: none; z-index: 10; }

/* Shop Tags */
.shop-price-tag { position: absolute !important; bottom: -8px !important; right: -8px !important; left: auto !important; transform: none !important; color: white; font-family: 'Nunito', sans-serif; font-size: 0.6rem; font-weight: 900; padding: 2px 6px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.4); box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2); z-index: 20; display: flex; align-items: center; justify-content: center; gap: 2px; transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275); white-space: nowrap; }
.tiny-donut { font-size: 0.6rem; transform: translateY(-1px); }
.inv-slot:hover .shop-price-tag { transform: scale(1.15) translateY(-2px) !important; box-shadow: 0 6px 15px rgba(0, 0, 0, 0.3) !important; }
.shop-discount-old { text-decoration: line-through; color: rgba(255, 255, 255, 0.6); font-size: 0.55rem; margin-right: 4px; font-weight: 900; transition: 0.2s; }
.inv-slot:hover .shop-discount-old { color: rgba(255, 255, 255, 0.9); }
.shop-badge-tag { position: absolute !important; top: -10px !important; right: -10px !important; background: linear-gradient(135deg, #ff9ff3, #f5576c); color: white; font-family: 'Nunito', sans-serif; font-size: 0.65rem; font-weight: 900; padding: 4px 12px; border-radius: 12px; box-shadow: 0 4px 12px rgba(245, 87, 108, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.4); z-index: 25; text-transform: uppercase; border: 1px solid rgba(255, 255, 255, 0.8); transform: rotate(12deg) !important; animation: pulseBadge 2.5s infinite; white-space: nowrap; }
@keyframes pulseBadge { 0%, 100% { transform: rotate(12deg) scale(1); } 50% { transform: rotate(12deg) scale(1.08); filter: brightness(1.1); } }
.badge-theme-fire { background: linear-gradient(to top, #ff416c, #ff4b2b) !important; box-shadow: 0 0 15px rgba(255, 75, 43, 0.6) !important; animation: fireFlicker 0.5s infinite alternate !important; border-color: #ffeb3b !important; color: #fff !important; }
.badge-theme-neon { background: #111 !important; color: #0ff !important; border: 1px solid #0ff !important; box-shadow: 0 0 10px #0ff, inset 0 0 5px #0ff !important; }
.badge-theme-gold { background: linear-gradient(135deg, #f6d365, #fda085) !important; color: #8c5a19 !important; border: 1px solid #fff !important; box-shadow: 0 4px 15px rgba(253, 160, 133, 0.5) !important; }
.badge-theme-toxic { background: linear-gradient(135deg, #00b09b, #96c93d) !important; border-color: #fff !important; }
@keyframes fireFlicker { 0% { transform: rotate(12deg) scale(1) !important; filter: brightness(1); } 100% { transform: rotate(12deg) scale(1.15) !important; filter: brightness(1.3); } }

/* Bank UI */
.bank-balance-card { background: rgba(255, 255, 255, 0.95); backdrop-filter: blur(12px); border-radius: 20px; border: 2px solid #f1c40f; padding: 10px 30px; box-shadow: 0 10px 25px rgba(241, 196, 15, 0.2), inset 0 2px 10px rgba(255, 255, 255, 1); display: inline-flex; flex-direction: column; align-items: center; margin-bottom: 15px; transform: rotate(-2deg); }
.bank-offers-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; row-gap: 20px; width: 100%; padding: 15px 5px; overflow-y: auto; touch-action: pan-y; overscroll-behavior: contain; }
@media (max-width: 600px) { .bank-offers-grid { grid-template-columns: repeat(2, 1fr); } }
.bank-card { position: relative; border-radius: 12px; padding: 6px 6px 8px 6px; box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08), inset 0 2px 8px rgba(255, 255, 255, 0.8); border: 2px solid transparent; cursor: pointer; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); display: flex; flex-direction: column; align-items: flex-start; margin-top: 10px; overflow: visible; }
.bank-card:hover { transform: translateY(-3px) scale(1.02); border-color: #f1c40f; box-shadow: 0 10px 25px rgba(241, 196, 15, 0.25), inset 0 2px 10px rgba(255, 255, 255, 1); z-index: 10; }
.bank-card-icon { position: absolute; top: -12px; right: -4px; font-size: 2rem; filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2)); transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); z-index: 5; }
.bank-card:hover .bank-card-icon { transform: scale(1.15) rotate(10deg); }
.bank-card-title { font-size: 0.75rem; font-weight: 900; color: #2c3e50; line-height: 1.1; margin-bottom: 2px; width: 75%; }
.bank-card-amount { font-size: 1rem; font-weight: 900; color: #f39c12; display: flex; align-items: center; gap: 2px; margin-bottom: 4px; text-shadow: 0 1px 1px rgba(255, 255, 255, 0.8); }
.bank-card-btn { background: linear-gradient(135deg, #2ecc71, #27ae60); color: white; padding: 3px 8px; border-radius: 8px; font-weight: 900; font-size: 0.65rem; align-self: flex-start; box-shadow: 0 4px 10px rgba(46, 204, 113, 0.3); border: 1px solid rgba(255, 255, 255, 0.5); transition: transform 0.2s; }
.bank-card .shop-badge-tag { right: auto !important; left: -8px !important; transform: rotate(-12deg) !important; }
@keyframes pulseBadgeBank { 0%, 100% { transform: rotate(-12deg) scale(1) !important; } 50% { transform: rotate(-12deg) scale(1.08) !important; filter: brightness(1.1); } }
.bank-card .shop-badge-tag { animation: pulseBadgeBank 2.5s infinite; }
.bank-card .badge-theme-fire { animation: fireFlickerBank 0.5s infinite alternate !important; }
@keyframes fireFlickerBank { 0% { transform: rotate(-12deg) scale(1) !important; filter: brightness(1); } 100% { transform: rotate(-12deg) scale(1.15) !important; filter: brightness(1.3); } }
.bank-card:hover .bank-card-btn { transform: scale(1.05); }
.bank-tier-1 { background: linear-gradient(135deg, #fdfbfb, #ebedee); border-color: #ddd; }
.bank-tier-2 { background: linear-gradient(135deg, #e0c3fc, #8ec5fc); border-color: #b3d4ff; }
.bank-tier-3 { background: linear-gradient(135deg, #ff9a9e, #fecfef); border-color: #ffb8c6; }
.bank-tier-4 { background: linear-gradient(135deg, #f6d365, #fda085); border-color: #fbd28b; }
.bank-tier-5 { background: linear-gradient(135deg, #2c3e50, #000000); border-color: #f1c40f; color: white; }
.bank-tier-5 .bank-card-title { color: white; text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5); }
.bank-tier-5 .bank-card-btn { background: linear-gradient(135deg, #f1c40f, #f39c12); box-shadow: 0 6px 15px rgba(241, 196, 15, 0.4); border-color: #fff; }

.marquee-container { width: 104%; margin-left: -2%; overflow: hidden; white-space: nowrap; background: linear-gradient(90deg, #f1c40f, #f39c12, #f1c40f); background-size: 200% 200%; color: white; padding: 8px 0; font-family: 'Nunito', sans-serif; font-weight: 900; font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase; box-shadow: 0 4px 15px rgba(241, 196, 15, 0.4); position: relative; z-index: 50; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2); animation: marqueeBg 5s linear infinite; }
@keyframes marqueeBg { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
.marquee-content { display: inline-block; padding-left: 100%; animation: marquee 20s linear infinite; }
@keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-100%); } }
.stripe-badge { display: flex; align-items: center; gap: 4px; color: #636e72; font-weight: bold; font-size: 0.75rem; font-family: 'Inter', sans-serif; }

/* Rich Tooltips */
.tt-container { width: 240px; text-align: left; position: relative; overflow: hidden; border-radius: 12px; }
.tt-header { display: flex; align-items: center; gap: 12px; padding: 15px; position: relative; z-index: 2; color: white; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2); overflow: hidden; }
.tt-header::before { content: ''; position: absolute; inset: 0; background: linear-gradient(45deg, transparent 40%, rgba(255, 255, 255, 0.8) 50%, transparent 60%); width: 200%; height: 100%; animation: shine 3s infinite linear; opacity: 0.5; }
@keyframes shine { from { transform: translateX(-100%); } to { transform: translateX(50%); } }
.tt-icon { font-size: 2.2rem; filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.2)); display: flex; align-items: center; justify-content: center; background: rgba(255, 255, 255, 0.2); width: 48px; height: 48px; border-radius: 12px; backdrop-filter: blur(4px); z-index: 1; }
.tt-icon img { width: 100%; height: 100%; object-fit: contain; border-radius: 8px; }
.tt-info { flex: 1; z-index: 1; }
.tt-name { font-weight: 900; font-size: 1.1rem; line-height: 1.1; margin-bottom: 4px; }
.tt-badge { font-size: 0.6rem; text-transform: uppercase; font-weight: 800; letter-spacing: 1px; background: rgba(0, 0, 0, 0.3); padding: 3px 8px; border-radius: 8px; display: inline-block; color: white; }
.tt-body { padding: 12px; background: white; position: relative; z-index: 2; margin: 0 4px 4px 4px; border-radius: 12px; box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05); }
.tt-quote { margin: 0; padding: 8px 10px; background: #f8f9fa; border-radius: 6px; border-left: 3px solid #ddd; color: #576574; font-size: 0.85rem; font-style: italic; line-height: 1.4; position: relative; z-index: 2;}
.tt-quote::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: var(--rarity-bg); box-shadow: 2px 0 8px rgba(0, 0, 0, 0.2); }

div[data-tippy-root] { z-index: 45000 !important; }
.tippy-box[data-theme~='custom-rarity'] { background: var(--rarity-bg); color: white; box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); border: 1px solid rgba(255, 255, 255, 0.4); font-family: 'Nunito', sans-serif; border-radius: 16px; overflow: hidden; }
.tippy-box[data-theme~='custom-rarity'] > .tippy-content { padding: 0; }
.tippy-box[data-theme~='custom-rarity'][data-placement^='top'] > .tippy-arrow::before { border-top-color: var(--rarity-color); }
.tippy-box[data-theme~='custom-rarity'][data-placement^='bottom'] > .tippy-arrow::before { border-bottom-color: var(--rarity-color); }
.tippy-box[data-theme~='custom-rarity'][data-placement^='left'] > .tippy-arrow::before { border-left-color: var(--rarity-color); }
.tippy-box[data-theme~='custom-rarity'][data-placement^='right'] > .tippy-arrow::before { border-right-color: var(--rarity-color); }
`;
document.head.appendChild(styleEl);

// --- MASTER CATALOG ---
export const MASTER_CATALOG = {
    1: { id: 1, name: 'Golden Key', icon: '🔑', rarity: 'epic', price: 500, desc: 'Unlocks mystery boxes.', type: 'item', badge: 'HOT', badgeTheme: 'fire' },
    2: { id: 2, name: 'Speed Potion', icon: '⚡', rarity: 'rare', price: 100, desc: 'Double movement speed.', type: 'item', effect: { type: 'speed', value: 2.5, duration: 10000 } },
    3: { id: 3, name: 'Mega Shroom', icon: '🍄', rarity: 'legendary', price: 100, desc: 'Become GIANT!', type: 'item', effect: { type: 'grow', value: 3.0, duration: 15000 } },
    4: { id: 4, name: 'Phoenix Feather', icon: '🔥', rarity: 'mythic', price: 1000, desc: 'A very warm feather.', type: 'item' },
    104: { id: 104, stringId: 'personal_notes', title: 'My Diary', icon: '🔒', rarity: 'rare', type: 'book', price: 1500, desc: 'Your private thoughts and logs.' },
    201: { id: 201, name: 'Holo Skull', icon: '💀', rarity: 'rare', type: 'sticker', variant: 'sticker-holo', price: 150, desc: 'Spooky holo effect.' },
    202: { id: 202, name: 'Glitch Heart', icon: '❤️', rarity: 'epic', type: 'sticker', variant: 'sticker-glitch', price: 300, desc: 'Cyberpunk love.', badge: 'NEW', badgeTheme: 'neon' },
    203: { id: 203, name: 'Crown', icon: '👑', rarity: 'legendary', type: 'sticker', variant: 'sticker-die-cut', price: 500, desc: 'For the king.' },
    301: { id: 301, name: 'Galactic Void', type: 'cover_theme', icon: '🌌', rarity: 'mythic', price: 5000, desc: 'A portal to the stars.', badge: 'MAGIC', badgeTheme: 'neon', themeData: { color: '#000000', color2: '#2c3e50', gradType: 'radial', patternType: 'emoji', patternContent: '⭐,✨', openingArtifacts: ['🛸', '⭐', '☄️', '✨'], frameSticker: '✨' } },
    302: { id: 302, name: 'Inferno Base', type: 'cover_theme', icon: '🔥', rarity: 'epic', price: 2000, desc: 'Burn baby burn.', themeData: { color: '#e74c3c', color2: '#f39c12', gradType: 'linear', patternType: 'emoji', patternContent: '🔥,💥', openingArtifacts: ['🔥', '🧨', '💥'], frameSticker: '🔥' } },
    401: { id: 401, name: 'Neon UFO', icon: '🛸', rarity: 'epic', type: 'rocket', price: 1500, desc: 'Fly in style.' },
    402: { id: 402, name: 'Comet', icon: '☄️', rarity: 'legendary', type: 'rocket', price: 2500, desc: 'Leave a trail of fire.' },
    403: { id: 403, name: 'Ocean World', icon: '🌊', rarity: 'rare', type: 'planet_texture', contentUrl: 'https://i.pinimg.com/736x/8e/58/b7/8e58b73f8a440e2b9c70bc706dbfdb42.jpg', price: 1000, desc: 'A watery planet texture.' },
    404: { id: 404, name: 'Lava Planet', icon: '🌋', rarity: 'epic', type: 'planet_texture', contentUrl: 'https://i.pinimg.com/736x/80/cb/5c/80cb5cb39a1f26f212269a8b111116c4.jpg', price: 2000, desc: 'A fiery planet texture.', badge: 'HOT', badgeTheme: 'fire' },
    405: { id: 405, name: 'Name Ticket', icon: '🎫', rarity: 'rare', type: 'rename_ticket', price: 500, desc: 'Rename your cosmic space.' },
    406: { id: 406, name: 'Magic Carpet', icon: '✨', rarity: 'epic', type: 'rocket', price: 1200, desc: 'A soaring magic carpet skin for your ship.', img: 'https://cdn-icons-png.flaticon.com/512/3282/3282869.png', trail: 'rainbow' },
    407: { id: 407, name: 'Pixel Glider', icon: '👾', rarity: 'rare', type: 'rocket', price: 800, desc: 'Retro 8-bit space glider.', img: 'https://cdn-icons-png.flaticon.com/512/8046/8046101.png', trail: '#2ecc71' },
    408: { id: 408, name: 'Fire Note', icon: '🔥', rarity: 'legendary', type: 'rocket', price: 3000, desc: 'A burning ship.', img: 'https://cdn-icons-png.flaticon.com/512/2618/2618290.png', trail: '#e74c3c' },

    901: { id: 901, type: 'rocket', name: 'UFO Saucer', icon: '🛸', desc: 'A classic flying saucer with a neon green trail.', price: 150, rarity: 'rare', trail: '#2ecc71', img: 'https://cdn-icons-png.flaticon.com/512/106/106316.png' },
    902: { id: 902, type: 'rocket', name: 'Nyan Cruiser', icon: '🐱', desc: 'Leave a trail of rainbows!', price: 500, rarity: 'legendary', trail: 'rainbow', img: 'https://cdn-icons-png.flaticon.com/512/1864/1864470.png' },
    903: { id: 903, type: 'rocket', name: 'Dark Star', icon: '🌌', desc: 'Stealth ship with purple plasma.', price: 300, rarity: 'epic', trail: '#9b59b6', img: 'https://cdn-icons-png.flaticon.com/512/3204/3204735.png' },

    // Paper Backgrounds
    1001: { id: 1001, type: 'lobby_bg', name: 'Classic Paper', icon: './res/paper/paper1.png', desc: 'A classic notebook paper background.', price: 50, rarity: 'common' },
    1002: { id: 1002, type: 'lobby_bg', name: 'Vintage Paper', icon: './res/paper/paper2.jpg', desc: 'Aged paper for that nostalgic feel.', price: 100, rarity: 'rare' },
    1003: { id: 1003, type: 'lobby_bg', name: 'Dark Paper', icon: './res/paper/paper3.jpg', desc: 'Dark mode paper background.', price: 150, rarity: 'epic' },
    1004: { id: 1004, type: 'lobby_bg', name: 'Magic Paper', icon: './res/paper/paper4.jpg', desc: 'A sparkling magical parchment.', price: 250, rarity: 'legendary' },
    1005: { id: 1005, type: 'lobby_bg', name: 'Love Letter', icon: './res/paper/paper5.jpg', desc: 'Romantic paper with soft edges.', price: 200, rarity: 'epic' },
    1006: { id: 1006, type: 'lobby_bg', name: 'Notebook Grid', icon: './res/paper/paper6.jpg', desc: 'Classic math grid paper.', price: 50, rarity: 'common' }
};

export const donutPackages = [
    { id: 'pkg_starter', name: 'Starter Kit', amount: 250, price: '1.99', icon: '🧁', tier: 1 },
    { id: 'pkg_small', name: 'Snack Pack', amount: 500, price: '4.99', icon: '🍩', tier: 2 },
    { id: 'pkg_med', name: 'Baker\'s Dozen', amount: 1500, price: '9.99', icon: '🛍️', badge: 'POPULAR', badgeTheme: 'neon', tier: 3 },
    { id: 'pkg_large', name: 'Sugar Rush', amount: 4000, price: '19.99', icon: '🚀', bestValue: true, badge: 'BEST VALUE', badgeTheme: 'fire', tier: 4 },
    { id: 'pkg_whale', name: 'Emporium Vault', amount: 10000, price: '39.99', icon: '💎', badge: 'WHALE', badgeTheme: 'gold', tier: 5 },
    { id: 'pkg_god', name: 'Infinite Box', amount: 50000, price: '99.99', icon: '🌌', badge: 'GOD TIER', badgeTheme: 'toxic', tier: 5 }
];

export const shopCatalog = {
    items: [MASTER_CATALOG[1], MASTER_CATALOG[2], { ...MASTER_CATALOG[3], oldPrice: 200, badge: '-50%', badgeTheme: 'toxic' }, MASTER_CATALOG[4]],
    books: [MASTER_CATALOG[104]],
    crafts: [MASTER_CATALOG[201], MASTER_CATALOG[202], MASTER_CATALOG[203], MASTER_CATALOG[1001], MASTER_CATALOG[1002], MASTER_CATALOG[1003], MASTER_CATALOG[1004], MASTER_CATALOG[1005], MASTER_CATALOG[1006]],
    covers: [MASTER_CATALOG[301], MASTER_CATALOG[302]],
    space: [MASTER_CATALOG[403], MASTER_CATALOG[404], MASTER_CATALOG[405]],
    skins: [MASTER_CATALOG[401], MASTER_CATALOG[402], MASTER_CATALOG[406], MASTER_CATALOG[407], MASTER_CATALOG[408], MASTER_CATALOG[901], MASTER_CATALOG[902], MASTER_CATALOG[903]]
};

export default {
    name: 'InventoryShop',
    props: {
        mode: { type: String, default: 'inventory' },
        category: { type: String, default: 'items' },
        balance: { type: Number, default: 0 },
        inventory: { type: Object, default: () => ({ pages: [], items: [], rewards: [], covers: [], books: [], crafts: [], space: [], skins: [] }) }
    },
    emits: ['buy-item', 'interact', 'drag-start', 'close', 'buy-donuts', 'open-shop'],
    setup(props, { emit }) {
        const mode = computed(() => props.mode);
        const category = computed(() => props.category);
        const donuts = computed(() => props.balance);
        const userInventory = computed(() => props.inventory);

        const CURRENCY_ICON = '🍩';
        const flashSaleTime = ref("23:59:59");
        const myDonutsCard = ref(null);

        // Visual States
        const highlightedItem = ref(null);
        const pulsingGold = ref(false);
        const draggable = computed(() => mode.value === 'inventory');

        // UI State
        const activeTab = ref('pages');
        const searchQuery = ref('');
        const showClose = computed(() => mode.value === 'inventory');
        const showTabs = computed(() => mode.value === 'inventory');
        const showSearch = computed(() => mode.value === 'inventory');
        const showEmptySlots = computed(() => mode.value === 'inventory');
        const searchPlaceholder = 'Search...';
        const emptyMessage = computed(() => mode.value === 'shop' ? 'Sold out! Check back later.' : 'No items found in this pocket.');

        const title = computed(() => {
            if (mode.value === 'shop') {
                const catMap = {
                    items: 'Magic Items',
                    books: 'Rare Books',
                    crafts: 'Arts & Crafts',
                    covers: 'Magic Covers',
                    space: 'Cosmic Gear',
                    skins: 'Rocket Skins'
                };
                return catMap[category.value] || 'Magic Items';
            }
            return 'Inventory';
        });

        const icon = computed(() => mode.value === 'shop' ? '🎒' : '📦');

        const tabs = [
            { id: 'pages', label: 'Pages', icon: '📄', rot: 15, bg: 'linear-gradient(to bottom, #dff9fb, #fdfbf7)' },
            { id: 'items', label: 'Items', icon: '🎒', rot: -15, bg: 'linear-gradient(to bottom, #f1f8e9, #fdfbf7)' },
            { id: 'crafts', label: 'Crafts', icon: '✂️', rot: 30, bg: 'linear-gradient(to bottom, #ff9ff3, #fdfbf7)' },
            { id: 'rewards', label: 'Rewards', icon: '🎁', rot: -30, bg: 'linear-gradient(to bottom, #fff3e0, #fdfbf7)' },
            { id: 'covers', label: 'Covers', icon: '🌌', rot: -15, bg: 'linear-gradient(to bottom, #d1c4e9, #fdfbf7)' },
            { id: 'space', label: 'Space', icon: '🪐', rot: 45, bg: 'linear-gradient(to bottom, #192a56, #fdfbf7)' },
            { id: 'skins', label: 'Skins', icon: '🚀', rot: -20, bg: 'linear-gradient(to bottom, #ff9ff3, #fdfbf7)' }
        ];

        const invContainerRef = ref(null);
        const invScrollTop = ref(0);
        const invContainerHeight = ref(600);
        const windowWidth = ref(window.innerWidth);

        const onScroll = (e) => {
            invScrollTop.value = e.target.scrollTop;
            invContainerHeight.value = e.target.clientHeight;
        };

        const activeItemsList = computed(() => {
            let list = [];
            if (mode.value === 'shop') {
                list = shopCatalog[category.value] || [];
            } else {
                list = userInventory.value[activeTab.value] || [];
            }

            if (searchQuery.value) {
                const q = searchQuery.value.toLowerCase();
                list = list.filter(i => (i.title || i.name).toLowerCase().includes(q));
            }

            if (activeTab.value === 'crafts' || (mode.value === 'shop' && category.value === 'crafts')) {
                const stickers = list.filter(i => i.type === 'sticker');
                const papers = list.filter(i => i.type === 'lobby_bg');

                let grouped = [];
                if (stickers.length) grouped.push({ id: 'hdr-stickers', isHeader: true, label: 'Stickers 🌟' }, ...stickers);
                if (papers.length) grouped.push({ id: 'hdr-papers', isHeader: true, label: 'Papers 📝' }, ...papers);

                return grouped;
            }

            return list;
        });

        const virtualInv = computed(() => {
            const list = activeItemsList.value;
            if (list.length < 20) return { items: list, padTop: 0, padBottom: 0 };
            const itemHeight = 110;
            const cols = windowWidth.value < 600 ? 4 : 5;
            const startRow = Math.max(0, Math.floor(invScrollTop.value / itemHeight) - 2);
            const visibleRows = Math.ceil(invContainerHeight.value / itemHeight) + 4;
            let startIdx = startRow * cols;
            let endIdx = startIdx + (visibleRows * cols);
            if (startIdx > list.length) startIdx = list.length;
            if (endIdx > list.length) endIdx = list.length;
            const items = list.slice(startIdx, endIdx);
            const padTop = Math.floor(startIdx / cols) * itemHeight;
            const padBottom = Math.floor((list.length - endIdx) / cols) * itemHeight;
            return { items, padTop, padBottom };
        });

        const onDragStart = (e, item) => {
            if (activeTab.value !== 'pages') return;
            e.dataTransfer.effectAllowed = 'copy';
            e.dataTransfer.setData('application/json', JSON.stringify(item));
            emit('drag-start', e, JSON.parse(JSON.stringify(item)));
        };

        const handleItemClick = (item) => {
            if (mode.value === 'shop') {
                emit('buy-item', JSON.parse(JSON.stringify(item)));
            } else {
                emit('interact', JSON.parse(JSON.stringify(item)));
            }
        };

        const animateDonutsHover = () => {
            if (myDonutsCard.value && window.gsap) window.gsap.to(myDonutsCard.value, { scale: 1.05, rotation: 2, duration: 0.3, ease: 'back.out(2)' });
        };
        const animateDonutsLeave = () => {
            if (myDonutsCard.value && window.gsap) window.gsap.to(myDonutsCard.value, { scale: 1, rotation: -2, duration: 0.3, ease: 'power2.out' });
        };

        onMounted(() => {
            // Rich Tooltip Init for ANY items generated here or in chat
            setTimeout(() => {
                if (window.tippy) {
                    const tippyFunc = window.tippy.delegate || window.tippy;
                    tippyFunc('body', {
                        target: '.inv-slot, .chat-item-slot',
                        theme: 'custom-rarity',
                        placement: 'auto',
                        allowHTML: true,
                        interactive: true,
                        arrow: true,
                        delay: [50, 0],
                        appendTo: () => document.body,
                        onMount(instance) {
                            const icon = instance.reference.getAttribute('data-icon') || '✨';
                            setTimeout(() => {
                                const ttHeader = instance.popper.querySelector('.tt-header');
                                if (ttHeader && window.updatePattern) {
                                    window.updatePattern(ttHeader, { value: { icon: icon, rot: 30, opacity: 0.15, size: 50 } });
                                    ttHeader.classList.add('active');
                                }
                            }, 10);
                        },
                        onShow(instance) {
                            const rarity = instance.reference.getAttribute('data-rarity') || 'common';
                            const gradients = {
                                common: 'linear-gradient(135deg, #2ecc71, #27ae60)',
                                rare: 'linear-gradient(135deg, #3498db, #2980b9)',
                                epic: 'linear-gradient(135deg, #9b59b6, #8e44ad)',
                                legendary: 'linear-gradient(135deg, #f1c40f, #f39c12)',
                                mythic: 'linear-gradient(135deg, #e74c3c, #c0392b)'
                            };
                            const colors = {
                                common: '#27ae60', rare: '#2980b9', epic: '#8e44ad', legendary: '#f39c12', mythic: '#c0392b'
                            };
                            instance.popper.style.setProperty('--rarity-bg', gradients[rarity] || gradients.common);
                            instance.popper.style.setProperty('--rarity-color', colors[rarity] || colors.common);
                        },
                        content(ref) {
                            const name = ref.getAttribute('data-name') || 'Unknown Item';
                            const icon = ref.getAttribute('data-icon') || '❓';
                            const desc = ref.getAttribute('data-desc') || 'No description available.';
                            const rarity = ref.getAttribute('data-rarity') || 'common';
                            const price = ref.getAttribute('data-price');
                            const oldPrice = ref.getAttribute('data-old-price');

                            let priceHtml = '';
                            if (price && price !== "undefined" && price !== "null") {
                                priceHtml = `<div style="margin-top: 10px; font-weight: 900; color: #f39c12; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 1.1rem; background: rgba(241,196,15,0.1); padding: 6px; border-radius: 8px;">
                                ${oldPrice && oldPrice !== "undefined" && oldPrice !== "null" ? `<span style="text-decoration: line-through; color: #e74c3c; font-size: 0.8rem; margin-right: 4px;">🍩${oldPrice}</span>` : ''}
                                🍩 ${price}
                               </div>`;
                            }

                            return `
                        <div class="tt-container">
                            <div class="tt-header">
                                <div class="tt-icon">${icon.startsWith('http') ? '<img src="' + icon + '">' : icon}</div>
                                <div class="tt-info">
                                    <div class="tt-name">${name}</div>
                                    <div class="tt-badge">${rarity}</div>
                                </div>
                            </div>
                            <div class="tt-body">
                                <blockquote class="tt-quote">
                                    ${desc}
                                </blockquote>
                                ${priceHtml}
                            </div>
                        </div>
                    `;
                        }
                    });
                }
            }, 1000);

            // Sale countdown logic
            if (mode.value === 'bank') {
                const endTime = new Date().getTime() + 24 * 60 * 60 * 1000;
                setInterval(() => {
                    const now = new Date().getTime();
                    const distance = endTime - now;
                    if (distance < 0) return;
                    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
                    const s = Math.floor((distance % (1000 * 60)) / 1000);
                    flashSaleTime.value = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
                }, 1000);
            }

            window.addEventListener("resize", () => { windowWidth.value = window.innerWidth; });
        });

        return {
            mode, category, donuts, CURRENCY_ICON, flashSaleTime,
            donutPackages, myDonutsCard, animateDonutsHover, animateDonutsLeave,
            activeTab, tabs, searchQuery, showClose, showTabs, showSearch, showEmptySlots,
            searchPlaceholder, emptyMessage, title, icon, virtualInv, invContainerRef, onScroll,
            highlightedItem, pulsingGold, draggable, handleItemClick, onDragStart
        };
    },
    template: `
    <div class="w-full h-full relative">

        <!-- BANK MODE -->
        <div v-if="mode === 'bank'" class="w-full h-full flex flex-col items-center pointer-events-auto bg-gradient-to-b from-[#fdfbf7] to-[#f4f1ea]" @click.stop>
            <div class="marquee-container shadow-md">
                <div class="marquee-content">✨ BACK TO SCHOOL SALE! GET EXTRA DONUTS ON THE SUGAR RUSH PACK! ✨ NEW NOTEBOOKS AVAILABLE! ✨ VISIT THE EMPORIUM FOR EPIC STICKERS! ✨</div>
            </div>
            <div class="p-6 flex flex-col items-center w-full h-full flex-1 overflow-hidden">
                <h2 class="text-3xl font-bold text-gray-800 mb-2 mt-2 font-handwritten" style="text-shadow: 2px 2px 0px rgba(0,0,0,0.1);">BUY SOME DONUTS</h2>

                <div class="bank-balance-card die-cut relative cursor-pointer" ref="myDonutsCard"
                    @mouseenter="animateDonutsHover" @mouseleave="animateDonutsLeave"
                    v-pixelize="{ url: 'https://i.pinimg.com/736x/51/81/3d/51813de31dbeffa785362b2181c3a770.jpg', amount: 18 }"
                    style="background: transparent; border: 4px solid white; border-radius: 24px; padding: 15px 40px; margin-bottom: 15px; overflow: visible;">
                    <div class="absolute -top-6 -left-6 text-6xl drop-shadow-xl z-20" style="animation: floatDonut 3s infinite ease-in-out;">🍩</div>
                    <div class="text-xs font-bold text-white text-center uppercase tracking-widest mb-1 drop-shadow-sm relative z-10">MY DONUTS</div>
                    <div class="text-4xl font-black text-white flex items-center justify-center gap-2 drop-shadow-md relative z-10">{{ donuts }}</div>
                </div>

                <div class="w-full max-w-sm bg-red-100 border border-red-300 text-red-700 rounded-xl p-2 mb-3 flex items-center justify-between shadow-inner">
                    <div class="flex items-center gap-2 font-bold text-xs uppercase"><span class="text-lg">⏳</span> Flash Sale Ends In:</div>
                    <div class="font-mono font-black text-sm bg-white px-2 py-1 rounded shadow-sm">{{ flashSaleTime }}</div>
                </div>

                <div class="bank-offers-grid w-full flex-1">
                    <div v-for="pkg in donutPackages" :key="pkg.id" class="bank-card" :class="'bank-tier-' + (pkg.tier || 1)" @click="$emit('buy-donuts', pkg)">
                        <div class="bank-card-icon">{{ pkg.icon }}</div>
                        <div class="bank-card-title">{{ pkg.name }}</div>
                        <div class="bank-card-amount">{{ pkg.amount }} <span v-html="CURRENCY_ICON" style="font-size: 1.2rem;"></span></div>
                        <div class="bank-card-btn">\${{ pkg.price }}</div>
                        <div v-if="pkg.badge" class="shop-badge-tag" :class="pkg.badgeTheme ? 'badge-theme-' + pkg.badgeTheme : ''">{{ pkg.badge }}</div>
                    </div>
                </div>

                <div class="mt-2 stripe-badge pb-2">
                    <svg width="24" height="10" viewBox="0 0 60 25" fill="#6772E5"><path d="M59.64 14.28h-8.06c.19 1.93 1.6 3.06 3.54 3.06 1.66 0 2.95-.73 3.78-2.14l2.11 1.25c-1.32 2.15-3.64 3.42-6.08 3.42-3.86 0-6.66-2.85-6.66-7.05 0-4.08 2.62-7.22 6.42-7.22 3.86 0 6.2 3.03 6.2 7.15 0 .61-.06 1.15-.15 1.53zm-3.04-1.93c-.11-1.74-1.28-2.92-3.01-2.92-1.7 0-2.98 1.15-3.23 2.92h6.24zM47.01 19.53V5.98l-3.33.7v12.85h3.33zm-1.66-14.73c1.13 0 2.05-.9 2.05-2.03 0-1.14-.91-2.04-2.05-2.04-1.12 0-2.03.9-2.03 2.04 0 1.13.91 2.03 2.03 2.03zM38.86 19.86c-4.23 0-7.06-2.92-7.06-7.03 0-4.14 2.82-7.06 7.06-7.06 3.12 0 5.48 1.83 6.43 4.6l-2.97 1.16c-.51-1.48-1.78-2.58-3.46-2.58-2.22 0-3.76 1.63-3.76 3.88 0 2.22 1.54 3.85 3.76 3.85 1.7 0 2.97-1.1 3.48-2.6l2.96 1.16c-.95 2.78-3.3 4.62-6.44 4.62zM27.24 19.53V5.98l-3.32.7v12.85h3.32zm-1.66-14.73c1.13 0 2.04-.9 2.04-2.03 0-1.14-.91-2.04-2.04-2.04-1.13 0-2.04.9-2.04 2.04 0 1.13.91 2.03 2.04 2.03zM18.8 5.76c-1.34 0-2.48.56-3.1 1.48V6.15h-3.23v13.38h3.23v-7.1c0-2.3 1.34-3.56 2.94-3.56.52 0 1.05.08 1.45.24v-3.2c-.37-.1-.85-.15-1.29-.15zM8.34 10.66c0-1.07.93-1.6 2.4-1.6 1.3 0 2.64.44 3.57 1.2l1.37-2.38A7.8 7.8 0 0 0 10.82 6c-3.13 0-5.64 1.64-5.64 4.6 0 5.06 6.8 4.25 6.8 6.55 0 1.2-1.1 1.76-2.62 1.76-1.57 0-3.18-.62-4.22-1.55l-1.5 2.44A8.04 8.04 0 0 0 8.1 21.6c3.22 0 6.03-1.55 6.03-4.8 0-5.26-6.8-4.48-6.8-6.7z"/></svg> Secured by Stripe
                </div>
            </div>
        </div>

        <!-- INVENTORY / SHOP MODE -->
        <div v-else class="inventory-layout pointer-events-auto" @click.stop>
            <div v-if="showClose" class="inv-close-fold" @click.stop="$emit('close')" title="Close">
                <div class="inv-close-fold-inner"></div>
                <span>✖</span>
            </div>

            <div class="inv-header" :style="!showTabs ? 'padding-left: 0px;' : (showClose ? 'padding-left: 45px;' : '')">
                <div style="display: flex; align-items: center; gap: 10px;">
                    <div class="inv-title"><span v-if="icon">{{ icon }}</span> {{ title }}</div>
                </div>
                <div class="inv-gold" :class="{'avatar-pulse': pulsingGold}"><span v-html="CURRENCY_ICON"></span> {{ donuts }}</div>
            </div>

            <div v-if="showTabs" class="inv-tabs">
                <div v-for="tab in tabs" :key="tab.id" class="inv-tab" :class="[activeTab === tab.id ? 'active' : '', 'tab-' + tab.id]" @click="activeTab = tab.id" v-patternize="{ icon: tab.icon, rot: tab.rot, opacity: 0.15 }" :style="{ background: activeTab === tab.id ? '#fff' : tab.bg }">{{ tab.label }}</div>
            </div>

            <input v-if="showSearch" v-model="searchQuery" :placeholder="searchPlaceholder" class="inv-search-bar">

            <div class="inv-grid-container relative" ref="invContainerRef" @scroll="onScroll" :style="!showTabs ? 'margin-top: 10px;' : ''">
                <div :style="{ height: virtualInv.padTop + 'px', width: '100%' }"></div>
                <div class="inv-grid" :style="!showTabs ? 'padding-top: 10px;' : ''">
                    <template v-for="item in virtualInv.items" :key="item.id">
                        <div v-if="item.isHeader" class="inv-category-divider">
                            <span>{{ item.label }}</span>
                        </div>
                        <div v-else class="inv-slot" :class="['inv-rarity-' + (item.rarity || 'common'), {'highlight-pulse': highlightedItem === item.id}]" :data-name="item.name || item.title" :data-icon="item.icon" :data-desc="item.desc || 'A useful item.'" :data-rarity="item.rarity || 'common'" :data-price="item.price" :data-old-price="item.oldPrice" :draggable="draggable" @dragstart="onDragStart($event, item)" @click="handleItemClick(item)" @touchstart.passive="handleItemClick(item)" v-patternize="{ icon: item.icon, rot: 45, opacity: 0.15 }">
                            <div class="inv-item">
                                <div class="inv-icon"><img v-if="item.icon && (item.icon.startsWith('http') || item.icon.startsWith('./'))" :src="item.icon" style="width:100%;height:100%;object-fit:contain;" /><span v-else>{{ item.icon }}</span></div>
                                <div class="inv-qty" v-if="item.count && item.count > 1">{{item.count}}</div>
                                <div class="inv-item-name" :class="mode === 'shop' ? 'text-shadow-sm' : ''">{{ item.name || item.title }}</div>
                            </div>

                            <div v-if="mode === 'shop'" class="shop-price-tag" :class="'inv-rarity-' + (item.rarity || 'common')">
                                <span v-if="item.oldPrice" class="shop-discount-old" v-html="CURRENCY_ICON + item.oldPrice"></span>
                                <span v-html="CURRENCY_ICON" class="tiny-donut drop-shadow-md"></span> <span class="drop-shadow-md">{{ item.price }}</span>
                            </div>

                            <div v-if="mode === 'shop' && item.badge" class="shop-badge-tag" :class="item.badgeTheme ? 'badge-theme-' + item.badgeTheme : ''">{{ item.badge }}</div>
                        </div>
                    </template>

                    <div v-if="showEmptySlots" v-for="n in 10" :key="'empty-'+n" class="inv-slot-empty" :class="{'add-slot': n === 1}" @click="n === 1 ? $emit('open-shop') : null" :style="n === 1 ? 'cursor: pointer;' : ''">
                        <div v-if="n === 1" style="font-size: 2.5rem; color: rgba(0,0,0,0.15); font-weight: bold; filter: drop-shadow(1px 1px 0px rgba(255,255,255,0.6)); line-height: 1;">+</div>
                    </div>
                </div>
                <div :style="{ height: virtualInv.padBottom + 'px', width: '100%' }"></div>
                <div v-if="virtualInv.items.length === 0" class="inv-empty">{{ emptyMessage }}</div>
            </div>
        </div>
    </div>
    `
};