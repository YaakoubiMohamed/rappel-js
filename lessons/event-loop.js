// Lesson: why setTimeout(fn, 0) runs AFTER an already-resolved Promise's .then(),
// even though both are "async" and the timer has no delay. The event loop always
// drains the ENTIRE microtask queue before taking even one task from the task queue.
//
// Uses 4 boxes (call stack, Web APIs, microtask queue, task queue), each with a
// 'label' so they're told apart by ROLE, not just color - the one new engine piece
// this lesson needed (lesson-engine.js's create-box 'label' field). Growth/shrink of
// each box reuses push-slot/pop-slot exactly as in every other lesson; the "event
// loop checks: is the stack empty? Are there microtasks?" moments reuse the
// narration-only 'check-condition' no-op from loops-stepping.js / closures-in-loops.js.
//
// This lesson's steps are hand-authored, like every other lesson in this course -
// it does NOT run real code through a tracer. See sandbox-worker.js for the separate,
// unrelated safety sandbox: it runs code start-to-finish in one shot and has no
// concept of a pausable, inspectable call stack or event loop.
function generateEventLoopSteps() {
    const code = [
        `console.log('1: sync start');`,
        ``,
        `setTimeout(() => {`,
        `    console.log('2: setTimeout callback');`,
        `}, 0);`,
        ``,
        `Promise.resolve().then(() => {`,
        `    console.log('3: promise callback');`,
        `});`,
        ``,
        `console.log('4: sync end');`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: "4 zones à suivre : la Pile d'appels (ce qui s'exécute maintenant), les Web APIs (minuteurs, requêtes...), la File des microtâches (callbacks de Promise) et la File des tâches (callbacks de setTimeout).",
            scene: { type: 'create-box', id: 'stack', label: "Pile d'appels", slots: [], varName: 'pile' }
        },
        {
            line: 1,
            narration: 'Les Web APIs : gérées par le navigateur, en dehors de JavaScript.',
            scene: { type: 'create-box', id: 'webapi', label: 'Web APIs', slots: [], varName: 'apis' }
        },
        {
            line: 1,
            narration: 'La file des microtâches : callbacks de Promise, TOUJOURS traités en PRIORITÉ.',
            scene: { type: 'create-box', id: 'micro', label: 'File des microtâches', slots: [], varName: 'microQ' }
        },
        {
            line: 1,
            narration: 'La file des tâches : callbacks de setTimeout, traités seulement quand la pile ET la file des microtâches sont VIDES.',
            scene: { type: 'create-box', id: 'macro', label: 'File des tâches', slots: [], varName: 'macroQ' }
        },
        {
            line: 1,
            narration: 'Le script démarre : une frame pour le code principal est empilée.',
            scene: { type: 'push-slot', target: 'stack', value: 'script principal' }
        },
        {
            line: 1,
            narration: "console.log('1') s'exécute immédiatement, en synchrone.",
            scene: { type: 'log-output', value: '1: sync start' }
        },
        {
            line: 3,
            narration: 'setTimeout envoie son callback aux Web APIs, qui démarrent un minuteur de 0ms. Le script continue SANS attendre.',
            scene: { type: 'push-slot', target: 'webapi', value: 'setTimeout callback' }
        },
        {
            line: 7,
            narration: "Promise.resolve() est DÉJÀ résolue : son callback .then() va DIRECTEMENT dans la file des microtâches - pas besoin de passer par les Web APIs.",
            scene: { type: 'push-slot', target: 'micro', value: 'then callback' }
        },
        {
            line: 11,
            narration: "console.log('4') s'exécute : toujours en synchrone, AVANT tout callback.",
            scene: { type: 'log-output', value: '4: sync end' }
        },
        {
            line: 11,
            narration: "Le script principal est terminé. La pile d'appels est VIDE.",
            scene: { type: 'pop-slot', target: 'stack' }
        },
        {
            line: 11,
            narration: "L'event loop vérifie : pile vide ? OUI. Microtâches en attente ? OUI (le callback de la Promise). PRIORITÉ aux microtâches.",
            scene: { type: 'check-condition' }
        },
        {
            line: 7,
            narration: 'Le callback .then() quitte la file des microtâches...',
            scene: { type: 'pop-slot', target: 'micro' }
        },
        {
            line: 7,
            narration: '...et est empilé sur la pile d\'appels pour s\'exécuter.',
            scene: { type: 'push-slot', target: 'stack', value: 'then callback' }
        },
        {
            line: 8,
            narration: "console.log('3') s'exécute.",
            scene: { type: 'log-output', value: '3: promise callback' }
        },
        {
            line: 8,
            narration: 'Le callback .then() termine. Pile vide à nouveau.',
            scene: { type: 'pop-slot', target: 'stack' }
        },
        {
            line: 8,
            narration: "L'event loop revérifie : microtâches en attente ? NON, la file est vide. Il passe à la file des TÂCHES (macrotâches).",
            scene: { type: 'check-condition' }
        },
        {
            line: 3,
            narration: 'Le minuteur de 0ms est écoulé : le callback de setTimeout quitte les Web APIs...',
            scene: { type: 'pop-slot', target: 'webapi' }
        },
        {
            line: 3,
            narration: "...et attend son tour dans la file des tâches.",
            scene: { type: 'push-slot', target: 'macro', value: 'setTimeout callback' }
        },
        {
            line: 3,
            narration: "L'event loop prend UNE tâche de la file...",
            scene: { type: 'pop-slot', target: 'macro' }
        },
        {
            line: 3,
            narration: '...et la place sur la pile d\'appels.',
            scene: { type: 'push-slot', target: 'stack', value: 'setTimeout callback' }
        },
        {
            line: 4,
            narration: "console.log('2') s'exécute enfin - EN DERNIER, même si son délai était de 0ms !",
            scene: { type: 'log-output', value: '2: setTimeout callback' }
        },
        {
            line: 4,
            narration: 'Terminé. Pile vide. Programme fini : ordre réel = 1, 4, 3, 2.',
            scene: { type: 'pop-slot', target: 'stack' }
        }
    ];

    const predict = {
        question: 'Si on change le délai du setTimeout à 1000ms au lieu de 0ms, le callback de la Promise s\'exécuterait-il quand même AVANT ?',
        options: ['Oui, toujours - les microtâches passent toujours avant les macrotâches', 'Non, ça dépendrait du délai', 'Ça serait aléatoire'],
        correctIndex: 0
    };

    const exercise = {
        id: 'event-loop-ex1',
        title: 'Prédire un ordre asynchrone',
        description: "Écris un setTimeout(…, 0) ET un Promise.resolve().then(…), chacun avec son propre console.log, entre deux console.log directs. Vérifie que l'ordre affiché est bien : synchrone, synchrone, Promise, setTimeout.",
        starterCode: `console.log('a');\n// Ajoute ton setTimeout et ta Promise ici\nconsole.log('b');`,
        solution: `console.log('a');\nsetTimeout(() => console.log('setTimeout'), 0);\nPromise.resolve().then(() => console.log('promise'));\nconsole.log('b');`,
        tests: [
            { check: code => code.includes('setTimeout'), message: 'Utilise setTimeout()' },
            { check: code => code.includes('Promise'), message: 'Utilise une Promise (Promise.resolve().then(...))' },
            { check: code => (code.match(/console\.log/g) || []).length >= 4, message: 'Utilise au moins 4 console.log()' }
        ]
    };

    return { code, steps, predict, exercise, inputs: [] };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateEventLoopSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['event-loop'] = { generate: generateEventLoopSteps };
}
