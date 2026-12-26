// Lesson: nested function calls stack up, and unwind in reverse order (LIFO -
// Last In, First Out). The function called LAST is the one that finishes FIRST.
//
// A call stack is just a box whose slots only ever change at ONE end - exactly
// what 'push-slot' (a call starts) / 'pop-slot' (a call returns) already do for
// arrays. No new engine op needed: the stack IS a box, slots ARE frames.
function generateCallStackSteps(options) {
    const a = (options && options.a) ?? 2;
    const b = (options && options.b) ?? 3;
    const sum = a + b;
    const result = sum * 2;

    const code = [
        `function double(n) {`,
        `    return n * 2;`,
        `}`,
        ``,
        `function addAndDouble(a, b) {`,
        `    const sum = a + b;`,
        `    return double(sum);`,
        `}`,
        ``,
        `console.log(addAndDouble(${a}, ${b}));`
    ].join('\n');

    const steps = [
        {
            line: 10,
            narration: 'Au départ, la pile d\'appels est vide : on est au niveau global du programme.',
            scene: { type: 'create-box', id: 'stack1', slots: [], varName: 'pile' }
        },
        {
            line: 10,
            narration: `On appelle \`addAndDouble(${a}, ${b})\`. Une nouvelle "frame" (le bloc de mémoire de cet appel) est EMPILÉE sur la pile d'appels.`,
            scene: { type: 'push-slot', target: 'stack1', value: `addAndDouble(${a}, ${b})` }
        },
        {
            line: 6,
            narration: `À l'intérieur, \`sum\` vaut ${a} + ${b} = ${sum}.`,
            scene: { type: 'check-condition' }
        },
        {
            line: 7,
            narration: `On appelle \`double(${sum})\`. Une NOUVELLE frame s'empile PAR-DESSUS celle de \`addAndDouble\`, qui reste en pause, en attente.`,
            scene: { type: 'push-slot', target: 'stack1', value: `double(${sum})` }
        },
        {
            line: 2,
            narration: `\`double(${sum})\` termine et renvoie ${result}. Sa frame est DÉPILÉE la première : c'est la DERNIÈRE frame empilée qui termine en PREMIÈRE (LIFO).`,
            scene: { type: 'pop-slot', target: 'stack1' }
        },
        {
            line: 7,
            narration: `\`addAndDouble\` reprend là où il s'était arrêté, avec le résultat de \`double\`, et renvoie ${result} à son tour.`,
            scene: { type: 'pop-slot', target: 'stack1' }
        },
        {
            line: 10,
            narration: `La pile est vide : on est revenu au niveau global. \`console.log\` affiche ${result}.`,
            scene: { type: 'log-output', value: result }
        }
    ];

    const predict = {
        question: "Si `double()` plantait avec une erreur, que devient la frame de `addAndDouble`, qui était en attente ?",
        options: ['Elle continue normalement, comme si de rien n\'était', "Elle est aussi retirée de la pile : l'erreur remonte jusqu'à elle", 'Elle reste bloquée sur la pile pour toujours'],
        correctIndex: 1
    };

    const exercise = {
        id: 'call-stack-ex1',
        title: 'Une fonction qui en appelle une autre',
        description: 'Écris une fonction `carre(n)` qui retourne n*n, puis une fonction `carreDouble(n)` qui appelle carre(n) et double le résultat. Affiche carreDouble(3).',
        starterCode: `// Ton code ici\n`,
        solution: `function carre(n) {\n    return n * n;\n}\nfunction carreDouble(n) {\n    return carre(n) * 2;\n}\nconsole.log(carreDouble(3));`,
        tests: [
            { check: code => (code.match(/function\s+\w+/g) || []).length >= 2, message: 'Écris deux fonctions' },
            { check: code => code.includes('console.log'), message: 'Affiche le résultat avec console.log()' }
        ]
    };

    const inputs = [
        { key: 'a', label: 'Premier nombre', default: a, type: 'number' },
        { key: 'b', label: 'Deuxième nombre', default: b, type: 'number' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateCallStackSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['call-stack'] = { generate: generateCallStackSteps };
}
