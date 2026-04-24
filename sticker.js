// sticker.js

const stickerCSS = `
/* --- STICKER NOTCH & DND SYSTEM --- */
.sticker-notch-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 0;
  z-index: 10001;
  display: flex;
  justify-content: center;
  overflow: visible;
  pointer-events: none;
}

.sticker-notch {
  background: linear-gradient(135deg, #ff9ff3, #feca57, #ff6b6b, #48dbfb);
  color: white;
  padding: 10px 20px;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  transform: translateY(-120%);
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  display: flex;
  gap: 15px;
  align-items: center;
  pointer-events: auto;
  border: 4px solid white;
  border-top: none;
}

body.sticker-dragging {
  user-select: none;
  -webkit-user-select: none;
  cursor: grabbing;
  overflow: hidden;
  touch-action: none;
}

.sticker-notch.active {
  transform: translateY(0);
}

.sticker-notch-item {
  font-size: 3.5rem;
  cursor: grab;
  filter: drop-shadow(0 4px 4px rgba(0, 0, 0, 0.3));
  transition: transform 0.2s;
}

.sticker-notch-item:hover {
  transform: scale(1.1);
}

.sticker-notch-item:active {
  cursor: grabbing;
  transform: scale(0.95);
}

.sticker-notch-close {
  width: 30px;
  height: 30px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-weight: bold;
  transition: 0.2s;
}

.sticker-notch-close:hover {
  background: #e74c3c;
}

.sticker-ghost {
  position: fixed;
  font-size: 3.5rem;
  pointer-events: none;
  z-index: 10005;
  transform: translate(-50%, -50%);
  opacity: 0.9;
  filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4));
  transition: color 0.2s, filter 0.2s;
}

.sticker-ghost.valid {
  color: #2ecc71;
  filter: drop-shadow(0 0 15px rgba(46, 204, 113, 0.8));
}

.sticker-ghost.invalid {
  color: #e74c3c;
  filter: drop-shadow(0 0 15px rgba(231, 76, 60, 0.8));
  opacity: 0.7;
}

.sticker-target {
  transition: box-shadow 0.2s, background-color 0.2s;
  position: relative;
}

.sticker-target.target-active {
  box-shadow: 0 0 0 4px #2ecc71, 0 0 20px rgba(46, 204, 113, 0.5) !important;
  background-color: rgba(46, 204, 113, 0.1) !important;
  z-index: 10000 !important;
}

.placed-sticker {
  position: absolute;
  cursor: pointer;
  user-select: none;
  transform: translate(-50%, -50%);
  z-index: 100;
  touch-action: none;
  overflow: visible;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 80px;
  height: 80px;
  line-height: 1;
}

.placed-sticker.editing {
  z-index: 100;
  filter: drop-shadow(0 0 10px #f1c40f);
  cursor: grab;
  animation: shake 0.3s infinite;
}

.sticker-die-cut {
  filter: drop-shadow(0 6px 8px rgba(0, 0, 0, 0.2));
  text-shadow: 
    -3px -3px 0 #fff, 0 -3px 0 #fff, 3px -3px 0 #fff,
    3px 0 0 #fff, 3px 3px 0 #fff, 0 3px 0 #fff,
    -3px 3px 0 #fff, -3px 0 0 #fff,
    -2px -2px 0 #fff, 2px -2px 0 #fff, 2px 2px 0 #fff, -2px 2px 0 #fff;
}

.sticker-die-cut img {
  filter: drop-shadow(0 0 0 4px white);
}

.sticker-holo {
  opacity: 0.9;
  animation: holoShimmer 3s infinite linear;
}

@keyframes holoShimmer {
  0% { filter: hue-rotate(0deg) drop-shadow(0 2px 5px rgba(255, 255, 255, 0.5)); }
  50% { filter: hue-rotate(180deg) drop-shadow(0 2px 10px rgba(255, 255, 255, 0.8)); }
  100% { filter: hue-rotate(360deg) drop-shadow(0 2px 5px rgba(255, 255, 255, 0.5)); }
}

.sticker-glitch {
  animation: glitch-anim 2s infinite;
}

@keyframes glitch-anim {
  0% { transform: translate(-50%, -50%) skew(0deg); }
  20% { transform: translate(-55%, -50%) skew(-10deg); filter: hue-rotate(90deg); }
  21% { transform: translate(-50%, -50%) skew(0deg); filter: none; }
  100% { transform: translate(-50%, -50%) skew(0deg); }
}

.placed-sticker.editing:active {
  cursor: grabbing;
}

@keyframes shake {
  0% { transform: translate(-50%, -50%) rotate(-2deg); }
  50% { transform: translate(-50%, -50%) rotate(2deg); }
  100% { transform: translate(-50%, -50%) rotate(-2deg); }
}

.shake-inner {
  animation: shake-inner 0.3s ease-in-out infinite;
  transform-origin: center;
  display: block;
}

@keyframes shake-inner {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-5deg) scale(1.05); }
  75% { transform: rotate(5deg) scale(1.05); }
}

.sticker-remove-btn {
  position: absolute;
  top: -15px;
  right: -15px;
  width: 24px;
  height: 24px;
  background: #e74c3c;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
  border: 2px solid white;
  pointer-events: auto;
  z-index: 50;
}
`;

if (!document.getElementById('sticker-css')) {
    const style = document.createElement('style');
    style.id = 'sticker-css';
    style.textContent = stickerCSS;
    document.head.appendChild(style);
}

// Global Sticker Animation
window.runStickerPop = (container, config = {}) => {
    if (!container) return;
    const inner = container.querySelector('img') || container.querySelector('span') || container;

    if (config.sound) {
        const audio = new Audio(config.sound);
        audio.volume = 0.6;
        audio.play().catch(e => console.log("Audio play blocked", e));
    } else {
        try {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) {
                const ctx = new Ctx();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                const now = ctx.currentTime;
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.exponentialRampToValueAtTime(100, now + 0.1);
                gain.gain.setValueAtTime(0.3, now);
                gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now);
                osc.stop(now + 0.15);
            }
        } catch (e) { console.error("Synth error", e); }
    }

    let animVars = { scale: 1, rotation: 0, duration: 0.4, ease: "elastic.out(1.2, 0.5)", clearProps: "scale,rotation" };
    if (config.anim) Object.assign(animVars, config.anim);

    if (inner && window.gsap) {
        window.gsap.fromTo(inner, { scale: 0.8, rotation: -15 }, animVars);
    }

    let text = "";
    if (config.text) {
        text = Array.isArray(config.text) ? config.text[Math.floor(Math.random() * config.text.length)] : config.text;
    } else {
        const phrases = ["Boing!", "Pop!", "Cool!", "Stick!", "Yeah!", "Wow!", "Nice!", "Rad!", "Super!"];
        text = phrases[Math.floor(Math.random() * phrases.length)];
    }

    const lbl = document.createElement('div');
    lbl.textContent = text;
    Object.assign(lbl.style, {
        position: 'absolute', left: '50%', top: '0', transform: 'translate(-50%, -100%)',
        color: '#fff', fontWeight: '900', textShadow: '0 2px 4px rgba(0,0,0,0.5), 0 0 10px rgba(255,255,255,0.5)',
        fontSize: '1.5rem', pointerEvents: 'none', zIndex: '10000', whiteSpace: 'nowrap',
        fontFamily: "'Patrick Hand', cursive"
    });
    container.appendChild(lbl);

    if (window.gsap) {
        window.gsap.fromTo(lbl,
            { y: 10, opacity: 0, scale: 0.5 },
            {
                y: -40, opacity: 1, scale: 1.2, duration: 0.5, ease: "back.out(2)", onComplete: () => {
                    window.gsap.to(lbl, { opacity: 0, y: -60, duration: 0.3, delay: 0.2, onComplete: () => lbl.remove() });
                }
            }
        );
    }

    if (config.artifacts && Array.isArray(config.artifacts)) {
        config.artifacts.forEach(art => {
            const el = document.createElement('div');
            if (art.startsWith('http')) {
                el.innerHTML = `<img src="${art}" style="width:30px;height:30px;object-fit:contain;">`;
            } else {
                el.textContent = art;
            }
            Object.assign(el.style, {
                position: 'absolute', left: '50%', top: '50%', fontSize: '1.5rem', pointerEvents: 'none', zIndex: '10001'
            });
            container.appendChild(el);

            const angle = Math.random() * Math.PI * 2;
            const dist = 60 + Math.random() * 40;
            if (window.gsap) {
                window.gsap.fromTo(el,
                    { x: 0, y: 0, scale: 0, opacity: 1 },
                    {
                        x: Math.cos(angle) * dist,
                        y: Math.sin(angle) * dist,
                        scale: 1.5, opacity: 0,
                        duration: 0.6 + Math.random() * 0.4,
                        ease: "power2.out",
                        onComplete: () => el.remove()
                    }
                );
            } else {
                el.remove();
            }
        });
    }
};

export const StickerUI = {
    template: `
    <div class="sticker-system-ui">
      <!-- Sticker Notch System -->
      <div class="notch-paper-holder" :class="{'notch-open': state.notchSlots.some(s => s !== null)}">
        <div class="notch-slot" v-for="(slot, idx) in state.notchSlots" :key="idx">
          <template v-if="slot">
            <div class="notch-item" @mousedown.stop="startNotchDrag($event, slot, idx)"
              @touchstart.stop.prevent="startNotchDrag($event, slot, idx)">
              <img v-if="slot.icon.startsWith('http') || slot.icon.startsWith('./')" :src="slot.icon" />
              <span v-else>{{ slot.icon }}</span>
            </div>
            <button class="notch-close" @click.stop="state.notchSlots[idx] = null">x</button>
          </template>
        </div>
      </div>

      <!-- Drag Ghost / Preview -->
      <div v-if="state.isDragging && state.dragItem" class="sticker-drag-preview"
        :style="{ left: state.dragX + 'px', top: state.dragY + 'px', opacity: state.source === 'placed' ? 0.5 : 1 }">
        <img v-if="state.dragItem.icon.startsWith('http') || state.dragItem.icon.startsWith('./')"
          :src="state.dragItem.icon" class="w-24 h-24 object-contain pointer-events-none select-none block"
          style="filter: drop-shadow(0 4px 6px rgba(0,0,0,0.2));" />
        <span v-else>{{ state.dragItem.icon }}</span>
      </div>
    </div>
  `,
    props: ['state'],
    setup(props) {
        const startNotchDrag = (e, slot, idx) => {
            if (props.state._startNotchDrag) {
                props.state._startNotchDrag(e, slot, idx);
            }
        };
        return { startNotchDrag };
    }
};

export const PlacedSticker = {
    template: `
    <div class="placed-sticker pointer-events-auto cursor-pointer"
         style="touch-action: none;"
         :data-sticker-id="sticker.id"
         :class="[{ editing: state.editingId === sticker.id }, sticker.variant || 'sticker-die-cut']"
         :style="[wrapperStyle, { opacity: (state.isDragging && state.editId === sticker.id) ? 0.3 : 1 }]"
         @mousedown.stop="onPress"
         @touchstart.stop="onPress"
         @mouseup.stop="onRelease"
         @touchend.stop="onRelease"
         @touchcancel.stop="onRelease"
         @contextmenu.prevent.stop="onPress">
        
        <img v-if="sticker.icon && sticker.icon.startsWith('http')" :src="sticker.icon"
          class="w-32 h-32 object-contain pointer-events-none select-none block"
          :class="{'shake-inner': state.pressedId === sticker.id}" style="max-width: none;" />
        
        <span v-else-if="sticker.icon || sticker.content" class="pointer-events-none select-none"
          :class="{'shake-inner': state.pressedId === sticker.id}">{{ sticker.icon || sticker.content }}</span>

        <div v-if="state.editingId === sticker.id" class="sticker-remove-btn"
          style="z-index: 9999; transform: scale(1.5);" 
          @mousedown.stop.prevent="onRemove"
          @touchstart.stop.prevent="onRemove">✕</div>

        <div v-if="state.editingId === sticker.id" class="absolute inset-0" style="z-index: 50;"
          @mousedown.stop.prevent="onDragStart"
          @touchstart.stop.prevent="onDragStart"></div>
    </div>
  `,
    props: ['sticker', 'state', 'context', 'pageId'],
    emits: ['press', 'release', 'touchmove', 'remove', 'drag-start'],
    setup(props, { emit }) {
        const wrapperStyle = window.Vue.computed(() => ({
            left: props.sticker.x + '%',
            top: props.sticker.y + '%',
            transform: `translate(-50%, -50%) rotate(${props.sticker.rot || 0}deg)`
        }));

        const onPress = (e) => emit('press', e, props.sticker, props.context, props.pageId);
        const onRelease = (e) => emit('release', e);
        const onTouchMove = (e) => emit('touchmove', e);
        const onRemove = (e) => emit('remove', props.sticker, props.context, props.pageId);
        const onDragStart = (e) => emit('drag-start', e, { icon: props.sticker.icon || props.sticker.content }, 'placed', props.sticker.id);

        return { wrapperStyle, onPress, onRelease, onTouchMove, onRemove, onDragStart };
    }
};

export function useStickerLogic(deps) {
    const { reactive } = window.Vue;
    const state = reactive({
        active: false,
        item: null,
        isDragging: false,
        dragItem: null,
        ghostX: 0,
        ghostY: 0,
        dragX: 0,
        dragY: 0,
        source: null,
        editId: null,
        editTimer: null,
        pressedId: null,
        target: null,
        isValidTarget: false,
        editingId: null,
        notchSlots: [null, null, null]
    });

    const cancelEditMode = (e) => {
        if (state.editingId && !e.target.closest('.placed-sticker')) {
            state.editingId = null;
        }
    };
    window.addEventListener('mousedown', cancelEditMode, { capture: true });
    window.addEventListener('touchstart', cancelEditMode, { capture: true, passive: true });

    state._startNotchDrag = (e, slot, idx) => {
        state.dragItem = slot;
        state.isDragging = true;
        state.dragX = e.clientX || (e.touches ? e.touches[0].clientX : 0);
        state.dragY = e.clientY || (e.touches ? e.touches[0].clientY : 0);
        state.ghostX = state.dragX;
        state.ghostY = state.dragY;

        if (slot.type === 'lobby_bg') {
            const onMove = (ev) => {
                if (ev.cancelable) ev.preventDefault();
                state.dragX = ev.clientX || (ev.touches ? ev.touches[0].clientX : state.dragX);
                state.dragY = ev.clientY || (ev.touches ? ev.touches[0].clientY : state.dragY);
            };
            const onEnd = (ev) => {
                window.removeEventListener('mousemove', onMove);
                window.removeEventListener('touchmove', onMove);
                window.removeEventListener('mouseup', onEnd);
                window.removeEventListener('touchend', onEnd);

                const clientX = ev.changedTouches ? ev.changedTouches[0].clientX : ev.clientX;
                const clientY = ev.changedTouches ? ev.changedTouches[0].clientY : ev.clientY;

                const dragProxy = document.querySelector('.sticker-drag-preview');
                const oldDisplay = dragProxy ? dragProxy.style.display : '';
                if (dragProxy) dragProxy.style.display = 'none';

                const target = document.elementFromPoint(clientX, clientY);

                if (dragProxy) dragProxy.style.display = oldDisplay;

                if (target) {
                    const lobbyTarget = target.closest('[data-sticker-type="lobby"]');
                    if (lobbyTarget) {
                        const pageId = lobbyTarget.getAttribute('data-page-id');
                        if (pageId) {
                            deps.updateLobbyState(pageId, (d) => {
                                if (!d.config) d.config = {};
                                d.config.bg = slot.icon;
                            });
                            if (window.DoDo) window.DoDo.say('Lobby background updated!', 'success');
                            if (deps.broadcastAction) deps.broadcastAction(`changed the lobby background`);
                            state.notchSlots[idx] = null;
                        }
                    } else {
                        if (window.DoDo) window.DoDo.say('Drop the paper onto a lobby page to set its background!', 'alert');
                    }
                }
                state.dragItem = null;
                state.isDragging = false;
            };
            window.addEventListener('mousemove', onMove);
            window.addEventListener('touchmove', onMove, { passive: false });
            window.addEventListener('mouseup', onEnd);
            window.addEventListener('touchend', onEnd);
        } else {
            startStickerDrag(e, slot, 'notch');
        }
    };

    const activateStickerMode = (item) => {
        const emptyIdx = state.notchSlots.findIndex(s => s === null);
        if (emptyIdx > -1) {
            state.notchSlots[emptyIdx] = item;
        } else {
            if (deps.showModal) deps.showModal({ title: 'Notch Full', body: 'Remove an item from the paper notch first!', icon: '📝' });
        }
    };

    const closeStickerNotch = () => {
        state.active = false;
        state.item = null;
    };

    const startStickerDrag = (e, item, source, id = null) => {
        state.isDragging = true;
        state.dragItem = item;
        state.source = source;
        state.editId = id;
        state.isValidTarget = false;

        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        state.ghostX = cx;
        state.ghostY = cy;
        state.dragX = cx;
        state.dragY = cy;

        document.body.classList.add('sticker-dragging');

        window.addEventListener('mousemove', handleStickerDragMove);
        window.addEventListener('touchmove', handleStickerDragMove, { passive: false });
        window.addEventListener('mouseup', endStickerDrag);
        window.addEventListener('touchend', endStickerDrag);
    };

    const handleStickerDragMove = (e) => {
        if (state.isDragging) {
            if (e.cancelable) e.preventDefault();

            const cx = e.touches ? e.touches[0].clientX : e.clientX;
            const cy = e.touches ? e.touches[0].clientY : e.clientY;

            state.ghostX = cx;
            state.ghostY = cy;
            state.dragX = cx;
            state.dragY = cy;

            const ghost = document.querySelector('.sticker-ghost');
            if (ghost) ghost.style.pointerEvents = 'none';

            const els = document.elementsFromPoint(cx, cy);
            let target = null;
            for (const el of els) {
                if (el.classList.contains('sticker-ghost')) continue;
                const t = el.closest('.sticker-target');
                if (t) {
                    target = t;
                    break;
                }
            }

            if (target) {
                if (target !== state.target) {
                    if (state.target) state.target.classList.remove('target-active');
                    state.target = target;
                    target.classList.add('target-active');
                }
                state.isValidTarget = true;
            } else {
                if (state.target) {
                    state.target.classList.remove('target-active');
                    state.target = null;
                }
                state.isValidTarget = false;
            }
        }
    };

    const endStickerDrag = (e) => {
        if (state.isDragging) {
            document.body.classList.remove('sticker-dragging');
            window.removeEventListener('mousemove', handleStickerDragMove);
            window.removeEventListener('touchmove', handleStickerDragMove);
            window.removeEventListener('mouseup', endStickerDrag);
            window.removeEventListener('touchend', endStickerDrag);

            const item = state.dragItem;
            const target = state.target;
            let dropped = false;

            if (target) {
                const type = target.dataset.stickerType;

                if (type === 'joystick') {
                    deps.customJoystick.value = item.icon;
                    localStorage.setItem('custom_joystick', item.icon);
                    deps.playFlipSound(); dropped = true;
                }
                else if (type === 'tool-trigger') {
                    deps.customToolIcon.value = item.icon;
                    localStorage.setItem('custom_tool_icon', item.icon);
                    deps.playFlipSound(); dropped = true;
                }
                else if (type === 'cover-artifact') {
                    const current = deps.coverConfig.value.openingArtifacts || [];
                    if (current.length >= 5) current.shift();
                    current.push(item.icon);
                    deps.updateCoverConfig('openingArtifacts', current);
                    deps.playFlipSound(); dropped = true;
                }
                else if (type === 'cover-frame') {
                    deps.updateCoverConfig('frameSticker', item.icon);
                    deps.playFlipSound(); dropped = true;
                }
                else if (type === 'avatar') {
                    deps.donnect.setAvatar(item.icon);
                    deps.playFlipSound(); dropped = true;
                }
                else if (type === 'cover') {
                    const coverKey = deps.getBookKey('cover_stickers');
                    const current = deps.diaryData[coverKey] ? JSON.parse(JSON.stringify(deps.diaryData[coverKey])) : [];
                    const isMove = state.source === 'placed' && state.editId;

                    if (!isMove && current.length >= 10) {
                        deps.showModal({ title: 'Full!', body: 'Max 10 stickers allowed on the cover.', icon: '🚫' });
                    } else {
                        const rect = target.getBoundingClientRect();
                        const x = ((state.ghostX - rect.left) / rect.width) * 100;
                        const y = ((state.ghostY - rect.top) / rect.height) * 100;

                        const newSticker = {
                            id: state.editId || (Date.now() + '-' + Math.random().toString(36).substr(2, 9)),
                            icon: item.icon,
                            variant: item.variant || 'sticker-die-cut',
                            x, y,
                            rot: (Math.random() - 0.5) * 40
                        };

                        if (isMove) {
                            const idx = current.findIndex(s => String(s.id) === String(state.editId));
                            if (idx > -1) current.splice(idx, 1);
                        }
                        current.push(newSticker);

                        // Enforce immediate local reactivity
                        deps.diaryData[coverKey] = current;
                        deps.yMap.set(coverKey, current);

                        if (deps.broadcastAction) deps.broadcastAction(`placed a sticker on the Cover`);
                        deps.playFlipSound(); dropped = true;
                    }
                }
                else if (type === 'chat') {
                    const content = item.icon;
                    const msg = {
                        id: Date.now(),
                        user: deps.user.id,
                        name: deps.user.name,
                        avatar: deps.user.avatar,
                        content: content,
                        type: 'sticker',
                        color: '#ffffff',
                        ts: Date.now()
                    };
                    deps.yChat.push([msg]);
                    deps.donnect.state.isOpen = true;
                    deps.playFlipSound();
                    dropped = true;
                }
                else if (type === 'lobby') {
                    const pageId = target.dataset.pageId;
                    const l = deps.diaryData[deps.getBookKey('LOBBY_' + pageId)];
                    const currentCount = (l && l.config && l.config.stickers) ? l.config.stickers.length : 0;
                    const isMove = state.source === 'placed' && state.editId;
                    if (!isMove && currentCount >= 6) {
                        deps.showModal({ title: 'Full!', body: 'Max 6 stickers allowed on lobby pages.', icon: '🚫' });
                    } else {
                        const rect = target.getBoundingClientRect();
                        let x = ((state.ghostX - rect.left) / rect.width) * 100;
                        const y = ((state.ghostY - rect.top) / rect.height) * 100;

                        deps.updateLobbyState(pageId, (d) => {
                            if (!d.config) d.config = {};
                            if (!d.config.stickers) d.config.stickers = [];
                            if (isMove) {
                                const idx = d.config.stickers.findIndex(s => String(s.id) === String(state.editId));
                                if (idx > -1) d.config.stickers.splice(idx, 1);
                            }
                            d.config.stickers.push({
                                id: state.editId || (Date.now() + '-' + Math.random().toString(36).substr(2, 9)),
                                content: item.icon,
                                variant: item.variant || 'sticker-die-cut',
                                x, y,
                                rot: (Math.random() - 0.5) * 40
                            });
                        });
                        if (deps.broadcastAction) deps.broadcastAction(`placed a sticker in the Lobby`);
                        deps.playFlipSound(); dropped = true;
                    }
                }

                target.classList.remove('target-active');
                state.target = null;
                state.isValidTarget = false;
            }

            if (!dropped) {
                const ghost = document.querySelector('.sticker-ghost');
                if (ghost) {
                    state.isDragging = false;

                    let destX = window.innerWidth / 2;
                    let destY = 50;

                    const notch = document.querySelector('.sticker-notch');
                    if (notch) {
                        const r = notch.getBoundingClientRect();
                        destX = r.left + r.width / 2;
                        destY = r.top + r.height / 2;
                    }

                    if (window.gsap) {
                        window.gsap.to(ghost, {
                            left: destX,
                            top: destY,
                            scale: 0.5,
                            opacity: 0,
                            duration: 0.4,
                            ease: "back.in(1.7)",
                            onComplete: () => {
                                state.dragItem = null;
                                state.editId = null;
                            }
                        });
                    } else {
                        state.dragItem = null;
                        state.editId = null;
                    }
                    if (deps.endGlobal) deps.endGlobal();
                    return;
                }
            }

            state.isDragging = false;
            state.dragItem = null;
            state.editId = null;
        }
        if (deps.endGlobal) deps.endGlobal();
    };

    let tapCount = 0;
    let tapTimer = null;
    let lastTapId = null;
    let pressStartX = 0;
    let pressStartY = 0;

    const handleStickerPress = (e, s, source, pageId = null) => {
        if (state.isDragging) return;
        e.stopPropagation();

        if (e.touches && e.touches.length > 0) {
            pressStartX = e.touches[0].clientX;
            pressStartY = e.touches[0].clientY;
        } else {
            pressStartX = e.clientX;
            pressStartY = e.clientY;
        }

        state.pressedId = s.id;
        const container = e.currentTarget;

        if (lastTapId !== s.id) { tapCount = 0; lastTapId = s.id; }
        tapCount++;

        if (tapTimer) clearTimeout(tapTimer);

        const defaultPhrases = ["Boing!", "Pop!", "Cool!", "Stick!", "Yeah!", "Wow!", "Nice!", "Rad!", "Super!"];
        const effectiveText = s.popText || defaultPhrases[Math.floor(Math.random() * defaultPhrases.length)];

        const config = {
            text: effectiveText,
            anim: s.popAnim,
            artifacts: s.artifacts,
            sound: s.sound
        };

        if (window.runStickerPop) window.runStickerPop(container, config);

        deps.donnect.broadcast({
            type: 'STICKER_POP',
            id: s.id,
            pageId: pageId,
            config: config
        });

        tapTimer = setTimeout(() => { tapCount = 0; }, 400);

        if (tapCount >= 3) {
            state.editingId = s.id;
            deps.playFlipSound();
            tapCount = 0;
            clearTimeout(tapTimer);
        }
    };

    const handleStickerRelease = (e) => {
        setTimeout(() => { state.pressedId = null; }, 300);

        if (state.editTimer) {
            clearTimeout(state.editTimer);
            state.editTimer = null;
            const el = e.currentTarget;
            if (window.gsap) window.gsap.to(el, { scale: 1, duration: 0.2 });
        }
    };

    const handleStickerTouchMove = (e) => {
        if (state.editTimer) {
            const touch = e.touches[0];
            if (Math.abs(touch.clientX - pressStartX) > 20 || Math.abs(touch.clientY - pressStartY) > 20) {
                clearTimeout(state.editTimer);
                state.editTimer = null;
                state.pressedId = null;
                const el = e.currentTarget;
                if (window.gsap) window.gsap.to(el, { scale: 1, duration: 0.2 });
            }
        }
    };

    const removeSticker = (s, type, pageId = null) => {
        if (type === 'cover') {
            const coverKey = deps.getBookKey('cover_stickers');
            const current = deps.diaryData[coverKey] ? JSON.parse(JSON.stringify(deps.diaryData[coverKey])) : [];
            const idx = current.findIndex(x => String(x.id) === String(s.id));
            if (idx > -1) {
                current.splice(idx, 1);
                // Enforce immediate local reactivity
                deps.diaryData[coverKey] = current;
                deps.yMap.set(coverKey, current);
                if (deps.broadcastAction) deps.broadcastAction(`removed a sticker from the Cover`);
            }
        } else if (type === 'lobby') {
            deps.updateLobbyState(pageId, (d) => {
                if (d.config && d.config.stickers) {
                    const idx = d.config.stickers.findIndex(x => String(x.id) === String(s.id));
                    if (idx > -1) d.config.stickers.splice(idx, 1);
                }
            });
            if (deps.broadcastAction) deps.broadcastAction(`removed a sticker from the Lobby`);
        }
        state.editingId = null;
    };

    return {
        state,
        activateStickerMode,
        closeStickerNotch,
        startStickerDrag,
        handleStickerDragMove,
        endStickerDrag,
        handleStickerPress,
        handleStickerRelease,
        handleStickerTouchMove,
        removeSticker
    };
}