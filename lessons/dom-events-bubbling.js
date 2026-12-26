// Lesson: a click doesn't just reach the element you clicked - it then travels
// UP through every ancestor (bubbling), running any listener it finds along the
// way. Never down to children, only up to parents.
//
// No new engine ops: the ancestor chain (target -> parent -> document) is one box
// whose slots are already in bubbling order, and 'highlight-slot' (from
// array-map.js) shows the event visiting each one in turn - same technique, applied
// to a DOM path instead of an array.
function generateBubblingSteps() {
    const code = [
        `// HTML : <div id="outer"><button id="inner">Clique-moi</button></div>`,
        ``,
        `document.getElementById('outer').addEventListener('click', () => {`,
        `    console.log('outer entendu');`,
        `});`,
        ``,
        `document.getElementById('inner').addEventListener('click', () => {`,
        `    console.log('inner entendu');`,
        `});`,
        ``,
        `document.getElementById('inner').click();`
    ].join('\n');

    const steps = [
        {
            line: 11,
            narration: "Quand on clique sur le bouton, l'événement atteint d'abord sa CIBLE (l'élément cliqué), puis REMONTE vers ses parents, un par un. C'est la \"propagation\" (bubbling).",
            scene: { type: 'create-box', id: 'path', label: 'Chemin de propagation (du clic vers le haut)', slots: ['button#inner (la cible)', 'div#outer', 'document'], varName: 'chemin' }
        },
        {
            line: 11,
            narration: "L'événement commence à sa CIBLE : le bouton #inner, celui qu'on a vraiment cliqué.",
            scene: { type: 'highlight-slot', target: 'path', index: 0 }
        },
        {
            line: 8,
            narration: "Le gestionnaire (listener) posé sur #inner s'exécute.",
            scene: { type: 'log-output', value: 'inner entendu' }
        },
        {
            line: 11,
            narration: "L'événement REMONTE vers le parent : la div #outer. C'est la phase de BUBBLING.",
            scene: { type: 'highlight-slot', target: 'path', index: 1 }
        },
        {
            line: 4,
            narration: "#outer a AUSSI un gestionnaire de clic ! Il s'exécute à son tour, même si on n'a pas cliqué directement dessus.",
            scene: { type: 'log-output', value: 'outer entendu' }
        },
        {
            line: 11,
            narration: "L'événement continue de remonter jusqu'à `document` (et au-delà, jusqu'à `window`), mais aucun gestionnaire n'y est posé ici : rien de plus ne se passe.",
            scene: { type: 'highlight-slot', target: 'path', index: 2 }
        }
    ];

    const predict = {
        question: "Si on clique directement sur la div #outer (pas sur le bouton), le gestionnaire de #inner s'exécute-t-il ?",
        options: ['Oui, toujours', "Non - seul le gestionnaire de l'élément cliqué et de ses PARENTS s'exécute, jamais celui d'un enfant", 'Seulement si on clique très vite'],
        correctIndex: 1
    };

    const exercise = {
        id: 'dom-events-bubbling-ex1',
        title: 'Un troisième niveau',
        description: "Ajoute un gestionnaire de clic sur `document.body` qui affiche 'body entendu'. Il devrait s'exécuter en dernier si on clique sur le bouton.",
        starterCode: `document.getElementById('outer').addEventListener('click', () => {\n    console.log('outer entendu');\n});\ndocument.getElementById('inner').addEventListener('click', () => {\n    console.log('inner entendu');\n});\n// Ton code ici`,
        solution: `document.getElementById('outer').addEventListener('click', () => {\n    console.log('outer entendu');\n});\ndocument.getElementById('inner').addEventListener('click', () => {\n    console.log('inner entendu');\n});\ndocument.body.addEventListener('click', () => {\n    console.log('body entendu');\n});`,
        tests: [
            { check: code => code.includes('document.body.addEventListener'), message: 'Ajoute un gestionnaire sur document.body' },
            { check: code => code.includes('body entendu'), message: "Affiche 'body entendu' dans ce gestionnaire" }
        ]
    };

    return { code, steps, predict, exercise, inputs: [] };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateBubblingSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['dom-events-bubbling'] = { generate: generateBubblingSteps };
}
