// Lesson: reduce() keeps ONE running value (the accumulator), updated once per
// element, instead of building a parallel array like map() does.
//
// Combines two tricks already proven in other lessons: 'highlight-slot' (from
// array-map.js) marks which input element is being read, and re-using 'create-box'
// on the same id (from variables-primitive-copy.js / loops-stepping.js) updates the
// accumulator's displayed value each step. No engine changes needed.
function generateReduceSteps(options) {
    const items = (options && options.items) || [1, 2, 3, 4];

    const code = [
        `let nombres = [${items.join(', ')}];`,
        `let somme = nombres.reduce((acc, n) => acc + n, 0);`,
        `console.log(somme);`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: 'JavaScript crée le tableau de départ.',
            scene: { type: 'create-box', id: 'in1', slots: items.slice(), varName: 'nombres' }
        },
        {
            line: 2,
            narration: '`reduce()` commence avec UN SEUL accumulateur `acc`, initialisé à 0 - la valeur de départ qu\'on lui a donnée.',
            scene: { type: 'create-box', id: 'acc1', slots: [0], varName: 'acc' }
        }
    ];

    let total = 0;
    items.forEach((n, i) => {
        steps.push({
            line: 2,
            narration: `reduce() lit l'élément suivant : n = ${n}.`,
            scene: { type: 'highlight-slot', target: 'in1', index: i }
        });
        total += n;
        steps.push({
            line: 2,
            narration: `Le callback calcule acc + n = ${total - n} + ${n} = ${total}. \`acc\` devient ${total} - contrairement à map(), il n'y a qu'UNE seule boîte qui change, pas un nouveau tableau.`,
            scene: { type: 'create-box', id: 'acc1', slots: [total], varName: 'acc' }
        });
    });

    steps.push({
        line: 3,
        narration: `\`somme\` vaut ${total} : le résultat final accumulé.`,
        scene: { type: 'log-output', value: total, highlightVar: 'acc' }
    });

    const predict = {
        question: "Si on enlève le `0` final (pas de valeur initiale), avec quoi `acc` commence-t-il ?",
        options: ['Toujours 0', 'Le PREMIER élément du tableau', 'undefined'],
        correctIndex: 1
    };

    const exercise = {
        id: 'array-reduce-ex1',
        title: 'Calculer un produit',
        description: 'Utilise reduce() pour calculer le PRODUIT de tous les nombres de `[1, 2, 3, 4]` (1 × 2 × 3 × 4), puis affiche le résultat.',
        starterCode: `let nombres = [1, 2, 3, 4];\n// Ton code ici\n`,
        solution: `let nombres = [1, 2, 3, 4];\nlet produit = nombres.reduce((acc, n) => acc * n, 1);\nconsole.log(produit);`,
        tests: [
            { check: code => code.includes('.reduce('), message: 'Utilise reduce()' },
            { check: code => code.includes('console.log'), message: 'Affiche le résultat avec console.log()' }
        ]
    };

    const inputs = [
        { key: 'items', label: 'Tableau de départ', default: items.join(', '), type: 'number-list' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateReduceSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['array-reduce'] = { generate: generateReduceSteps };
}
