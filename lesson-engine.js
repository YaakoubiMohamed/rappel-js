// Lesson Engine - renders window.lessonSteps[id] as a steppable, animated panel.
// Loaded lazily, only when a learner opens a "Visualiser" panel. Depends on GSAP (global `gsap`).
(function () {
    const AUTOPLAY_BASE_MS = 1400;

    function prefersReducedMotion() {
        return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    // Replays scene ops for steps[0..stepIndex) into a fresh state object.
    // Fresh replay (not incremental) keeps forward/back correctness simple for a handful of steps.
    function computeStateAtStep(steps, stepIndex) {
        // activeSlot is transient, not cumulative: the most recent highlight-slot op wins,
        // it is never "undone" by later non-highlight ops (it just stops advancing).
        const state = { boxes: {}, vars: [], consoleLines: [], activeSlot: null };
        for (let i = 0; i < stepIndex; i++) {
            const scene = steps[i].scene;
            if (scene.type === 'highlight-slot') {
                state.activeSlot = { target: scene.target, index: scene.index };
            } else if (scene.type === 'create-box') {
                // label is optional: lessons with one shared "Mémoire partagée" area (most of
                // them) don't need it, colored dots are enough. event-loop.js has 4 regions a
                // learner must tell apart by ROLE (call stack / Web APIs / two queues), where
                // color alone isn't enough - label renders as a heading on the box itself.
                state.boxes[scene.id] = { slots: scene.slots.slice(), label: scene.label };
                state.vars.push({ name: scene.varName, target: scene.id });
            } else if (scene.type === 'point-arrow') {
                state.vars.push({ name: scene.varName, target: scene.target });
            } else if (scene.type === 'push-slot') {
                state.boxes[scene.target].slots.push(scene.value);
            } else if (scene.type === 'pop-slot') {
                state.boxes[scene.target].slots.pop();
            } else if (scene.type === 'log-output') {
                const text = Array.isArray(scene.value)
                    ? `[${scene.value.map(v => `"${v}"`).join(', ')}]`
                    : String(scene.value);
                // Resolve the var's target NOW, not later at render time: a var can be
                // re-pointed by a later step (e.g. `this` in objects-this-binding.js), and
                // state.vars by then holds every entry ever added, oldest first - a plain
                // .find() from render() would grab the FIRST (stale) match for every past
                // console line, not the one that was true when THIS line was actually logged.
                let target;
                for (let j = state.vars.length - 1; j >= 0; j--) {
                    if (state.vars[j].name === scene.highlightVar) { target = state.vars[j].target; break; }
                }
                state.consoleLines.push({ text, highlightTarget: target });
            }
        }
        return state;
    }

    function mount(container, lessonId) {
        const entry = window.lessonSteps && window.lessonSteps[lessonId];
        if (!entry) {
            container.textContent = `Leçon "${lessonId}" introuvable.`;
            return;
        }

        let params = {};
        let lesson = entry.generate(params);
        let currentStep = 0;
        let speed = 1;
        let playTimer = null;
        const reduced = prefersReducedMotion();
        const dur = () => 0.35 / speed;

        // Reduced motion: jump straight to the end state (no tween, no onComplete delay)
        // rather than just a very fast tween - a fast-but-real tween still leaves a brief
        // window where "existing" DOM state lags the data, which is itself a source of bugs.
        function animateIn(el, vars) {
            if (reduced) return;
            gsap.from(el, Object.assign({ opacity: 0, duration: dur() }, vars));
        }
        function animateOut(el, after, vars) {
            if (reduced) { after(); return; }
            gsap.to(el, Object.assign({ opacity: 0, duration: dur(), onComplete: after }, vars));
        }

        container.innerHTML = `
            <div class="lesson-inputs"></div>
            <pre class="lesson-code"><code></code></pre>
            <div class="lesson-stage">
                <div class="lesson-col">
                    <h5>Variables</h5>
                    <div class="lesson-vars"></div>
                </div>
                <div class="lesson-col">
                    <h5>Mémoire partagée</h5>
                    <div class="lesson-heap"></div>
                </div>
            </div>
            <div class="lesson-console" aria-live="polite"></div>
            <p class="lesson-narration" aria-live="polite"></p>
            <div class="lesson-controls">
                <button type="button" data-action="reset" title="Recommencer">⏮</button>
                <button type="button" data-action="back" title="Pas précédent">◀</button>
                <button type="button" data-action="playpause" title="Lecture / Pause">▶</button>
                <button type="button" data-action="next" title="Pas suivant">▶▶</button>
                <label class="lesson-speed">Vitesse
                    <input type="range" name="${lessonId}-speed" data-action="speed" min="0.5" max="2" step="0.25" value="1">
                </label>
            </div>
            <div class="lesson-predict"></div>
            <div class="lesson-exercise"></div>
        `;

        const codeEl = container.querySelector('.lesson-code code');
        const varsEl = container.querySelector('.lesson-vars');
        const heapEl = container.querySelector('.lesson-heap');
        const consoleEl = container.querySelector('.lesson-console');
        const narrationEl = container.querySelector('.lesson-narration');
        const playBtn = container.querySelector('[data-action="playpause"]');

        function renderCode() {
            const lines = lesson.code.split('\n');
            // Not run through Prism.highlightElement: it would replace these per-line
            // wrapper spans with its own markup, breaking the active-line toggle below.
            codeEl.innerHTML = lines
                .map((line, i) => `<span class="lesson-line" data-line="${i + 1}">${escapeHtml(line)}</span>`)
                .join('\n');
        }

        function escapeHtml(s) {
            return s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
        }

        function boxColor(boxId, boxOrder) {
            const idx = boxOrder.indexOf(boxId);
            // shortcut: 6 distinct colors defined in lesson-engine.css; a 7th box reuses
            // color 1, which a dense lesson (closures-in-loops.js has 6) could make look
            // like two unrelated boxes share one - add more .lesson-dot-N colors if a
            // future lesson needs more than 6 boxes visible at once.
            return (idx % 6) + 1;
        }

        function render() {
            const state = computeStateAtStep(lesson.steps, currentStep);
            const boxOrder = Object.keys(state.boxes);

            // Active line
            container.querySelectorAll('.lesson-line').forEach(el => {
                const n = Number(el.dataset.line);
                el.classList.toggle('active', currentStep > 0 && n === lesson.steps[currentStep - 1].line);
            });

            // Variables column
            const existingVarKeys = new Set([...varsEl.querySelectorAll('[data-key]')].map(el => el.dataset.key));
            const desiredVarKeys = new Set(state.vars.map(v => `var:${v.name}`));
            existingVarKeys.forEach(key => {
                if (!desiredVarKeys.has(key)) {
                    const el = varsEl.querySelector(`[data-key="${key}"]`);
                    animateOut(el, () => el.remove(), { x: -10 });
                }
            });
            state.vars.forEach(v => {
                const key = `var:${v.name}`;
                let el = varsEl.querySelector(`[data-key="${key}"]`);
                const isNew = !el;
                if (isNew) {
                    el = document.createElement('div');
                    el.className = 'lesson-var-box';
                    el.dataset.key = key;
                    varsEl.appendChild(el);
                }
                el.innerHTML = `<span class="lesson-var-name">${v.name}</span> <span class="lesson-dot lesson-dot-${boxColor(v.target, boxOrder)}"></span>`;
                if (isNew) animateIn(el, { x: -10 });
            });

            // Heap column
            // :scope > [data-key] only, not [data-key] - a box's own slots also carry data-key,
            // and an unscoped query picked them up too, then tried to re-remove them after their
            // parent box's .remove() already took them out (null dereference).
            const existingBoxKeys = new Set([...heapEl.querySelectorAll(':scope > [data-key]')].map(el => el.dataset.key));
            const desiredBoxKeys = new Set(boxOrder.map(id => `box:${id}`));
            existingBoxKeys.forEach(key => {
                if (!desiredBoxKeys.has(key)) heapEl.querySelector(`[data-key="${key}"]`).remove();
            });
            boxOrder.forEach(boxId => {
                const key = `box:${boxId}`;
                let boxEl = heapEl.querySelector(`[data-key="${key}"]`);
                if (!boxEl) {
                    boxEl = document.createElement('div');
                    boxEl.className = `lesson-array-box lesson-dot-${boxColor(boxId, boxOrder)}`;
                    boxEl.dataset.key = key;
                    const label = state.boxes[boxId].label;
                    boxEl.innerHTML = (label ? `<h6 class="lesson-box-label">${escapeHtml(label)}</h6>` : '') + '<div class="lesson-slots"></div>';
                    heapEl.appendChild(boxEl);
                    animateIn(boxEl, { scale: 0.9 });
                }
                const slotsEl = boxEl.querySelector('.lesson-slots');
                const slots = state.boxes[boxId].slots;
                const existingSlotKeys = new Set([...slotsEl.querySelectorAll('[data-key]')].map(el => el.dataset.key));
                const desiredSlotKeys = new Set(slots.map((_, i) => `slot:${boxId}:${i}`));
                existingSlotKeys.forEach(key2 => {
                    if (!desiredSlotKeys.has(key2)) {
                        const el = slotsEl.querySelector(`[data-key="${key2}"]`);
                        animateOut(el, () => el.remove(), { x: 15 });
                    }
                });
                slots.forEach((value, i) => {
                    const slotKey = `slot:${boxId}:${i}`;
                    let slotEl = slotsEl.querySelector(`[data-key="${slotKey}"]`);
                    if (!slotEl) {
                        slotEl = document.createElement('span');
                        slotEl.className = 'lesson-slot';
                        slotEl.dataset.key = slotKey;
                        slotEl.textContent = value;
                        slotsEl.appendChild(slotEl);
                        animateIn(slotEl, { x: -15 });
                    } else {
                        slotEl.textContent = value;
                    }
                    slotEl.classList.toggle('lesson-slot-active', !!state.activeSlot && state.activeSlot.target === boxId && state.activeSlot.index === i);
                });
            });

            // Console
            const existingLineKeys = new Set([...consoleEl.querySelectorAll('[data-key]')].map(el => el.dataset.key));
            const desiredLineKeys = new Set(state.consoleLines.map((_, i) => `console:${i}`));
            existingLineKeys.forEach(key => {
                if (!desiredLineKeys.has(key)) consoleEl.querySelector(`[data-key="${key}"]`).remove();
            });
            state.consoleLines.forEach((line, i) => {
                const key = `console:${i}`;
                if (!consoleEl.querySelector(`[data-key="${key}"]`)) {
                    const el = document.createElement('div');
                    el.className = 'lesson-console-line';
                    el.dataset.key = key;
                    // Ties a console line back to the box it came from, via the same
                    // color dot used in the Variables column - DOM nodes, not innerHTML,
                    // since line.text can reflect learner-edited values. highlightTarget
                    // was already resolved at replay time (see computeStateAtStep), so it
                    // reflects what the var pointed to WHEN this line was logged.
                    if (line.highlightTarget) {
                        const dot = document.createElement('span');
                        dot.className = `lesson-dot lesson-dot-${boxColor(line.highlightTarget, boxOrder)}`;
                        el.appendChild(dot);
                        el.appendChild(document.createTextNode(' '));
                    }
                    el.appendChild(document.createTextNode(`> ${line.text}`));
                    consoleEl.appendChild(el);
                    animateIn(el);
                }
            });

            narrationEl.textContent = currentStep > 0 ? lesson.steps[currentStep - 1].narration : 'Clique sur ▶▶ pour commencer.';
        }

        function goTo(step) {
            currentStep = Math.max(0, Math.min(lesson.steps.length, step));
            render();
            // Reaching the last step is the one clear, unambiguous "actually went
            // through this" signal - dispatched as a DOM event rather than calling
            // into app.js directly, so this engine stays reusable without knowing
            // anything about the site's progress tracking. Harmless to fire more
            // than once (app.js's progress update is idempotent - see Math.max in
            // updateSectionProgress).
            if (currentStep === lesson.steps.length) {
                document.dispatchEvent(new CustomEvent('lesson:completed', { detail: { lessonId } }));
            }
        }

        function pause() {
            if (playTimer) { clearInterval(playTimer); playTimer = null; }
            playBtn.textContent = '▶';
        }

        function play() {
            if (currentStep >= lesson.steps.length) currentStep = 0;
            playBtn.textContent = '⏸';
            playTimer = setInterval(() => {
                if (currentStep >= lesson.steps.length) { pause(); return; }
                goTo(currentStep + 1);
            }, AUTOPLAY_BASE_MS / speed);
        }

        container.querySelector('[data-action="reset"]').addEventListener('click', () => { pause(); goTo(0); });
        container.querySelector('[data-action="back"]').addEventListener('click', () => { pause(); goTo(currentStep - 1); });
        container.querySelector('[data-action="next"]').addEventListener('click', () => { pause(); goTo(currentStep + 1); });
        container.querySelector('[data-action="playpause"]').addEventListener('click', () => { playTimer ? pause() : play(); });
        container.querySelector('[data-action="speed"]').addEventListener('input', e => {
            speed = Number(e.target.value);
            if (playTimer) { pause(); play(); }
        });

        container.addEventListener('keydown', e => {
            if (e.key === 'ArrowRight') { pause(); goTo(currentStep + 1); e.preventDefault(); }
            else if (e.key === 'ArrowLeft') { pause(); goTo(currentStep - 1); e.preventDefault(); }
            else if (e.key === ' ') { playTimer ? pause() : play(); e.preventDefault(); }
            else if (e.key === 'Home') { pause(); goTo(0); e.preventDefault(); }
        });
        container.setAttribute('tabindex', '0');

        // Driven entirely by this lesson's own lesson.inputs descriptor, so each lesson's
        // real parameters (items/pushValue for arrays, value/delta for numbers, limite for
        // loops, a/b for call-stack, ...) get their own matching UI - a hardcoded single
        // shape here previously meant "Appliquer" silently did nothing on 7 of 9 lessons,
        // since their generate() functions just ignored the wrong-shaped params object.
        function renderInputs() {
            const inputsEl = container.querySelector('.lesson-inputs');
            const fields = lesson.inputs || [];
            if (fields.length === 0) {
                inputsEl.innerHTML = '';
                return;
            }
            inputsEl.innerHTML = fields.map(f => `
                <label>${escapeHtml(f.label)}
                    <input type="text" name="${lessonId}-${f.key}" class="lesson-input-field" data-key="${f.key}" data-type="${f.type || 'text'}" value="${escapeHtml(String(f.default))}">
                </label>
            `).join('') + '<button type="button" class="lesson-apply">Appliquer</button>';

            inputsEl.querySelector('.lesson-apply').addEventListener('click', () => {
                const newParams = {};
                inputsEl.querySelectorAll('.lesson-input-field').forEach(el => {
                    const raw = el.value.trim();
                    if (el.dataset.type === 'list') {
                        newParams[el.dataset.key] = raw.split(',').map(s => s.trim()).filter(Boolean);
                    } else if (el.dataset.type === 'number-list') {
                        // Distinct from 'list': array-reduce's accumulator uses +, which
                        // concatenates strings instead of adding if these aren't real numbers.
                        newParams[el.dataset.key] = raw.split(',').map(s => Number(s.trim())).filter(n => !Number.isNaN(n));
                    } else if (el.dataset.type === 'number') {
                        newParams[el.dataset.key] = Number(raw);
                    } else {
                        newParams[el.dataset.key] = raw;
                    }
                });
                params = newParams;
                lesson = entry.generate(params);
                pause();
                currentStep = 0;
                renderCode();
                renderPredict();
                render();
            });
        }

        function renderPredict() {
            const p = lesson.predict;
            const predictEl = container.querySelector('.lesson-predict');
            predictEl.innerHTML = `
                <h5>Devine le résultat</h5>
                <p>${p.question}</p>
                ${p.options.map((opt, i) => `
                    <label class="lesson-predict-option">
                        <input type="radio" name="predict-${lessonId}" value="${i}"> ${opt}
                    </label>
                `).join('')}
                <button type="button" class="lesson-predict-check">Vérifier</button>
                <p class="lesson-predict-result"></p>
            `;
            predictEl.querySelector('.lesson-predict-check').addEventListener('click', () => {
                const picked = predictEl.querySelector('input:checked');
                const resultEl = predictEl.querySelector('.lesson-predict-result');
                if (!picked) { resultEl.textContent = 'Choisis une réponse.'; return; }
                const correct = Number(picked.value) === p.correctIndex;
                resultEl.textContent = correct ? '✅ Exact !' : `❌ Pas tout à fait. Relance la visualisation pour revoir pourquoi.`;
                resultEl.className = `lesson-predict-result ${correct ? 'correct' : 'incorrect'}`;
            });
        }

        function renderExercise() {
            const ex = lesson.exercise;
            const exEl = container.querySelector('.lesson-exercise');
            exEl.innerHTML = `
                <h5>À toi de jouer : ${escapeHtml(ex.title)}</h5>
                <p>${escapeHtml(ex.description)}</p>
                <textarea class="lesson-exercise-code" name="${ex.id}-code" spellcheck="false"></textarea>
                <div class="lesson-exercise-actions">
                    <button type="button" class="lesson-exercise-check">Vérifier</button>
                    <button type="button" class="lesson-exercise-solution">Voir la solution</button>
                </div>
                <ul class="lesson-exercise-result"></ul>
                <pre class="lesson-exercise-solution-code" hidden></pre>
            `;
            // textContent only below: starterCode/solution can contain user-influenced text, never parsed as HTML.
            exEl.querySelector('.lesson-exercise-code').value = ex.starterCode;
            exEl.querySelector('.lesson-exercise-solution-code').textContent = ex.solution;

            exEl.querySelector('.lesson-exercise-check').addEventListener('click', () => {
                const code = exEl.querySelector('.lesson-exercise-code').value;
                const resultEl = exEl.querySelector('.lesson-exercise-result');
                resultEl.innerHTML = '';
                ex.tests.forEach(t => {
                    const passed = t.check(code);
                    const li = document.createElement('li');
                    li.className = passed ? 'test-pass' : 'test-fail';
                    li.textContent = `${passed ? '✓' : '✗'} ${t.message}`;
                    resultEl.appendChild(li);
                });
            });
            exEl.querySelector('.lesson-exercise-solution').addEventListener('click', () => {
                exEl.querySelector('.lesson-exercise-solution-code').hidden = false;
            });
        }

        renderInputs();
        renderCode();
        renderPredict();
        renderExercise();
        render();
    }

    window.LessonEngine = { mount, computeStateAtStep };
})();
