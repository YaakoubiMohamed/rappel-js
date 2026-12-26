// Lesson: a for-loop's condition is checked BEFORE every single iteration, including
// the one that stops the loop - not once at the start. Learners lose track of exactly
// when that check happens, so each check gets its own explicit step.
//
// Reuses every existing op: the counter `i` is a box re-created each increment (same
// trick as variables-primitive-copy.js's reassignment). The condition-check steps use
// scene type 'check-condition', which computeStateAtStep() has no branch for - an
// unrecognized type is already a safe no-op there, so a narration-only step (advance
// the active line and the explanation, touch nothing else) needs no engine change.
function generateLoopSteps(options) {
    const limite = (options && options.limite) || 3;

    const code = [
        `for (let i = 0; i < ${limite}; i++) {`,
        `    console.log(i);`,
        `}`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: 'JavaScript initialise `i` à 0, une seule fois, avant la première vérification.',
            scene: { type: 'create-box', id: 'i1', slots: [0], varName: 'i' }
        }
    ];

    for (let i = 0; i < limite; i++) {
        steps.push({
            line: 1,
            narration: `JavaScript vérifie la condition : i < ${limite} ? ${i} < ${limite} → VRAI, on entre dans le corps de la boucle.`,
            scene: { type: 'check-condition', result: true }
        });
        steps.push({
            line: 2,
            narration: `Le corps de la boucle s'exécute : console.log(i) affiche ${i}.`,
            scene: { type: 'log-output', value: i, highlightVar: 'i' }
        });
        steps.push({
            line: 1,
            narration: `\`i++\` s'exécute : i passe à ${i + 1}.`,
            scene: { type: 'create-box', id: 'i1', slots: [i + 1], varName: 'i' }
        });
    }

    steps.push({
        line: 1,
        narration: `JavaScript revérifie la condition : i < ${limite} ? ${limite} < ${limite} → FAUX. La boucle s'arrête ici, SANS exécuter le corps une fois de plus.`,
        scene: { type: 'check-condition', result: false }
    });

    const predict = {
        question: `Si on change la condition en \`i <= ${limite}\` au lieu de \`i < ${limite}\`, combien de fois le corps de la boucle s'exécute-t-il ?`,
        options: [`${limite} fois`, `${limite + 1} fois`, 'Une boucle infinie'],
        correctIndex: 1
    };

    const exercise = {
        id: 'loops-stepping-ex1',
        title: 'De 1 à 5',
        description: 'Écris une boucle for qui affiche les nombres de 1 à 5 inclus.',
        starterCode: `// Ton code ici\n`,
        solution: `for (let i = 1; i <= 5; i++) {\n    console.log(i);\n}`,
        tests: [
            { check: code => code.includes('for'), message: 'Utilise une boucle for' },
            { check: code => code.includes('<=') || code.includes('< 6'), message: 'La condition doit inclure 5 (i <= 5 ou i < 6)' },
            { check: code => code.includes('console.log'), message: 'Affiche chaque nombre avec console.log()' }
        ]
    };

    const inputs = [
        { key: 'limite', label: 'Nombre de tours', default: limite, type: 'number' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateLoopSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['loops-stepping'] = { generate: generateLoopSteps };
}
