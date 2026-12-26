// Lesson: map() builds a brand new array, one element at a time, by running
// the callback on each item of the original - which it never touches.
//
// Introduces ONE new scene op beyond arrays-reference-sharing.js/strings-immutability.js:
// 'highlight-slot', marking which input slot map() is "currently" reading.
// Everything else (the growing output array) reuses 'create-box' + 'push-slot' exactly
// as in the Arrays reference-sharing lesson.
function generateMapSteps(options) {
    const items = (options && options.items) || [1, 2, 3];
    const squares = items.map(n => n * n);

    const code = [
        `let nombres = [${items.join(', ')}];`,
        `let carres = nombres.map(n => n * n);`,
        `console.log(carres);`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: 'JavaScript crée le tableau de départ.',
            scene: { type: 'create-box', id: 'in1', slots: items.slice(), varName: 'nombres' }
        },
        {
            line: 2,
            narration: '`map()` crée un NOUVEAU tableau vide pour recevoir les résultats, un par un. `nombres` ne bouge pas.',
            scene: { type: 'create-box', id: 'out1', slots: [], varName: 'carres' }
        }
    ];

    items.forEach((n, i) => {
        steps.push({
            line: 2,
            narration: i === 0
                ? `map() lit le 1er élément : n = ${n}.`
                : i === items.length - 1
                    ? `Dernier élément : n = ${n}.`
                    : `Élément suivant : n = ${n}.`,
            scene: { type: 'highlight-slot', target: 'in1', index: i }
        });
        steps.push({
            line: 2,
            narration: `Le callback calcule ${n} × ${n} = ${squares[i]}, qui est ajouté au nouveau tableau.`,
            scene: { type: 'push-slot', target: 'out1', value: squares[i] }
        });
    });

    steps.push({
        line: 3,
        narration: '`carres` contient le résultat complet. `nombres` n\'a jamais changé.',
        scene: { type: 'log-output', value: squares, highlightVar: 'carres' }
    });

    const predict = {
        question: 'Après `nombres.map(n => n * n)`, que vaut `nombres` ?',
        options: [`[${items.join(', ')}] - inchangé`, `[${squares.join(', ')}] - modifié aussi`, 'undefined'],
        correctIndex: 0
    };

    const exercise = {
        id: 'array-map-ex1',
        title: 'Filtrer les nombres pairs',
        description: 'Utilise filter() pour garder seulement les nombres pairs de `[1,2,3,4,5,6]`, puis affiche le résultat.',
        starterCode: `let nombres = [1, 2, 3, 4, 5, 6];\n// Ton code ici\n`,
        solution: `let nombres = [1, 2, 3, 4, 5, 6];\nlet pairs = nombres.filter(n => n % 2 === 0);\nconsole.log(pairs);`,
        tests: [
            { check: code => code.includes('.filter('), message: 'Utilise filter()' },
            { check: code => code.includes('%'), message: 'Vérifie si le nombre est pair avec %' },
            { check: code => code.includes('console.log'), message: 'Affiche le résultat avec console.log()' }
        ]
    };

    const inputs = [
        { key: 'items', label: 'Tableau de départ', default: items.join(', '), type: 'number-list' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateMapSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['array-map'] = { generate: generateMapSteps };
}
