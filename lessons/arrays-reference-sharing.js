// Lesson: Arrays in memory - why two variables can share one array.
// Pure data/logic only - no DOM. lesson-engine.js renders what this returns.
function generateArrayReferenceSteps(options) {
    const items = (options && options.items) || ['pomme', 'banane'];
    const pushValue = (options && options.pushValue) || 'kiwi';
    const quoted = items.map(v => `"${v}"`).join(', ');
    const afterPush = [...items, pushValue];

    const code = [
        `let fruits = [${quoted}];`,
        `let panier = fruits;`,
        `panier.push("${pushValue}");`,
        `console.log(fruits);`,
        `fruits.pop();`,
        `console.log(panier.length);`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: "JavaScript crée le tableau dans une zone de stockage partagée et donne à `fruits` une flèche qui pointe vers lui.",
            scene: { type: 'create-box', id: 'arr1', slots: items.slice(), varName: 'fruits' }
        },
        {
            line: 2,
            narration: "`panier` ne reçoit pas une copie. Il reçoit la même flèche. Deux noms pointent maintenant vers un seul tableau.",
            scene: { type: 'point-arrow', varName: 'panier', target: 'arr1' }
        },
        {
            line: 3,
            narration: "`push` modifie le tableau lui-même. Comme `fruits` et `panier` pointent vers le même tableau, les deux voient le nouvel élément.",
            scene: { type: 'push-slot', target: 'arr1', value: pushValue }
        },
        {
            line: 4,
            narration: "`fruits` n'a jamais été réaffecté, mais il montre quand même le nouvel élément : il a toujours pointé vers ce même tableau.",
            scene: { type: 'log-output', value: afterPush, highlightVar: 'fruits' }
        },
        {
            line: 5,
            narration: "`pop` retire le dernier élément du tableau partagé.",
            scene: { type: 'pop-slot', target: 'arr1' }
        },
        {
            line: 6,
            narration: "`panier` voit aussi la taille réduite : même tableau, même longueur.",
            scene: { type: 'log-output', value: items.length, highlightVar: 'panier' }
        }
    ];

    const predict = {
        question: 'Si on écrivait `let copie = fruits; copie.push("x");`, que vaudrait `fruits.length` ?',
        options: [items.length, items.length + 1, 'erreur'],
        correctIndex: 1
    };

    const exercise = {
        id: 'arrays-reference-sharing-ex1',
        title: 'Copier un tableau pour de vrai',
        description: 'Corrige le code pour que modifier `copie` ne modifie plus `original`.',
        starterCode: `let original = ["a", "b"];\nlet copie = original;\ncopie.push("c");\nconsole.log(original.length);`,
        solution: `let original = ["a", "b"];\nlet copie = [...original];\ncopie.push("c");\nconsole.log(original.length);`,
        tests: [
            { check: code => code.includes('...') || code.includes('.slice()') || code.includes('concat'), message: 'Utilise une vraie copie : [...original], original.slice() ou original.concat()' }
        ]
    };

    const inputs = [
        { key: 'items', label: 'Tableau de départ', default: items.join(', '), type: 'list' },
        { key: 'pushValue', label: 'Élément ajouté', default: pushValue, type: 'text' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateArrayReferenceSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['arrays-reference-sharing'] = { generate: generateArrayReferenceSteps };
}
