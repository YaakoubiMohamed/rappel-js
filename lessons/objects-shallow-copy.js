// Lesson: {...original} creates a NEW top-level box, but only copies the ARROWS
// of nested properties - a nested object still points at the one shared box.
// "Shallow" copy: one level deep is independent, everything deeper is shared.
//
// Reuses every existing op: 'original.adresse' / 'copie.adresse' are pseudo-variables
// (not real top-level vars) shown in the Variables column via 'point-arrow', purely to
// make the sharing visible with the existing color-dot system - same technique as
// objects-this-binding.js's pseudo-variable `this`. No engine changes needed.
function generateShallowCopySteps(options) {
    const nom = (options && options.nom) || 'Alice';
    const ville = (options && options.ville) || 'Paris';

    const code = [
        `const original = { nom: "${nom}", adresse: { ville: "${ville}" } };`,
        `const copie = { ...original };`,
        `copie.nom = "Bob";`,
        `copie.adresse.ville = "Lyon";`,
        `console.log(original.nom);`,
        `console.log(original.adresse.ville);`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: `JavaScript crée \`original\` avec sa propriété \`nom\`.`,
            scene: { type: 'create-box', id: 'obj1', slots: [`nom: "${nom}"`, 'adresse: {...}'], varName: 'original' }
        },
        {
            line: 1,
            narration: 'Sa propriété `adresse` pointe vers un AUTRE objet, complètement séparé en mémoire.',
            scene: { type: 'create-box', id: 'adr1', slots: [`ville: "${ville}"`], varName: 'original.adresse' }
        },
        {
            line: 2,
            narration: 'Le spread `{...original}` crée une TOUTE NOUVELLE boîte pour `copie`, avec ses propriétés de premier niveau copiées.',
            scene: { type: 'create-box', id: 'obj2', slots: [`nom: "${nom}"`, 'adresse: {...}'], varName: 'copie' }
        },
        {
            line: 2,
            narration: "Mais la propriété `adresse` n'est pas vraiment copiée : seule la FLÈCHE l'est. `copie.adresse` pointe vers le MÊME objet que `original.adresse` !",
            scene: { type: 'point-arrow', varName: 'copie.adresse', target: 'adr1' }
        },
        {
            line: 3,
            narration: '`copie.nom` change. Comme `copie` a sa propre boîte, `original.nom` ne bouge pas.',
            scene: { type: 'create-box', id: 'obj2', slots: ['nom: "Bob"', 'adresse: {...}'], varName: 'copie' }
        },
        {
            line: 4,
            narration: '`copie.adresse.ville` change. Mais `adresse` est une boîte PARTAGÉE : ceci va aussi changer `original.adresse.ville` !',
            scene: { type: 'create-box', id: 'adr1', slots: ['ville: "Lyon"'], varName: 'copie.adresse' }
        },
        {
            line: 5,
            narration: `\`original.nom\` est toujours "${nom}" : \`copie\` avait sa propre boîte pour \`nom\`.`,
            scene: { type: 'log-output', value: nom, highlightVar: 'original' }
        },
        {
            line: 6,
            narration: '`original.adresse.ville` vaut maintenant "Lyon" ! Changer `copie` a aussi changé `original`, à travers la boîte `adresse` partagée.',
            scene: { type: 'log-output', value: 'Lyon', highlightVar: 'original.adresse' }
        }
    ];

    const predict = {
        question: "Si on avait fait `const copie = original;` (sans spread), est-ce que `copie.nom = \"Bob\"` changerait aussi `original.nom` ?",
        options: ['Oui - sans spread, tout est partagé, même nom', 'Non, les primitives ne sont jamais partagées', "Seulement si adresse existe"],
        correctIndex: 0
    };

    const exercise = {
        id: 'objects-shallow-copy-ex1',
        title: 'Une vraie copie profonde',
        description: "Corrige ce code pour qu'une copie profonde ne partage plus rien, même l'objet imbriqué.",
        starterCode: `const original = { nom: "${nom}", adresse: { ville: "${ville}" } };\nlet copie = { ...original };\ncopie.adresse.ville = "Lyon";\nconsole.log(original.adresse.ville);`,
        solution: `const original = { nom: "${nom}", adresse: { ville: "${ville}" } };\nlet copie = structuredClone(original);\ncopie.adresse.ville = "Lyon";\nconsole.log(original.adresse.ville);`,
        tests: [
            { check: code => code.includes('structuredClone') || code.includes('JSON.parse'), message: 'Utilise structuredClone() ou JSON.parse(JSON.stringify(...)) pour une copie profonde' }
        ]
    };

    const inputs = [
        { key: 'nom', label: 'Nom', default: nom, type: 'text' },
        { key: 'ville', label: 'Ville', default: ville, type: 'text' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateShallowCopySteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['objects-shallow-copy'] = { generate: generateShallowCopySteps };
}
