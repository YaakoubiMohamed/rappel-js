// Lesson: Strings are immutable - toUpperCase() returns a NEW string,
// it never changes the original. Reuses lesson-engine.js's existing
// 'create-box' / 'log-output' ops only - no point-arrow, no push/pop,
// no engine changes needed: two independent boxes, never shared.
function generateStringImmutabilitySteps(options) {
    const value = (options && options.value) || 'alice';
    const upper = value.toUpperCase();

    const code = [
        `let prenom = "${value}";`,
        `let prenomMaj = prenom.toUpperCase();`,
        `console.log(prenom);`,
        `console.log(prenomMaj);`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: "JavaScript crée une boîte pour cette chaîne et donne à `prenom` une flèche vers elle.",
            scene: { type: 'create-box', id: 'str1', slots: [value], varName: 'prenom' }
        },
        {
            line: 2,
            narration: "`toUpperCase()` ne modifie jamais la boîte d'origine : il en crée une TOUTE NOUVELLE et la renvoie. `prenomMaj` pointe vers cette nouvelle boîte, pas vers celle de `prenom`.",
            scene: { type: 'create-box', id: 'str2', slots: [upper], varName: 'prenomMaj' }
        },
        {
            line: 3,
            narration: "`prenom` pointe toujours vers sa boîte d'origine, inchangée.",
            scene: { type: 'log-output', value, highlightVar: 'prenom' }
        },
        {
            line: 4,
            narration: "`prenomMaj` pointe vers sa propre boîte, indépendante de celle de `prenom`.",
            scene: { type: 'log-output', value: upper, highlightVar: 'prenomMaj' }
        }
    ];

    const predict = {
        question: 'Si on appelle `prenom.toUpperCase()` plusieurs fois de suite, `prenom` est-il modifié ?',
        options: ['Oui, à chaque appel', 'Non, jamais - une string ne change jamais', 'Seulement au premier appel'],
        correctIndex: 1
    };

    const exercise = {
        id: 'strings-immutability-ex1',
        title: 'Garder les deux versions',
        description: "Écris le code pour afficher à la fois la version originale et la version en minuscules de `texte`, sans perdre l'originale.",
        starterCode: `let texte = "Bonjour";\n// Ton code ici\n`,
        solution: `let texte = "Bonjour";\nlet texteMinuscule = texte.toLowerCase();\nconsole.log(texte);\nconsole.log(texteMinuscule);`,
        tests: [
            { check: code => code.includes('toLowerCase'), message: 'Utilise toLowerCase()' },
            { check: code => (code.match(/console\.log/g) || []).length >= 2, message: 'Affiche les deux versions avec console.log()' }
        ]
    };

    const inputs = [
        { key: 'value', label: 'Mot de départ', default: value, type: 'text' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateStringImmutabilitySteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['strings-immutability'] = { generate: generateStringImmutabilitySteps };
}
