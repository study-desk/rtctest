window.UniversalModal = {
    template: `
<transition @enter="modalEnter" @leave="modalLeave" :css="false">
    <div v-if="popup.show" class="popup-overlay overlay-blur-pattern" v-patternize="popup.overlayPatternize"
        @click.self="handleOverlayClick">
        <div class="popup-card-wrapper">
            <div v-if="popup.mascot" class="modal-mascot die-cut"
                @click="popup.mascot.action ? popup.mascot.action() : null">
                <div class="modal-mascot-inner">
                    <div class="mascot-bubble" v-if="popup.mascotTextDisplay" v-html="popup.mascotTextDisplay"></div>
                    <img v-if="popup.mascot.url" :src="popup.mascot.url"
                        style="width:100%; height:auto; display:block;" />
                    <div v-else style="font-size: 100px; line-height: 1; text-align: center;">{{ popup.mascot.emoji ||
                        '🤖' }}</div>
                </div>
            </div>
            <div class="modal-decorations">
                <img v-for="(img, i) in popup.popouts" :key="'pop-'+i" :src="img.url" class="modal-popout"
                    :style="{ top: img.top, bottom: img.bottom, left: img.left, right: img.right, width: img.width, zIndex: img.zIndex || 20, transform: 'rotate(' + (img.rot || 0) + 'deg)' }" />
                <div v-for="(st, i) in popup.stickers" :key="'stk-'+i" class="modal-sticker die-cut"
                    :style="{ top: st.top, left: st.left, right: st.right, bottom: st.bottom, transform: 'rotate(' + st.rot + 'deg)', fontSize: st.size || '40px', zIndex: st.zIndex || 15 }">
                    <img v-if="st.icon.startsWith('http')" :src="st.icon"
                        style="width: 1em; height: 1em; object-fit: contain;" />
                    <span v-else>{{ st.icon }}</span>
                </div>
            </div>
            <div class="popup-card" :style="popup.style" style="width: 100%; max-width: 100%;">
                <div id="award-confetti-container" class="absolute inset-0 pointer-events-none z-[100] overflow-hidden">
                </div>
                <div class="popup-inner" :class="{'inner-grayscale-pattern': popup.innerPatternGrayscale}"
                    v-pixelize="popup.pixelize" v-patternize="popup.patternize">
                    <div v-for="(layer, i) in popup.layers" :key="'layer-'+i"
                        :class="layer.type === 'bg' ? 'modal-layer-bg' : 'modal-layer-fg'"
                        :style="{ backgroundImage: layer.url ? 'url(' + layer.url + ')' : 'none', opacity: layer.opacity || 1, mixBlendMode: layer.blend || 'normal', ...layer.style }">
                        <div v-if="layer.html" v-html="layer.html" class="w-full h-full"></div>
                    </div>
                    <div v-if="popup.maxCountdown > 0" class="modal-countdown-bar"
                        style="position: relative; z-index: 10;">
                        <div class="modal-countdown-fill"
                            :style="{ width: (popup.countdown / popup.maxCountdown * 100) + '%' }"></div>
                    </div>
                    <div class="popup-icon-wrapper" style="position: relative; z-index: 10;">
                        <div v-if="popup.icon && popup.icon.includes('<img')" v-html="popup.icon"></div>
                        <div v-else>{{ popup.icon || '📝' }}</div>
                    </div>
                    <div v-if="popup.title" class="popup-title" style="position: relative; z-index: 10;">{{ popup.title
                        }}</div>
                    <div v-if="popup.subtitle" class="popup-subtitle" style="position: relative; z-index: 10;">{{
                        popup.subtitle }}</div>
                    <div class="popup-body" v-html="popup.body" style="position: relative; z-index: 10;"></div>

                    <div v-if="popup.tools && popup.tools.length > 0"
                        style="width: 100%; position: relative; z-index: 10;">
                        <div v-for="tool in popup.tools" :key="tool.id" class="modal-tool-row">
                            <label v-if="tool.type === 'slider' || tool.type === 'text' || tool.type === 'emoji-slider'"
                                class="modal-tool-label">
                                {{ tool.label }}
                                <span v-if="tool.type==='slider'" style="color: var(--popup-gradient, #f39c12);">{{
                                    tool.value }}{{ tool.unit || '' }}</span>
                            </label>
                            <input v-if="tool.type === 'slider'" type="range" class="modal-slider" :min="tool.min"
                                :max="tool.max" :step="tool.step || 1" v-model="tool.value">
                            <input v-if="tool.type === 'text'" type="text" class="popup-input" v-model="tool.value"
                                :placeholder="tool.placeholder" style="margin-bottom:0;">
                            <div v-if="tool.type === 'emoji-slider'"
                                class="relative w-full h-10 flex items-center mt-2 mb-4">
                                <input type="range"
                                    class="absolute w-full h-full opacity-0 cursor-pointer z-10 modal-slider"
                                    :min="tool.min" :max="tool.max" :step="tool.step || 1" v-model="tool.value"
                                    @input="updateEmojiSlider(tool)">
                                <div class="w-full h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                                    <div class="h-full bg-gradient-to-r from-yellow-300 to-yellow-500"
                                        :style="{width: ((tool.value - tool.min) / (tool.max - tool.min) * 100) + '%'}">
                                    </div>
                                </div>
                                <div class="absolute text-3xl pointer-events-none transform -translate-x-1/2 transition-all duration-200"
                                    :id="'emoji-slider-thumb-'+tool.id"
                                    :style="{left: ((tool.value - tool.min) / (tool.max - tool.min) * 100) + '%', top: '-8px'}">
                                    {{ tool.emojis ? tool.emojis[Math.floor(((tool.value - tool.min) / (tool.max -
                                    tool.min)) * (tool.emojis.length - 1))] : '😊' }}
                                </div>
                            </div>
                            <div v-if="tool.type === 'toggle'"
                                class="flex items-center justify-between bg-gray-100/80 p-3 rounded-xl cursor-pointer shadow-sm border border-gray-200/50 mb-2"
                                @click="toggleTool(tool)">
                                <span class="font-bold text-gray-700 text-sm">{{ tool.label }}</span>
                                <div class="w-12 h-6 rounded-full p-1 transition-colors duration-300 relative"
                                    :class="tool.value ? 'bg-green-500' : 'bg-gray-300'">
                                    <div class="w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-300"
                                        :class="tool.value ? 'translate-x-6' : 'translate-x-0'"></div>
                                </div>
                            </div>
                            <div v-if="tool.type === 'dropdown'" class="relative mb-2">
                                <div class="w-full p-3 bg-gray-100/80 border border-gray-200/50 rounded-xl flex justify-between items-center cursor-pointer shadow-sm"
                                    @click="tool.open = !tool.open">
                                    <div class="flex items-center gap-2 font-bold text-gray-700 text-sm">
                                        <span v-if="tool.options.find(o => o.value === tool.value)?.icon"
                                            class="text-lg">{{ tool.options.find(o => o.value === tool.value)?.icon
                                            }}</span>
                                        <span>{{ tool.options.find(o => o.value === tool.value)?.label }}</span>
                                    </div>
                                    <span class="text-xs text-gray-400 transition-transform duration-200"
                                        :style="{transform: tool.open ? 'rotate(180deg)' : 'rotate(0deg)'}">▼</span>
                                </div>
                                <div v-show="tool.open"
                                    class="absolute w-full mt-1 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-30"
                                    :id="'dropdown-'+tool.id">
                                    <div v-for="opt in tool.options" :key="opt.value"
                                        class="p-3 hover:bg-yellow-50 cursor-pointer flex items-center gap-2 border-b border-gray-50 last:border-0 transition-colors"
                                        @click="selectDropdown(tool, opt.value)">
                                        <span v-if="opt.icon" class="text-xl">{{ opt.icon }}</span>
                                        <span class="font-bold text-gray-700 text-sm">{{ opt.label }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div v-if="popup.type === 'prompt'" class="w-full" style="position: relative; z-index: 10;">
                        <input ref="popupInputRef" v-model="popup.inputValue" class="popup-input"
                            :placeholder="popup.placeholder || 'Type here...'" @keyup.enter="handlePromptEnter">
                    </div>

                    <div v-if="popup.mode === 'quest'" class="w-full flex flex-col items-center gap-4 mt-4"
                        style="position: relative; z-index: 10;">
                        <div class="w-full h-3 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                            <div class="h-full bg-gradient-to-r from-yellow-400 to-red-500 transition-all duration-200"
                                :style="{width: (popup.quest.progress / popup.quest.target * 100) + '%'}"></div>
                        </div>
                        <div class="text-xs font-bold text-gray-500 uppercase tracking-wider">{{ popup.quest.progress }}
                            / {{ popup.quest.target }}</div>
                        <button v-if="popup.quest.type === 'mash'"
                            class="relative w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 transition-all flex items-center justify-center text-4xl border-4 border-white select-none quest-btn-mash"
                            @click="handleQuestMash" @touchstart.passive="handleQuestMash">{{ popup.quest.icon || '🔥'
                            }}</button>
                        <div v-if="popup.quest.type === 'type'" class="w-full flex flex-col items-center gap-2">
                            <div class="text-xs font-bold bg-yellow-100 text-yellow-800 px-3 py-1 rounded-lg">Type
                                exactly: "{{ popup.quest.text }}"</div>
                            <input type="text" id="quest-type-input" class="popup-input w-full"
                                v-model="popup.quest.input" @keyup.enter="handleQuestType" placeholder="Type here...">
                            <button class="popup-btn primary w-full mt-2" @click="handleQuestType">Submit Text</button>
                        </div>
                    </div>

                    <div class="popup-actions" style="position: relative; z-index: 10;">
                        <button v-for="(btn, i) in popup.actions" :key="i" class="popup-btn"
                            :class="[btn.class, {'popup-btn-image': btn.image}]"
                            :style="[btn.style, {'--rot': (Math.random() * 6 - 3) + 'deg'}]"
                            @click="handleModalBtnClick(btn, i)" :disabled="popup.btnTimer > 0">
                            <template v-if="btn.image"><img :src="btn.image" /></template>
                            <template v-else><span v-html="btn.label" style="display:flex; align-items:center; justify-content:center; width:100%; pointer-events:none;"></span> <span v-if="popup.btnTimer > 0"
                                    style="margin-left: 5px; opacity: 0.7;">({{ Math.ceil(popup.btnTimer)
                                    }}s)</span></template>
                            <div v-if="popup.live_vote && donnect.state.users.length > 1 && popup.multiplayerKey && popup.votes[i] && popup.votes[i].length > 0"
                                class="modal-btn-avatars">
                                <div v-for="(u, uIdx) in popup.votes[i]" :key="'vote-'+u.id" class="modal-btn-avatar"
                                    :style="{ marginLeft: uIdx > 0 ? '-10px' : '0', zIndex: 10 - uIdx }">{{ u.avatar }}
                                </div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</transition>
`,
    props: ['donnect', 'user'],
    emits: ['play-sound'],
    setup(props, { emit }) {
        const { reactive, ref, nextTick } = window.Vue;
        const popupInputRef = ref(null);
        const popup = reactive({
            show: false, type: 'info', mode: 'normal',
            quest: { type: 'mash', target: 10, progress: 0, text: '', input: '', icon: '🔥' },
            title: '', subtitle: '', icon: '', body: '', placeholder: '', inputValue: '', style: {}, actions: [],
            preventClose: false, forceAction: false, resolve: null, confirmPrompt: null,
            stickers: [], popouts: [], mascot: null, tools: [], layers: [], mascotTextDisplay: '', mascotInterval: null,
            countdown: 0, maxCountdown: 0, timerInterval: null, btnTimer: 0, btnTimerMax: 0, btnInterval: null,
            pixelize: null, patternize: null, innerPatternGrayscale: false, overlayPatternize: null, multiplayerKey: null,
            live_vote: false, votes: {}
        });

        window.__popup = popup;

        const playPing = () => emit('play-sound', 'ping');
        const playFlipSound = () => emit('play-sound', 'flip');
        const playBellSound = () => emit('play-sound', 'bell');

        const triggerAwardConfetti = () => {
            const container = document.getElementById('award-confetti-container');
            if (!container) return;
            container.innerHTML = '';
            const emojis = ['✨', '🎉', '🎊', '💎', '🏆', '⭐', '💰'];
            for (let i = 0; i < 50; i++) {
                const el = document.createElement('div');
                el.innerText = emojis[Math.floor(Math.random() * emojis.length)]; el.style.position = 'absolute'; el.style.left = '50%';
                el.style.top = '50%'; el.style.fontSize = (16 + Math.random() * 24) + 'px'; container.appendChild(el); const
                    angle = Math.random() * Math.PI * 2; const dist = 100 + Math.random() * 250; window.gsap.fromTo(el, {
                        x: 0, y: 0, scale:
                            0, opacity: 1, rotation: 0
                    }, {
                        x: Math.cos(angle) * dist, y: Math.sin(angle) * dist + 150, scale: 1 +
                            Math.random(), opacity: 0, rotation: (Math.random() - 0.5) * 720, duration: 1.5 + Math.random(), ease: 'power3.out',
                        onComplete: () => el.remove()
                    }
                    );
            }
        };

        const updateEmojiSlider = (tool) => {
            const el = document.getElementById('emoji-slider-thumb-' + tool.id);
            if (el) window.gsap.fromTo(el, { scale: 0.6 }, { scale: 1.2, duration: 0.3, ease: 'back.out(2)' });
        };
        const toggleTool = (tool) => { tool.value = !tool.value; playFlipSound(); };
        const selectDropdown = (tool, val) => {
            tool.value = val; playFlipSound();
            const el = document.getElementById('dropdown-' + tool.id);
            if (el) {
                window.gsap.to(el, {
                    opacity: 0, y: -10, duration: 0.2, onComplete: () => {
                        tool.open = false;
                        window.gsap.set(el, { opacity: 1, y: 0 });
                    }
                });
            } else { tool.open = false; }
        };
        const handleQuestMash = (e) => {
            if (popup.quest.progress >= popup.quest.target) return;
            popup.quest.progress++; playFlipSound();
            const btn = e.currentTarget;
            window.gsap.fromTo(btn, { scale: 0.8, rotation: (Math.random() - 0.5) * 20 }, {
                scale: 1, rotation: 0, duration: 0.4, ease:
                    'elastic.out(1, 0.3)'
            });
            if (popup.quest.progress >= popup.quest.target) {
                triggerAwardConfetti(); playBellSound();
                setTimeout(() => { closePopup(true); }, 1500);
            }
        };
        const handleQuestType = () => {
            if (popup.quest.progress >= popup.quest.target) return;
            if (popup.quest.input.trim().toLowerCase() === popup.quest.text.trim().toLowerCase()) {
                popup.quest.progress++; popup.quest.input = ''; playFlipSound();
                if (popup.quest.progress >= popup.quest.target) {
                    triggerAwardConfetti(); playBellSound();
                    setTimeout(() => { closePopup(true); }, 1500);
                }
            } else {
                const input = document.getElementById('quest-type-input');
                if (input) window.gsap.fromTo(input, { x: -10 }, { x: 10, duration: 0.05, repeat: 5, yoyo: true, clearProps: 'x' });
            }
        };

        const closePopup = (resolveVal = null) => {
            if (popup.timerInterval) clearInterval(popup.timerInterval);
            if (popup.btnInterval) clearInterval(popup.btnInterval);
            if (popup.mascotInterval) clearInterval(popup.mascotInterval);
            popup.show = false;
            if (popup.resolve) { const r = popup.resolve; popup.resolve = null; r(resolveVal); }
        };

        const handleOverlayClick = () => {
            if (popup.forceAction || popup.preventClose) {
                const card = document.querySelector('.popup-card');
                if (card) {
                    window.gsap.fromTo(card, { x: -8 }, { x: 8, duration: 0.05, repeat: 5, yoyo: true, clearProps: "x" });
                    playPing();
                }
            } else { closePopup(); }
        };

        const handleModalBtnClick = (btn, index) => {
            if (popup.btnTimer > 0) return;
            if (popup.multiplayerKey && popup.live_vote && props.donnect.state.users.length > 1) {
                props.donnect.broadcast({
                    type: 'MODAL_VOTE', key: popup.multiplayerKey, btnIndex: index, user: {
                        id: props.user.id,
                        avatar: props.user.avatar
                    }
                });
                if (!popup.votes[index]) popup.votes[index] = [];
                Object.keys(popup.votes).forEach(k => { popup.votes[k] = popup.votes[k].filter(u => u.id !== props.user.id); });
                popup.votes[index].push({ id: props.user.id, avatar: props.user.avatar });
            }
            if (btn.handler) btn.handler();
        };

        const handlePromptEnter = () => {
            if (typeof popup.confirmPrompt === 'function') { popup.confirmPrompt(); }
            else if (popup.actions && popup.actions.length > 0) {
                const primaryIdx = popup.actions.findIndex(a => a.class === 'primary');
                const idx = primaryIdx > -1 ? primaryIdx : popup.actions.length - 1;
                handleModalBtnClick(popup.actions[idx], idx);
            }
        };

        const showModal = (options) => {
            return new Promise((resolve) => {
                if (popup.timerInterval) clearInterval(popup.timerInterval);
                if (popup.btnInterval) clearInterval(popup.btnInterval);
                popup.type = options.type || 'info'; popup.mode = options.mode || 'normal';
                if (options.quest) popup.quest = {
                    type: 'mash', target: 10, progress: 0, text: '', input: '', icon: '🔥',
                    ...options.quest
                };
                popup.title = options.title || ''; popup.subtitle = options.subtitle || ''; popup.icon = options.icon || '';
                popup.body = options.body || ''; popup.placeholder = options.placeholder || ''; popup.inputValue = options.value ||
                    '';
                popup.style = options.style || {}; popup.preventClose = options.preventClose || false; popup.forceAction =
                    options.forceAction || false;
                popup.stickers = (options.stickers || []).map(s => ({
                    ...s, rot: s.rot !== undefined ? s.rot : (Math.random() * 40 -
                        20)
                }));
                popup.popouts = (options.popouts || []).map(p => ({
                    ...p, rot: p.rot !== undefined ? p.rot : (Math.random() * 20 -
                        10)
                }));

                if (popup.mascotInterval) clearInterval(popup.mascotInterval);
                if (options.mascot) {
                    popup.mascot = {
                        ...options.mascot, rot: options.mascot.rot !== undefined ? options.mascot.rot : (Math.random() * 10
                            - 5), delay: options.mascot.delay !== undefined ? options.mascot.delay : 0.6
                    };
                    if (Array.isArray(options.mascot.text)) {
                        popup.mascotTextDisplay = options.mascot.text[0];
                        popup.mascotInterval = setInterval(() => {
                            const newText = options.mascot.text[Math.floor(Math.random() * options.mascot.text.length)];
                            if (newText !== popup.mascotTextDisplay) {
                                popup.mascotTextDisplay = newText;
                                const bubble = document.querySelector('.mascot-bubble');
                                if (bubble) window.gsap.fromTo(bubble, { y: 5, scale: 0.9 }, {
                                    y: -5, scale: 1, duration: 0.2, yoyo: true, repeat: 1
                                });
                            }
                        }, options.mascot.interval || 3000);
                    } else { popup.mascotTextDisplay = options.mascot.text || ''; }
                } else { popup.mascot = null; popup.mascotTextDisplay = ''; }

                popup.tools = options.tools ? JSON.parse(JSON.stringify(options.tools)) : []; popup.layers = options.layers || [];
                popup.pixelize = options.pixelize || null; popup.patternize = options.patternize || null;
                popup.innerPatternGrayscale = options.innerPatternGrayscale || false;
                popup.overlayPatternize = options.overlayPatternize ? {
                    ...options.overlayPatternize, size:
                        options.overlayPatternize.size || 150
                } : null;
                popup.multiplayerKey = options.multiplayerKey || null; popup.live_vote = options.live_vote || false; popup.votes =
                    {}; popup.resolve = resolve; popup.confirmPrompt = null;

                if (options.buttonDelay > 0) {
                    popup.btnTimerMax = options.buttonDelay; popup.btnTimer = options.buttonDelay;
                    popup.btnInterval = setInterval(() => {
                        popup.btnTimer -= 0.1; if (popup.btnTimer <= 0) {
                            popup.btnTimer = 0;
                            clearInterval(popup.btnInterval);
                        }
                    }, 100);
                } else { popup.btnTimerMax = 0; popup.btnTimer = 0; } if
                    (options.countdown) {
                    popup.maxCountdown = options.countdown; popup.countdown = options.countdown;
                    popup.timerInterval = setInterval(() => {
                        popup.countdown -= 0.05; if (popup.countdown <= 0) {
                            clearInterval(popup.timerInterval); closePopup(); resolve(false);
                        }
                    }, 50);
                } else {
                    popup.maxCountdown = 0;
                    popup.countdown = 0;
                } if (popup.multiplayerKey) props.donnect.broadcast({
                    type: 'MODAL_VOTE_SYNC_REQ', key:
                        popup.multiplayerKey
                }); if (!options.actions) {
                    if (popup.type === 'confirm') popup.actions = [{
                        label: '✖ Cancel', class: 'secondary', handler: () => closePopup(false)
                    }, {
                        label: '✔ Confirm', class:
                            'primary', handler: () => closePopup(true)
                    }];
                    else if (popup.type === 'prompt') {
                        const confirm = () => closePopup(popup.inputValue); popup.confirmPrompt
                            = confirm; popup.actions = [{ label: 'Cancel', class: 'secondary', handler: () => closePopup(null) }, {
                                label: 'OK', class: 'primary', handler: confirm
                            }];
                    }
                    else popup.actions = [{ label: 'OK', class: 'primary', handler: () => closePopup(true) }];
                } else { popup.actions = options.actions; }

                popup.show = true;
                if (popup.mode === 'award') nextTick(() => triggerAwardConfetti());
                if (popup.type === 'prompt') nextTick(() => popupInputRef.value?.focus());
            });
        };

        const updateModal = (newOptions) => {
            if (!popup.show) return;
            const content = document.querySelectorAll('.popup-inner > *:not(.modal-layer-bg):not(.modal-layer-fg)');
            const wrapper = document.querySelector('.popup-card-wrapper');
            if (wrapper) window.gsap.fromTo(wrapper, { rotation: -2 }, {
                rotation: 2, duration: 0.05, repeat: 5, yoyo:
                    true, clearProps: "rotation"
            });

            window.gsap.to(content, {
                y: -10, opacity: 0, duration: 0.2, stagger: 0.02, onComplete: () => {
                    if (newOptions.title !== undefined) popup.title = newOptions.title; if (newOptions.subtitle !== undefined)
                        popup.subtitle = newOptions.subtitle;
                    if (newOptions.body !== undefined) popup.body = newOptions.body; if (newOptions.icon !== undefined)
                        popup.icon = newOptions.icon;
                    if (newOptions.actions !== undefined) popup.actions = newOptions.actions; if (newOptions.tools !==
                        undefined) popup.tools = JSON.parse(JSON.stringify(newOptions.tools));
                    if (newOptions.style !== undefined) popup.style = newOptions.style; if (newOptions.innerPatternGrayscale !==
                        undefined) popup.innerPatternGrayscale = newOptions.innerPatternGrayscale;
                    if (newOptions.overlayPatternize !== undefined) popup.overlayPatternize = newOptions.overlayPatternize ? {
                        ...newOptions.overlayPatternize, size: newOptions.overlayPatternize.size || 150
                    } : null;
                    if (newOptions.layers !== undefined) popup.layers = newOptions.layers;
                    if (newOptions.mascot !== undefined) {
                        if (popup.mascotInterval) clearInterval(popup.mascotInterval);
                        popup.mascot = {
                            ...popup.mascot, ...newOptions.mascot, delay: newOptions.mascot.delay !== undefined ?
                                newOptions.mascot.delay : 0
                        };
                        if (Array.isArray(newOptions.mascot.text)) {
                            popup.mascotTextDisplay = newOptions.mascot.text[0];
                            popup.mascotInterval = setInterval(() => {
                                popup.mascotTextDisplay =
                                    newOptions.mascot.text[Math.floor(Math.random() * newOptions.mascot.text.length)];
                            },
                                newOptions.mascot.interval || 3000);
                        } else if (newOptions.mascot.text) popup.mascotTextDisplay = newOptions.mascot.text;
                    }
                    if (newOptions.stickers !== undefined) popup.stickers = newOptions.stickers.map(s => ({
                        ...s, rot: s.rot !==
                            undefined ? s.rot : (Math.random() * 40 - 20)
                    }));
                    nextTick(() => {
                        const newContent = document.querySelectorAll('.popup-inner > *:not(.modal-layer-bg):not(.modal-layer-fg)');
                        window.gsap.fromTo(newContent, { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, stagger: 0.05 });
                    });
                }
            });
        };

        const modalEnter = (el, done) => {
            const card = el.querySelector('.popup-card'); const mascot = el.querySelector('.modal-mascot'); const
                popouts = el.querySelectorAll('.modal-popout'); const content = el.querySelectorAll('.popup-inner > *');
            const stickers = el.querySelectorAll('.modal-sticker');
            const wrapper = el.querySelector('.popup-card-wrapper');
            if (wrapper) window.gsap.set(wrapper, { rotation: 0 });
            window.gsap.set(el, { opacity: 1 }); window.gsap.fromTo(el, { backgroundColor: 'rgba(20,20,30,0)' }, {
                backgroundColor: 'rgba(20,20,30,0.7)', duration: 0.3
            });
            if (card) window.gsap.fromTo(card, { scale: 0.5, opacity: 0, y: 50 }, {
                scale: 1, opacity: 1, y: 0,
                duration: 0.5, ease: "back.out(1.5)"
            });
            if (mascot) window.gsap.fromTo(mascot, { scale: 0.5, opacity: 0, y: 80, rotation: 0 }, {
                scale: 1, opacity:
                    1, y: 0, rotation: popup.mascot?.rot || 0, duration: 0.6, delay: 0.2, ease: "back.out(1.5)"
            });
            if (popouts.length) window.gsap.fromTo(popouts, { scale: 0, opacity: 0 }, {
                scale: 1, opacity: 1, duration:
                    0.5, stagger: 0.1, delay: 0.3, ease: "elastic.out(1, 0.5)"
            });
            if (stickers.length) window.gsap.fromTo(stickers, { scale: 0, opacity: 0 }, {
                scale: 1, opacity: 1,
                duration: 0.4, stagger: 0.1, delay: 0.3, ease: "back.out(2)"
            });
            if (content.length) window.gsap.fromTo(content, { y: 20, opacity: 0 }, {
                y: 0, opacity: 1, duration: 0.3,
                stagger: 0.05, delay: 0.1, onComplete: done
            }); else done();
        };

        const modalLeave = (el, done) => {
            const cardWrapper = el.querySelector('.popup-card-wrapper');
            if (cardWrapper) window.gsap.to(cardWrapper, {
                scale: 0.8, opacity: 0, y: 30, duration: 0.3, ease:
                    "power2.in"
            });
            window.gsap.to(el, { backgroundColor: 'rgba(20,20,30,0)', duration: 0.3, delay: 0.1, onComplete: done });
        };

        window.showModal = showModal;
        window.updateModal = updateModal;
        window.closePopup = closePopup;

        return {
            popup, popupInputRef, handleOverlayClick, handleModalBtnClick, handlePromptEnter,
            updateEmojiSlider, toggleTool, selectDropdown, handleQuestMash, handleQuestType, modalEnter, modalLeave
        };
    }
};

const modalStyle = document.createElement('style');
modalStyle.textContent = `
            .modal-mascot { position: absolute; top: -70px; width: 140px; z-index: 0; filter: drop-shadow(0 -10px 20px
            rgba(0, 0, 0, 0.4)); cursor: pointer; left: 50%; margin-left: -70px; }
            .modal-mascot-inner { width: 100%; height: 100%; position: relative; transition: transform 0.3s
            cubic-bezier(0.175, 0.885, 0.32, 1.275); }
            .modal-mascot:hover .modal-mascot-inner, .modal-mascot:active .modal-mascot-inner { transform:
            translateY(-35px) scale(1.1); }
            .popup-input, .modal-slider, .popup-btn, .modal-tool-row * { pointer-events: auto !important; touch-action:
            manipulation !important; }
            .quest-btn-mash { box-shadow: 0 10px 0 #9b59b6, 0 15px 20px rgba(0,0,0,0.4); }
            .quest-btn-mash:active { box-shadow: 0 0px 0 #9b59b6, 0 0px 0px rgba(0,0,0,0.4); transform:
            translateY(10px); }
            .mascot-bubble { position: absolute; bottom: 105%; left: 50%; transform: translateX(-50%) scale(0.8);
            background: white; padding: 12px 18px; border-radius: 20px; font-family: 'Patrick Hand'; font-size: 1.1rem;
            color: #2c3e50; box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2); white-space: nowrap; opacity: 0; pointer-events:
            none; border: 2px solid #f1f2f6; z-index: 20; transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32,
            1.275), opacity 0.2s; }
            .mascot-bubble::after { content: ''; position: absolute; top: 100%; left: 50%; transform: translateX(-50%);
            border-width: 10px; border-style: solid; border-color: white transparent transparent transparent; }
            .modal-mascot:hover .mascot-bubble { opacity: 1; transform: translateX(-50%) scale(1) translateY(-5px); }
            .overlay-blur-pattern>.patternize-bg { filter: grayscale(100%) contrast(200%) brightness(1.5) blur(3px)
            !important; opacity: 0.25 !important; }
            .inner-grayscale-pattern>.patternize-bg { filter: grayscale(100%) contrast(150%) brightness(1.2) !important;
            }
            .popup-overlay>.patternize-bg, .popup-inner>.patternize-bg { animation: patternizeScroll 6s linear infinite
            !important; }
            .modal-decorations { position: absolute; inset: 0; z-index: 15; pointer-events: none; }
            .modal-popout { position: absolute; pointer-events: none; filter: drop-shadow(0 15px 30px rgba(0, 0, 0,
            0.4)); }
            .modal-sticker { position: absolute; pointer-events: none; filter: drop-shadow(0 4px 10px rgba(0, 0, 0,
            0.3)); width: 0; height: 0; display: flex; align-items: center; justify-content: center; }
            .modal-tool-row { width: 100%; margin-bottom: 16px; text-align: left; }
            .modal-tool-label { font-size: 0.85rem; font-weight: 900; color: #636e72; text-transform: uppercase;
            margin-bottom: 8px; display: flex; justify-content: space-between; font-family: 'Inter', sans-serif;
            letter-spacing: 0.5px; }
            .modal-slider { width: 100%; accent-color: var(--popup-gradient, #f1c40f); cursor: pointer; }
            .modal-countdown-bar { height: 6px; background: rgba(0, 0, 0, 0.05); width: 100%; border-radius: 3px;
            overflow: hidden; margin-bottom: 15px; }
            .modal-countdown-fill { height: 100%; background: var(--popup-gradient, #e74c3c); width: 100%;
            transform-origin: left; transition: width 0.1s linear; }
            .modal-btn-avatars { position: absolute; top: -12px; right: -8px; display: flex; gap: -8px; }
            .modal-btn-avatar { width: 24px; height: 24px; background: white; border-radius: 50%; box-shadow: 0 4px 10px
            rgba(0, 0, 0, 0.3); display: flex; align-items: center; justify-content: center; font-size: 14px; border:
            2px solid white; z-index: 5; transition: 0.2s; }
            .popup-btn:hover .modal-btn-avatar { transform: translateY(-3px); }
            .popup-card-wrapper { position: relative; display: flex; align-items: center; justify-content: center;
            z-index: 1; width: 90%; max-width: 340px; }
            .popup-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; width: 100vw; height: 100vh;
            z-index: 999999; display: flex; align-items: center; justify-content: center; background: rgba(20, 20, 30,
            0.75); backdrop-filter: blur(15px); -webkit-backdrop-filter: blur(15px); pointer-events: auto; }
            .popup-card { width: 90%; max-width: 340px; background: var(--popup-bg, #fff); border-radius: 24px; padding:
            2px; box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5); transform-origin: center; position: relative;
            overflow: hidden; z-index: 10; }
            .modal-layer-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; background-size: cover;
            background-position: center; border-radius: 22px; }
            .modal-layer-fg { position: absolute; inset: 0; z-index: 5; pointer-events: none; background-size: cover;
            background-position: center; border-radius: 22px; }
            .popup-btn-image { padding: 0 !important; background: transparent !important; box-shadow: none !important;
            overflow: visible; border: none !important; transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32,
            1.275); }
            .popup-btn-image img { width: 100%; height: auto; display: block; filter: drop-shadow(0 4px 10px rgba(0, 0,
            0, 0.3)); border-radius: 12px; }
            .popup-btn-image:active { transform: scale(0.9); }
            .popup-btn:disabled { filter: grayscale(1) brightness(0.8); cursor: not-allowed; transform: none !important;
            opacity: 0.8; box-shadow: none !important; }
            .popup-inner { background: rgba(255, 255, 255, 0.95); border-radius: 22px; padding: 20px; display: flex;
            flex-direction: column; align-items: center; text-align: center; position: relative; z-index: 2; }
            .popup-icon-wrapper { width: 70px; height: 70px; margin-bottom: 12px; border-radius: 20px; background:
            var(--popup-gradient, #f1c40f); display: flex; align-items: center; justify-content: center; box-shadow: 0
            10px 20px rgba(0, 0, 0, 0.15); font-size: 2.5rem; color: white; position: relative; }
            .popup-icon-wrapper::after { content: ''; position: absolute; inset: -4px; background: var(--popup-gradient,
            #f1c40f); border-radius: 24px; z-index: -1; opacity: 0.4; filter: blur(8px); }
            .popup-title { font-size: 1.4rem; font-weight: 900; color: #2d3436; margin-bottom: 2px; line-height: 1.2;
            font-family: 'Inter', sans-serif; }
            .popup-subtitle { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 800;
            background: var(--popup-gradient, #f1c40f); -webkit-background-clip: text; -webkit-text-fill-color:
            transparent; margin-bottom: 12px; opacity: 0.9; }
            .popup-body { font-size: 0.95rem; color: #636e72; margin-bottom: 20px; line-height: 1.5; font-family:
            'Inter', sans-serif; word-wrap: break-word; max-width: 100%; }
            .popup-body strong { color: #2d3436; font-weight: 800; }
            .popup-input { width: 100%; padding: 10px 15px; margin-bottom: 15px; border: 1px solid #dfe6e9; background:
            #f1f2f6; font-family: 'Inter', sans-serif; font-size: 1rem; color: #2d3436; border-radius: 12px; text-align:
            center; }
            .popup-input:focus { outline: none; border-color: #74b9ff; background: white; }
            .popup-actions { display: flex; gap: 10px; width: 100%; }
            .popup-btn { flex: 1; padding: 12px; border-radius: 14px; border: none; font-weight: 800; font-size: 0.9rem;
            cursor: pointer; transition: 0.2s; display: flex; align-items: center; justify-content: center; gap: 6px;
            font-family: 'Inter', sans-serif; }
            .popup-btn.primary { background: var(--popup-gradient, linear-gradient(135deg, #f1c40f, #f39c12)); color:
            white; box-shadow: 0 8px 15px -4px rgba(0, 0, 0, 0.2); }
            .popup-btn.secondary { background: #f1f2f6; color: #747d8c; }
            .popup-btn.secondary:hover { background: #dfe4ea; color: #2f3542; }
            `;
document.head.appendChild(modalStyle);