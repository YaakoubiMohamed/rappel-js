// Lesson: `this` in a normal method points at whoever called it; `this` in an
// arrow function points wherever the arrow was WRITTEN, never at the object.
//
// Reuses every existing op, no engine changes: the object is a 'create-box' with
// one slot per property/method (push-slot adds methods after creation); `this`
// resolving is just a pseudo-variable named 'this' pointed at a box via
// 'point-arrow' (normal call) or re-created pointing at a DIFFERENT box via
// 'create-box' re-using the name 'this' (arrow call) - the same "re-point by
// reusing the var name" trick as variables-primitive-copy.js's reassignment step.
function generateThisBindingSteps(options) {
    const value = (options && options.value) || 'Felix';

    const code = [
        `const chat = { nom: "${value}" };`,
        `chat.direBonjour = function() { return this.nom; };`,
        `chat.direBonjourFleche = () => this.nom;`,
        `console.log(chat.direBonjour());`,
        `console.log(chat.direBonjourFleche());`
    ].join('\n');

    const steps = [
        {
            line: 1,
            narration: `JavaScript crée l'objet \`chat\` avec sa propriété \`nom\`.`,
            scene: { type: 'create-box', id: 'obj1', slots: [`nom: "${value}"`], varName: 'chat' }
        },
        {
            line: 2,
            narration: 'On ajoute une méthode normale `direBonjour` à `chat`.',
            scene: { type: 'push-slot', target: 'obj1', value: 'direBonjour()' }
        },
        {
            line: 3,
            narration: "On ajoute une méthode FLÉCHÉE `direBonjourFleche`. Une fonction fléchée n'a pas son propre `this` : elle emprunte celui de l'endroit où elle a été ÉCRITE, pas celui de l'objet.",
            scene: { type: 'push-slot', target: 'obj1', value: 'direBonjourFleche()' }
        },
        {
            line: 4,
            narration: 'Quand on appelle `chat.direBonjour()`, JavaScript regarde QUI a appelé la méthode : `chat`. Donc `this` = `chat`.',
            scene: { type: 'point-arrow', varName: 'this', target: 'obj1' }
        },
        {
            line: 4,
            narration: '`this.nom` vaut donc "' + value + '".',
            scene: { type: 'log-output', value, highlightVar: 'this' }
        },
        {
            line: 5,
            narration: "Mais `direBonjourFleche` a été écrite en dehors de `chat`, au niveau global. Son `this` pointe TOUJOURS vers cet endroit-là, peu importe comment on l'appelle.",
            scene: { type: 'create-box', id: 'global1', slots: ['(pas de nom ici)'], varName: 'this' }
        },
        {
            line: 5,
            narration: "`this.nom` vaut `undefined` : la fonction fléchée n'a jamais eu accès à `chat`.",
            scene: { type: 'log-output', value: undefined, highlightVar: 'this' }
        }
    ];

    const predict = {
        question: "Si on ajoute une DEUXIÈME méthode fléchée à `chat`, vers quoi pointera son `this` ?",
        options: ['Vers `chat`', "Vers l'endroit où la flèche a été écrite (pas chat)", 'Vers undefined, toujours'],
        correctIndex: 1
    };

    const exercise = {
        id: 'objects-this-binding-ex1',
        title: '`this` qui fonctionne',
        description: 'Remplace la méthode fléchée par une méthode normale pour que `this.nom` fonctionne.',
        starterCode: `const chat = { nom: "${value}", direBonjourFleche: () => this.nom };\nconsole.log(chat.direBonjourFleche());`,
        solution: `const chat = { nom: "${value}", direBonjour: function() { return this.nom; } };\nconsole.log(chat.direBonjour());`,
        tests: [
            { check: code => code.includes('function'), message: 'Utilise le mot-clé function pour la méthode' },
            { check: code => code.includes('this.nom'), message: 'Utilise this.nom à l\'intérieur de la méthode' }
        ]
    };

    const inputs = [
        { key: 'value', label: 'Nom', default: value, type: 'text' }
    ];

    return { code, steps, predict, exercise, inputs };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { generateThisBindingSteps };
}
if (typeof window !== 'undefined') {
    window.lessonSteps = window.lessonSteps || {};
    window.lessonSteps['objects-this-binding'] = { generate: generateThisBindingSteps };
}
