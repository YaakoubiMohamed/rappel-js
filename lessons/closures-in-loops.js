// Lesson: the classic `var` vs `let` closure-in-a-loop bug. A function created
// inside a loop doesn't remember a VALUE of `i` - it remembers an ARROW to a box.
// With `var`, there is only ONE box for `i`, shared by the whole loop, so every
// closure ends up pointing at the same (final) value. With `let`, each iteration
// gets its OWN fresh box, so each closure keeps its own value alive.
//
// Reuses every existing op: pseudo-variables 'callbackVar0/1/2' and 'callbackLet0/1/2'
// are shown via 'point-arrow', exactly like objects-this-binding.js's pseudo `this` and
// objects-shallow-copy.js's pseudo `original.adresse` - no engine changes needed.
function generateClosureLoopSteps(options) {
    const limite = (options && options.limite) || 3;

    const code = [
        `var resultatsVar = [];`,
        `for (var i = 0; i < ${limite}; i++) {`,
        `    resultatsVar.push(() => i);`,
        `}`,
        `console.log(resultatsVar.map(f => f()));`,
        ``,
        `let resultatsLet = [];`,
        `for (let i = 0; i < ${limite}; i++) {`,
        `    resultatsLet.push(() => i);`,
        `}`,
        `console.log(resultatsLet.map(f => f()));`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: 'On crée un tableau vide pour stocker les fonctions.',
            scene: { type: 'create-box', id: 'arrVar', slots: [], varName: 'resultatsVar' }
        },
        {
            line: 2,
            narration: '`var i` crée UNE SEULE boîte pour `i`, PARTAGÉE par toute la boucle.',
            scene: { type: 'create-box', id: 'ivar', slots: [0], varName: 'i' }
        }
    ];

    for (let k = 0; k < limite; k++) {
        steps.push({
            line: 3,
            narration: `On ajoute une fonction au tableau. Elle ne mémorise pas la VALEUR de i, mais une FLÈCHE vers sa boîte.`,
            scene: { type: 'push-slot', target: 'arrVar', value: `ƒ${k}() → i` }
        });
        steps.push({
            line: 3,
            narration: `Cette fonction pointe vers la boîte PARTAGÉE de \`i\`.`,
            scene: { type: 'point-arrow', varName: `callbackVar${k}`, target: 'ivar' }
        });
        if (k < limite - 1) {
            steps.push({
                line: 2,
                narration: `\`i++\` : la MÊME boîte passe à ${k + 1}.`,
                scene: { type: 'create-box', id: 'ivar', slots: [k + 1], varName: 'i' }
            });
        }
    }

    const varResult = Array(limite).fill(limite);
    steps.push({
        line: 5,
        narration: `La boucle est finie : la boîte partagée de \`i\` vaut maintenant ${limite}. TOUTES les fonctions pointaient vers elle, donc elles renvoient toutes ${limite}.`,
        scene: { type: 'log-output', value: varResult, highlightVar: 'resultatsVar' }
    });

    steps.push({
        line: 7,
        narration: 'On recommence, mais avec `let` cette fois.',
        scene: { type: 'create-box', id: 'arrLet', slots: [], varName: 'resultatsLet' }
    });

    for (let k = 0; k < limite; k++) {
        steps.push({
            line: 8,
            narration: `\`let\` donne à CE tour de boucle sa PROPRE boîte pour \`i\`, avec sa propre valeur : ${k}.`,
            scene: { type: 'create-box', id: `iLet${k}`, slots: [k], varName: 'i' }
        });
        steps.push({
            line: 9,
            narration: `On ajoute une fonction au tableau, qui pointe vers CETTE boîte précise, rien qu'à elle.`,
            scene: { type: 'push-slot', target: 'arrLet', value: `ƒ${k}() → i` }
        });
        steps.push({
            line: 9,
            narration: `Cette fonction garde sa PROPRE boîte en vie, même après la fin de la boucle.`,
            scene: { type: 'point-arrow', varName: `callbackLet${k}`, target: `iLet${k}` }
        });
    }

    const letResult = Array.from({ length: limite }, (_, i) => i);
    steps.push({
        line: 11,
        narration: `Chaque fonction a sa PROPRE boîte, jamais partagée. Résultat : [${letResult.join(', ')}].`,
        scene: { type: 'log-output', value: letResult, highlightVar: 'resultatsLet' }
    });

    const predict = {
        question: "Si on remplace SEULEMENT le `var i` par `let i` dans la première boucle, que devient le premier console.log ?",
        options: [`Toujours [${varResult.join(', ')}]`, `[${letResult.join(', ')}] - let donne une boîte par tour`, 'Une erreur'],
        correctIndex: 1
    };

    const exercise = {
        id: 'closures-in-loops-ex1',
        title: 'Corrige le compteur',
        description: "Ce code devrait créer 3 boutons qui affichent chacun leur propre numéro (0, 1, 2), mais ils affichent tous 3. Corrige-le en changeant un seul mot.",
        starterCode: `var boutons = [];\nfor (var i = 0; i < 3; i++) {\n    boutons.push(() => i);\n}\nconsole.log(boutons.map(f => f()));`,
        solution: `let boutons = [];\nfor (let i = 0; i < 3; i++) {\n    boutons.push(() => i);\n}\nconsole.log(boutons.map(f => f()));`,
        tests: [
            { check: code => code.includes('let i'), message: 'Remplace `var i` par `let i` dans le for' }
        ]
    };

    const inputs = [
        { key: 'limite', label: 'Nombre de tours', default: limite, type: 'number' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateClosureLoopSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['closures-in-loops'] = { generate: generateClosureLoopSteps };
}
