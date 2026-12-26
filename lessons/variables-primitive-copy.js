// Lesson: assigning a primitive (number, string, boolean) copies the VALUE into
// a brand new, independent box - unlike arrays/objects (see arrays-reference-sharing.js),
// which copy the ARROW and end up sharing one box.
//
// Reuses lesson-engine.js's existing ops only: 'create-box' twice (two independent
// boxes) and, for the reassignment step, 'create-box' AGAIN on the second box's id.
// computeStateAtStep() just overwrites that box's slots and re-adds the var pointing
// at the same target - harmless and correctly idempotent, since the renderer keys
// variables by name, not by how many times they were "created". No new op needed.
function generateVariableCopySteps(options) {
    const value = (options && options.value) || 10;
    const delta = (options && options.delta) || 5;
    const after = value + delta;

    const code = [
        `let score = ${value};`,
        `let scoreCopie = score;`,
        `scoreCopie = scoreCopie + ${delta};`,
        `console.log(score);`,
        `console.log(scoreCopie);`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: 'JavaScript crée une boîte pour ce nombre et donne à `score` une flèche vers elle.',
            scene: { type: 'create-box', id: 'num1', slots: [value], varName: 'score' }
        },
        {
            line: 2,
            narration: 'Pour un nombre, `=` copie la VALEUR dans une TOUTE NOUVELLE boîte. `scoreCopie` ne partage rien avec `score` - contrairement aux tableaux.',
            scene: { type: 'create-box', id: 'num2', slots: [value], varName: 'scoreCopie' }
        },
        {
            line: 3,
            narration: '`scoreCopie` change de valeur dans sa propre boîte. `score` ne le sait même pas : ce sont deux boîtes séparées depuis le début.',
            scene: { type: 'create-box', id: 'num2', slots: [after], varName: 'scoreCopie' }
        },
        {
            line: 4,
            narration: '`score` est resté intact.',
            scene: { type: 'log-output', value, highlightVar: 'score' }
        },
        {
            line: 5,
            narration: '`scoreCopie` a bien sa nouvelle valeur, dans sa propre boîte.',
            scene: { type: 'log-output', value: after, highlightVar: 'scoreCopie' }
        }
    ];

    const predict = {
        question: 'On refait la même chose, mais avec `let copie = tableau;` au lieu d\'un nombre. Le résultat est-il le même ?',
        options: ['Oui, toujours deux boîtes séparées', 'Non - les tableaux partagent la même boîte', 'Seulement si le tableau est vide'],
        correctIndex: 1
    };

    const exercise = {
        id: 'variables-primitive-copy-ex1',
        title: 'Deux variables, deux boîtes',
        description: 'Crée deux variables numériques où changer la deuxième ne change pas la première, puis affiche les deux.',
        starterCode: `let a = 5;\n// Ton code ici\n`,
        solution: `let a = 5;\nlet b = a;\nb = b + 1;\nconsole.log(a);\nconsole.log(b);`,
        tests: [
            { check: code => (code.match(/\blet\s+\w+/g) || []).length >= 2, message: 'Crée au moins deux variables avec let' },
            { check: code => (code.match(/console\.log/g) || []).length >= 2, message: 'Affiche les deux valeurs avec console.log()' }
        ]
    };

    const inputs = [
        { key: 'value', label: 'Valeur de départ', default: value, type: 'number' },
        { key: 'delta', label: 'Changement (+)', default: delta, type: 'number' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateVariableCopySteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['variables-primitive-copy'] = { generate: generateVariableCopySteps };
}
