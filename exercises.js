// Exercise System with scoring and solutions
class ExerciseSystem {
    constructor() {
        this.exercises = this.loadExercises();
        this.userScores = JSON.parse(localStorage.getItem('exerciseScores')) || {};
        this.currentExercise = null;
        this.editors = {};
    }

    loadExercises() {
        return {
            variables: [
                {
                    id: 'var-1',
                    title: '📝 Déclarer des Variables',
                    difficulty: 'facile',
                    points: 10,
                    description: 'Créez trois variables : `nom` avec votre prénom, `age` avec votre âge, et `ville` avec votre ville. Puis affichez-les avec console.log().',
                    hint: 'Utilisez let ou const pour déclarer vos variables',
                    starterCode: '// Écrivez votre code ici\n',
                    solution: `let nom = "Alice";
let age = 25;
let ville = "Paris";

console.log("Nom:", nom);
console.log("Âge:", age);
console.log("Ville:", ville);`,
                    tests: [
                        { check: (code) => code.includes('let') || code.includes('const'), message: 'Utilisez let ou const' },
                        { check: (code) => code.includes('nom') && code.includes('age') && code.includes('ville'), message: 'Créez les 3 variables' },
                        { check: (code) => code.includes('console.log'), message: 'Affichez les variables avec console.log()' }
                    ]
                },
                {
                    id: 'var-2',
                    title: '🔢 Calculatrice Simple',
                    difficulty: 'facile',
                    points: 15,
                    description: 'Créez deux variables `a = 10` et `b = 5`. Calculez et affichez leur somme, différence, produit et quotient.',
                    hint: 'Utilisez les opérateurs +, -, *, /',
                    starterCode: 'let a = 10;\nlet b = 5;\n\n// Calculez et affichez les résultats\n',
                    solution: `let a = 10;
let b = 5;

let somme = a + b;
let difference = a - b;
let produit = a * b;
let quotient = a / b;

console.log("Somme:", somme);
console.log("Différence:", difference);
console.log("Produit:", produit);
console.log("Quotient:", quotient);`,
                    tests: [
                        { check: (code) => code.includes('+') && code.includes('-') && code.includes('*') && code.includes('/'), message: 'Utilisez les 4 opérateurs' },
                        { check: (code) => (code.match(/console\.log/g) || []).length >= 4, message: 'Affichez les 4 résultats' }
                    ]
                },
                {
                    id: 'var-3',
                    title: '🎯 Condition if-else',
                    difficulty: 'moyen',
                    points: 20,
                    description: 'Créez une variable `note` avec une valeur entre 0 et 20. Affichez "Réussi" si la note >= 10, sinon "Échoué".',
                    hint: 'Utilisez if-else',
                    starterCode: 'let note = 15;\n\n// Écrivez votre condition\n',
                    solution: `let note = 15;

if (note >= 10) {
    console.log("Réussi");
} else {
    console.log("Échoué");
}`,
                    tests: [
                        { check: (code) => code.includes('if') && code.includes('else'), message: 'Utilisez if-else' },
                        { check: (code) => code.includes('>=') || code.includes('>='), message: 'Comparez la note avec 10' },
                        { check: (code) => code.includes('console.log'), message: 'Affichez le résultat' }
                    ]
                }
            ],
            strings: [
                {
                    id: 'str-1',
                    title: '✂️ Manipulation de String',
                    difficulty: 'facile',
                    points: 15,
                    description: 'Créez une variable `texte = "bonjour"`. Affichez-le en majuscules, sa longueur, et son premier caractère.',
                    hint: 'Utilisez .toUpperCase(), .length et [0]',
                    starterCode: 'let texte = "bonjour";\n\n// Votre code ici\n',
                    solution: `let texte = "bonjour";

console.log("Majuscules:", texte.toUpperCase());
console.log("Longueur:", texte.length);
console.log("Premier caractère:", texte[0]);`,
                    tests: [
                        { check: (code) => code.includes('toUpperCase'), message: 'Utilisez toUpperCase()' },
                        { check: (code) => code.includes('length'), message: 'Utilisez .length' },
                        { check: (code) => code.includes('[0]') || code.includes('charAt'), message: 'Accédez au premier caractère' }
                    ]
                },
                {
                    id: 'str-2',
                    title: '🔤 Template Literals',
                    difficulty: 'facile',
                    points: 15,
                    description: 'Créez `prenom = "Jean"` et `nom = "Dupont"`. Affichez "Bonjour Jean Dupont !" avec un template literal.',
                    hint: 'Utilisez les backticks ` et ${variable}',
                    starterCode: 'let prenom = "Jean";\nlet nom = "Dupont";\n\n// Votre code ici\n',
                    solution: `let prenom = "Jean";
let nom = "Dupont";

console.log(\`Bonjour \${prenom} \${nom} !\`);`,
                    tests: [
                        { check: (code) => code.includes('`') && code.includes('${'), message: 'Utilisez un template literal avec ${}' },
                        { check: (code) => code.includes('console.log'), message: 'Affichez le résultat' }
                    ]
                }
            ],
            arrays: [
                {
                    id: 'arr-1',
                    title: '📋 Créer et Afficher un Tableau',
                    difficulty: 'facile',
                    points: 15,
                    description: 'Créez un tableau `fruits` avec 5 fruits. Affichez le tableau, sa longueur, et le premier et dernier fruit.',
                    hint: 'Utilisez [] pour créer le tableau',
                    starterCode: '// Créez votre tableau ici\n',
                    solution: `let fruits = ["pomme", "banane", "orange", "fraise", "kiwi"];

console.log("Fruits:", fruits);
console.log("Nombre de fruits:", fruits.length);
console.log("Premier fruit:", fruits[0]);
console.log("Dernier fruit:", fruits[fruits.length - 1]);`,
                    tests: [
                        { check: (code) => code.includes('[') && code.includes(']'), message: 'Créez un tableau' },
                        { check: (code) => code.includes('length'), message: 'Utilisez .length' },
                        { check: (code) => (code.match(/console\.log/g) || []).length >= 3, message: 'Affichez au moins 3 informations' }
                    ]
                },
                {
                    id: 'arr-2',
                    title: '➕ Méthodes Push et Pop',
                    difficulty: 'moyen',
                    points: 20,
                    description: 'Créez un tableau vide `nombres`. Ajoutez 3 nombres avec push(), puis retirez le dernier avec pop(). Affichez le tableau après chaque opération.',
                    hint: 'Utilisez .push() et .pop()',
                    starterCode: 'let nombres = [];\n\n// Votre code ici\n',
                    solution: `let nombres = [];

nombres.push(10);
console.log("Après push(10):", nombres);

nombres.push(20);
console.log("Après push(20):", nombres);

nombres.push(30);
console.log("Après push(30):", nombres);

nombres.pop();
console.log("Après pop():", nombres);`,
                    tests: [
                        { check: (code) => code.includes('push'), message: 'Utilisez .push()' },
                        { check: (code) => code.includes('pop'), message: 'Utilisez .pop()' },
                        { check: (code) => (code.match(/console\.log/g) || []).length >= 3, message: 'Affichez les résultats' }
                    ]
                },
                {
                    id: 'arr-3',
                    title: '🔄 Boucle For sur Tableau',
                    difficulty: 'moyen',
                    points: 25,
                    description: 'Créez un tableau `notes = [12, 15, 8, 17, 10]`. Utilisez une boucle for pour afficher chaque note avec son index.',
                    hint: 'Utilisez for(let i = 0; i < array.length; i++)',
                    starterCode: 'let notes = [12, 15, 8, 17, 10];\n\n// Votre boucle ici\n',
                    solution: `let notes = [12, 15, 8, 17, 10];

for (let i = 0; i < notes.length; i++) {
    console.log(\`Note \${i + 1}: \${notes[i]}\`);
}`,
                    tests: [
                        { check: (code) => code.includes('for'), message: 'Utilisez une boucle for' },
                        { check: (code) => code.includes('length'), message: 'Utilisez .length' },
                        { check: (code) => code.includes('[i]'), message: 'Accédez aux éléments avec [i]' }
                    ]
                }
            ],
            objects: [
                {
                    id: 'obj-1',
                    title: '📦 Créer un Objet',
                    difficulty: 'facile',
                    points: 15,
                    description: 'Créez un objet `personne` avec les propriétés : nom, age, ville. Affichez chaque propriété.',
                    hint: 'Utilisez {} pour créer l\'objet',
                    starterCode: '// Créez votre objet ici\n',
                    solution: `let personne = {
    nom: "Alice",
    age: 25,
    ville: "Paris"
};

console.log("Nom:", personne.nom);
console.log("Âge:", personne.age);
console.log("Ville:", personne.ville);`,
                    tests: [
                        { check: (code) => code.includes('{') && code.includes('}'), message: 'Créez un objet' },
                        { check: (code) => code.includes(':'), message: 'Utilisez la syntaxe clé: valeur' },
                        { check: (code) => code.includes('.'), message: 'Accédez aux propriétés avec le point' }
                    ]
                },
                {
                    id: 'obj-2',
                    title: '🎮 Objet avec Méthode',
                    difficulty: 'moyen',
                    points: 25,
                    description: 'Créez un objet `voiture` avec marque, modele, et une méthode `demarrer()` qui affiche "La voiture démarre !". Appelez la méthode.',
                    hint: 'Une méthode est une fonction dans un objet',
                    starterCode: '// Créez votre objet ici\n',
                    solution: `let voiture = {
    marque: "Renault",
    modele: "Clio",
    demarrer: function() {
        console.log("La voiture démarre !");
    }
};

console.log("Marque:", voiture.marque);
console.log("Modèle:", voiture.modele);
voiture.demarrer();`,
                    tests: [
                        { check: (code) => code.includes('function'), message: 'Créez une méthode (fonction)' },
                        { check: (code) => code.includes('demarrer'), message: 'Appelez la méthode demarrer()' }
                    ]
                }
            ],
            loops: [
                {
                    id: 'loop-1',
                    title: '🔢 Boucle While',
                    difficulty: 'moyen',
                    points: 20,
                    description: 'Utilisez une boucle while pour afficher les nombres de 1 à 5.',
                    hint: 'Initialisez i = 1, condition i <= 5, incrémentez i++',
                    starterCode: '// Votre boucle while ici\n',
                    solution: `let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}`,
                    tests: [
                        { check: (code) => code.includes('while'), message: 'Utilisez une boucle while' },
                        { check: (code) => code.includes('++') || code.includes('+='), message: 'Incrémentez la variable' }
                    ]
                },
                {
                    id: 'loop-2',
                    title: '⭐ Afficher des Étoiles',
                    difficulty: 'moyen',
                    points: 25,
                    description: 'Utilisez une boucle for pour afficher : * puis ** puis *** puis **** puis *****',
                    hint: 'Créez une variable string et ajoutez une étoile à chaque tour',
                    starterCode: '// Votre code ici\n',
                    solution: `let etoiles = "";

for (let i = 1; i <= 5; i++) {
    etoiles += "*";
    console.log(etoiles);
}`,
                    tests: [
                        { check: (code) => code.includes('for'), message: 'Utilisez une boucle for' },
                        { check: (code) => code.includes('*'), message: 'Utilisez le caractère *' },
                        { check: (code) => code.includes('+='), message: 'Ajoutez progressivement les étoiles' }
                    ]
                }
            ],
            // ========================================
            // EXERCICES AVANCÉS 1-8
            // ========================================
            objetsAvances: [
                {
                    id: 'ex-1',
                    title: '📚 Exercice 1 : Création d\'un Objet Livre',
                    difficulty: 'facile',
                    points: 20,
                    description: 'Créez un objet `livre` avec les propriétés : `titre` ("Le Petit Prince"), `auteur` ("Antoine de Saint-Exupéry"), et `pages` (96). Utilisez `const` et affichez toutes les propriétés.',
                    hint: 'Utilisez const pour déclarer l\'objet et la notation point pour accéder aux propriétés',
                    starterCode: '// Créez votre objet livre ici\n// Puis affichez ses propriétés avec console.log()\n',
                    solution: `const livre = {
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    pages: 96
};

console.log("Titre:", livre.titre);
console.log("Auteur:", livre.auteur);
console.log("Pages:", livre.pages);`,
                    tests: [
                        { check: (code) => code.includes('const'), message: 'Utilisez const pour déclarer l\'objet' },
                        { check: (code) => code.includes('titre') && code.includes('auteur') && code.includes('pages'), message: 'Ajoutez les 3 propriétés requises' },
                        { check: (code) => code.includes('console.log'), message: 'Affichez les propriétés' },
                        { check: (code) => code.includes('Petit Prince') || code.includes('petit prince'), message: 'Utilisez "Le Petit Prince" comme titre' }
                    ]
                },
                {
                    id: 'ex-2',
                    title: '✏️ Exercice 2 : Modification d\'un Objet',
                    difficulty: 'facile',
                    points: 20,
                    description: 'Modifiez la propriété `pages` de l\'objet livre pour la passer de 96 à 120 pages. Attention : modifiez uniquement la propriété, pas l\'objet entier !',
                    hint: 'Utilisez la notation point pour modifier une propriété existante : objet.propriete = nouvelleValeur',
                    starterCode: `const livre = {
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    pages: 96
};

// Modifiez le nombre de pages ici
// Puis affichez le livre pour vérifier
`,
                    solution: `const livre = {
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    pages: 96
};

// Modification de la propriété
livre.pages = 120;

console.log("Livre après modification:", livre);
console.log("Nouveau nombre de pages:", livre.pages);`,
                    tests: [
                        { check: (code) => code.includes('livre.pages') && code.includes('120'), message: 'Modifiez pages à 120' },
                        { check: (code) => !code.includes('livre = {') || code.match(/livre = \{/g).length === 1, message: 'Ne réassignez pas l\'objet entier' },
                        { check: (code) => code.includes('console.log'), message: 'Affichez le résultat' }
                    ]
                },
                {
                    id: 'ex-3',
                    title: '➕ Exercice 3 : Ajout de Propriété',
                    difficulty: 'facile',
                    points: 20,
                    description: 'Ajoutez une nouvelle propriété `genre` avec la valeur "Conte philosophique" à l\'objet livre existant.',
                    hint: 'Vous pouvez ajouter une propriété avec : objet.nouvellePropriete = valeur',
                    starterCode: `const livre = {
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    pages: 96
};

// Ajoutez la propriété genre ici
// Puis affichez le livre complet
`,
                    solution: `const livre = {
    titre: "Le Petit Prince",
    auteur: "Antoine de Saint-Exupéry",
    pages: 96
};

// Ajout de la propriété genre
livre.genre = "Conte philosophique";

console.log("Livre avec genre:", livre);
console.log("Genre:", livre.genre);`,
                    tests: [
                        { check: (code) => code.includes('livre.genre'), message: 'Ajoutez la propriété genre' },
                        { check: (code) => code.includes('Conte') || code.includes('conte'), message: 'Utilisez "Conte philosophique" comme valeur' },
                        { check: (code) => code.includes('console.log'), message: 'Affichez le résultat' }
                    ]
                },
                {
                    id: 'ex-4',
                    title: '🍽️ Exercice 4 : Restaurant avec Objets Imbriqués',
                    difficulty: 'moyen',
                    points: 30,
                    description: 'Créez un objet `restaurant` avec : `nom`, un objet `adresse` (contenant `rue`, `ville`, `codePostal`), et un tableau `plats` avec 3 plats. Affichez le nom du restaurant, la rue, et le deuxième plat.',
                    hint: 'Utilisez des objets imbriqués pour l\'adresse et un tableau pour les plats. Accès: restaurant.adresse.rue et restaurant.plats[1]',
                    starterCode: `// Créez l'objet restaurant avec structure imbriquée
// Puis affichez : le nom, la rue, et le 2ème plat
`,
                    solution: `const restaurant = {
    nom: "Le Gourmet",
    adresse: {
        rue: "45 Avenue des Champs",
        ville: "Paris",
        codePostal: "75008"
    },
    plats: ["Pizza", "Pasta", "Salade"]
};

console.log("Nom:", restaurant.nom);
console.log("Rue:", restaurant.adresse.rue);
console.log("2ème plat:", restaurant.plats[1]);`,
                    tests: [
                        { check: (code) => code.includes('adresse') && code.includes('rue'), message: 'Créez un objet adresse imbriqué' },
                        { check: (code) => code.includes('plats') && code.includes('['), message: 'Créez un tableau plats' },
                        { check: (code) => code.includes('.adresse.') || code.includes("['adresse']"), message: 'Accédez aux propriétés imbriquées' },
                        { check: (code) => code.includes('plats[1]') || code.includes("plats['1']"), message: 'Accédez au 2ème plat (index 1)' }
                    ]
                },
                {
                    id: 'ex-5',
                    title: '👋 Exercice 5 : Méthode saluer avec this',
                    difficulty: 'moyen',
                    points: 30,
                    description: 'Créez un objet `personne` avec `nom`, `prenom`, et une méthode `saluer()` qui retourne "Bonjour, je m\'appelle [prenom] [nom]" en utilisant `this`.',
                    hint: 'Utilisez une fonction traditionnelle (pas une arrow function) pour que this fonctionne. Template literal: `Bonjour, je m\'appelle ${this.prenom} ${this.nom}`',
                    starterCode: `// Créez l'objet personne avec la méthode saluer
// La méthode doit utiliser 'this' pour accéder aux propriétés
`,
                    solution: `const personne = {
    nom: "Dupont",
    prenom: "Jean",
    
    saluer() {
        return \`Bonjour, je m'appelle \${this.prenom} \${this.nom}\`;
    }
};

console.log(personne.saluer());`,
                    tests: [
                        { check: (code) => code.includes('this.nom') || code.includes('this.prenom'), message: 'Utilisez this pour accéder aux propriétés' },
                        { check: (code) => code.includes('saluer') && (code.includes('function') || code.includes('saluer()')), message: 'Créez une méthode saluer' },
                        { check: (code) => !code.includes('saluer: () =>') && !code.includes('saluer = () =>'), message: 'N\'utilisez pas une arrow function (this ne fonctionnerait pas)' },
                        { check: (code) => code.includes('Bonjour'), message: 'Retournez un message de salutation' }
                    ]
                },
                {
                    id: 'ex-7',
                    title: '📖 Exercice 7 : Bibliothèque de Livres',
                    difficulty: 'difficile',
                    points: 40,
                    description: 'Créez un objet `bibliotheque` avec un tableau `livres` contenant 2 livres (objets avec titre, auteur, disponible). Ajoutez une méthode `rechercherParAuteur(auteur)` qui utilise filter() pour trouver les livres d\'un auteur.',
                    hint: 'Utilisez filter() : this.livres.filter(livre => livre.auteur === auteur)',
                    starterCode: `// Créez l'objet bibliotheque avec :
// - Un tableau livres (2 livres minimum)
// - Une méthode rechercherParAuteur(auteur)
`,
                    solution: `const bibliotheque = {
    livres: [
        { titre: "1984", auteur: "George Orwell", disponible: true },
        { titre: "La Ferme des animaux", auteur: "George Orwell", disponible: false },
        { titre: "Le Meilleur des mondes", auteur: "Aldous Huxley", disponible: true }
    ],
    
    rechercherParAuteur(auteur) {
        return this.livres.filter(livre => 
            livre.auteur.toLowerCase() === auteur.toLowerCase()
        );
    }
};

console.log("Livres de George Orwell:");
console.log(bibliotheque.rechercherParAuteur("George Orwell"));`,
                    tests: [
                        { check: (code) => code.includes('livres') && code.includes('['), message: 'Créez un tableau de livres' },
                        { check: (code) => code.includes('rechercherParAuteur'), message: 'Créez la méthode rechercherParAuteur' },
                        { check: (code) => code.includes('filter'), message: 'Utilisez filter() pour la recherche' },
                        { check: (code) => code.includes('this.livres'), message: 'Utilisez this.livres dans la méthode' }
                    ]
                },
                {
                    id: 'ex-8',
                    title: '🛒 Exercice 8 : Panier d\'Achat',
                    difficulty: 'difficile',
                    points: 50,
                    description: 'Créez un objet `panier` avec un tableau `articles` et les méthodes : `ajouterArticle(nom, prix, quantite)` avec validation, et `calculerTotal()` utilisant reduce(). Testez votre panier !',
                    hint: 'Pour calculerTotal, utilisez reduce() : this.articles.reduce((total, a) => total + a.prix * a.quantite, 0)',
                    starterCode: `// Créez l'objet panier avec :
// - Un tableau articles (vide au départ)
// - ajouterArticle(nom, prix, quantite) avec validation
// - calculerTotal() avec reduce()
`,
                    solution: `const panier = {
    articles: [],
    
    ajouterArticle(nom, prix, quantite) {
        // Validation
        if (typeof nom !== 'string' || nom.trim() === '') {
            return { succes: false, message: "Nom invalide" };
        }
        if (typeof prix !== 'number' || prix <= 0) {
            return { succes: false, message: "Prix invalide" };
        }
        if (typeof quantite !== 'number' || quantite <= 0) {
            return { succes: false, message: "Quantité invalide" };
        }
        
        this.articles.push({ nom, prix, quantite });
        return { succes: true, message: \`\${nom} ajouté au panier\` };
    },
    
    calculerTotal() {
        return this.articles.reduce((total, article) => 
            total + article.prix * article.quantite, 0
        );
    }
};

console.log(panier.ajouterArticle("Laptop", 999, 1));
console.log(panier.ajouterArticle("Souris", 25, 2));
console.log("Total:", panier.calculerTotal() + "€");`,
                    tests: [
                        { check: (code) => code.includes('articles') && code.includes('[]'), message: 'Créez un tableau articles' },
                        { check: (code) => code.includes('ajouterArticle'), message: 'Créez la méthode ajouterArticle' },
                        { check: (code) => code.includes('calculerTotal'), message: 'Créez la méthode calculerTotal' },
                        { check: (code) => code.includes('reduce'), message: 'Utilisez reduce() pour calculer le total' },
                        { check: (code) => code.includes('typeof') || code.includes('===') || code.includes('!=='), message: 'Ajoutez de la validation' }
                    ]
                }
            ],
            // ========================================
            // FONCTIONS FLÉCHÉES & MÉTHODES DE TABLEAUX
            // ========================================
            arrowFunctions: [
                // --- CONVERSION SYNTAX NORMALE → ARROW ---
                {
                    id: 'arrow-1',
                    title: '🔄 Conversion Basique : function → arrow',
                    difficulty: 'facile',
                    points: 15,
                    description: `Convertissez cette fonction traditionnelle en fonction fléchée :
\`\`\`javascript
function doubler(n) {
    return n * 2;
}
\`\`\`
📝 **Rappel syntaxe** : \`const nom = (params) => expression;\``,
                    hint: 'Une fonction fléchée avec un seul paramètre n\'a pas besoin de parenthèses. Avec une seule expression, pas besoin de return ni accolades.',
                    starterCode: `// Fonction traditionnelle (à convertir)
function doubler(n) {
    return n * 2;
}

// ✅ Votre fonction fléchée ici :


// Test
console.log(doubler(5)); // Doit afficher 10
`,
                    solution: `// Fonction fléchée
const doubler = n => n * 2;

// Test
console.log(doubler(5)); // 10
console.log(doubler(7)); // 14`,
                    tests: [
                        { check: (code) => code.includes('=>'), message: 'Utilisez la syntaxe flèche =>' },
                        { check: (code) => code.includes('const') || code.includes('let'), message: 'Déclarez avec const ou let' },
                        { check: (code) => !code.includes('function doubler') || code.includes('// Fonction traditionnelle'), message: 'Remplacez function par une arrow function' }
                    ]
                },
                {
                    id: 'arrow-2',
                    title: '🔄 Conversion avec Plusieurs Paramètres',
                    difficulty: 'facile',
                    points: 15,
                    description: `Convertissez cette fonction avec plusieurs paramètres :
\`\`\`javascript
function additionner(a, b) {
    return a + b;
}
\`\`\`
📝 **Rappel** : Avec plusieurs paramètres, les parenthèses sont obligatoires : \`(a, b) => a + b\``,
                    hint: 'Les parenthèses sont obligatoires quand il y a plusieurs paramètres ou aucun paramètre.',
                    starterCode: `// Fonction traditionnelle (à convertir)
function additionner(a, b) {
    return a + b;
}

// ✅ Votre fonction fléchée ici :


// Tests
console.log(additionner(3, 5)); // Doit afficher 8
`,
                    solution: `// Fonction fléchée avec plusieurs paramètres
const additionner = (a, b) => a + b;

// Tests
console.log(additionner(3, 5)); // 8
console.log(additionner(10, 20)); // 30`,
                    tests: [
                        { check: (code) => code.includes('=>'), message: 'Utilisez la syntaxe flèche =>' },
                        { check: (code) => code.includes('(a, b)') || code.includes('(a,b)'), message: 'Utilisez les parenthèses pour les paramètres' },
                        { check: (code) => code.includes('const') || code.includes('let'), message: 'Déclarez avec const' }
                    ]
                },
                {
                    id: 'arrow-3',
                    title: '🔄 Conversion avec Corps de Fonction',
                    difficulty: 'moyen',
                    points: 20,
                    description: `Convertissez cette fonction avec plusieurs instructions :
\`\`\`javascript
function calculerPrix(prix, tva) {
    const montantTVA = prix * tva;
    const total = prix + montantTVA;
    return total;
}
\`\`\`
📝 **Rappel** : Si plusieurs instructions → accolades {} + return explicite`,
                    hint: 'Quand le corps a plusieurs lignes, gardez les accolades et le return.',
                    starterCode: `// Fonction traditionnelle (à convertir)
function calculerPrix(prix, tva) {
    const montantTVA = prix * tva;
    const total = prix + montantTVA;
    return total;
}

// ✅ Votre fonction fléchée ici :


// Test
console.log(calculerPrix(100, 0.20)); // Doit afficher 120
`,
                    solution: `// Fonction fléchée avec corps multi-lignes
const calculerPrix = (prix, tva) => {
    const montantTVA = prix * tva;
    const total = prix + montantTVA;
    return total;
};

// Test
console.log(calculerPrix(100, 0.20)); // 120`,
                    tests: [
                        { check: (code) => code.includes('=>'), message: 'Utilisez la syntaxe flèche =>' },
                        { check: (code) => code.includes('=> {'), message: 'Utilisez les accolades pour le corps multi-lignes' },
                        { check: (code) => code.includes('return'), message: 'N\'oubliez pas le return explicite' }
                    ]
                },
                {
                    id: 'arrow-4',
                    title: '🔄 Retourner un Objet',
                    difficulty: 'moyen',
                    points: 25,
                    description: `Convertissez cette fonction qui retourne un objet :
\`\`\`javascript
function creerUtilisateur(nom, age) {
    return {
        nom: nom,
        age: age,
        actif: true
    };
}
\`\`\`
⚠️ **Piège** : Pour retourner un objet directement, enveloppez-le dans des parenthèses \`=> ({ ... })\``,
                    hint: 'Les parenthèses autour de l\'objet sont obligatoires pour éviter la confusion avec un bloc de code.',
                    starterCode: `// Fonction traditionnelle (à convertir)
function creerUtilisateur(nom, age) {
    return {
        nom: nom,
        age: age,
        actif: true
    };
}

// ✅ Votre fonction fléchée ici :


// Test
console.log(creerUtilisateur("Alice", 25));
`,
                    solution: `// Fonction fléchée retournant un objet
const creerUtilisateur = (nom, age) => ({
    nom,
    age,
    actif: true
});

// Test
console.log(creerUtilisateur("Alice", 25));
// { nom: "Alice", age: 25, actif: true }`,
                    tests: [
                        { check: (code) => code.includes('=>'), message: 'Utilisez la syntaxe flèche =>' },
                        { check: (code) => code.includes('=> (') || code.includes('=>('), message: 'Enveloppez l\'objet dans des parenthèses => ({...})' },
                        { check: (code) => code.includes('nom') && code.includes('age'), message: 'L\'objet doit contenir nom et age' }
                    ]
                },
                // --- MAP : TRANSFORMER ---
                {
                    id: 'map-1',
                    title: '🗺️ map() : Transformer un Tableau',
                    difficulty: 'facile',
                    points: 20,
                    description: `**map()** crée un nouveau tableau en transformant chaque élément.

📚 **Quand utiliser map()** :
- Transformer chaque élément d'un tableau
- Obtenir un nouveau tableau de même taille
- Ne modifie PAS le tableau original

**Exercice** : Utilisez map() pour obtenir les carrés de chaque nombre.`,
                    hint: 'Syntaxe: tableau.map(element => nouvelleValeur)',
                    starterCode: `const nombres = [1, 2, 3, 4, 5];

// Utilisez map() pour créer un tableau des carrés
// Exemple: [1, 4, 9, 16, 25]
const carres = // Votre code ici

console.log("Carrés:", carres);
`,
                    solution: `const nombres = [1, 2, 3, 4, 5];

// map() transforme chaque élément
const carres = nombres.map(n => n * n);

console.log("Carrés:", carres);
// [1, 4, 9, 16, 25]`,
                    tests: [
                        { check: (code) => code.includes('.map('), message: 'Utilisez la méthode map()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes('* n') || code.includes('n *') || code.includes('**'), message: 'Calculez le carré de chaque nombre' }
                    ]
                },
                {
                    id: 'map-2',
                    title: '🗺️ map() : Extraire des Propriétés',
                    difficulty: 'moyen',
                    points: 25,
                    description: `**map()** est parfait pour extraire une propriété de chaque objet.

**Exercice** : Extrayez uniquement les noms des utilisateurs dans un nouveau tableau.`,
                    hint: 'tableau.map(obj => obj.propriete)',
                    starterCode: `const utilisateurs = [
    { nom: "Alice", age: 25 },
    { nom: "Bob", age: 30 },
    { nom: "Charlie", age: 35 }
];

// Extrayez les noms avec map()
const noms = // Votre code ici

console.log("Noms:", noms);
// Attendu: ["Alice", "Bob", "Charlie"]
`,
                    solution: `const utilisateurs = [
    { nom: "Alice", age: 25 },
    { nom: "Bob", age: 30 },
    { nom: "Charlie", age: 35 }
];

// Extraction des noms
const noms = utilisateurs.map(user => user.nom);

console.log("Noms:", noms);
// ["Alice", "Bob", "Charlie"]`,
                    tests: [
                        { check: (code) => code.includes('.map('), message: 'Utilisez la méthode map()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes('.nom'), message: 'Accédez à la propriété nom' }
                    ]
                },
                // --- FILTER : FILTRER ---
                {
                    id: 'filter-1',
                    title: '🔍 filter() : Filtrer un Tableau',
                    difficulty: 'facile',
                    points: 20,
                    description: `**filter()** crée un nouveau tableau avec les éléments qui passent un test.

📚 **Quand utiliser filter()** :
- Garder uniquement certains éléments
- Le callback doit retourner true/false
- Le nouveau tableau peut être plus petit

**Exercice** : Gardez uniquement les nombres pairs.`,
                    hint: 'Un nombre est pair si nombre % 2 === 0',
                    starterCode: `const nombres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Utilisez filter() pour garder les nombres pairs
const pairs = // Votre code ici

console.log("Pairs:", pairs);
// Attendu: [2, 4, 6, 8, 10]
`,
                    solution: `const nombres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// filter() garde les éléments qui passent le test
const pairs = nombres.filter(n => n % 2 === 0);

console.log("Pairs:", pairs);
// [2, 4, 6, 8, 10]`,
                    tests: [
                        { check: (code) => code.includes('.filter('), message: 'Utilisez la méthode filter()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes('% 2') || code.includes('%2'), message: 'Utilisez modulo pour tester la parité' }
                    ]
                },
                {
                    id: 'filter-2',
                    title: '🔍 filter() : Filtrer des Objets',
                    difficulty: 'moyen',
                    points: 25,
                    description: `**filter()** fonctionne aussi sur les tableaux d'objets.

**Exercice** : Gardez uniquement les produits dont le prix est inférieur à 100€.`,
                    hint: 'produit => produit.prix < 100',
                    starterCode: `const produits = [
    { nom: "Laptop", prix: 999 },
    { nom: "Souris", prix: 25 },
    { nom: "Clavier", prix: 75 },
    { nom: "Écran", prix: 300 }
];

// Filtrez les produits à moins de 100€
const produitsAbordables = // Votre code ici

console.log("Produits abordables:", produitsAbordables);
`,
                    solution: `const produits = [
    { nom: "Laptop", prix: 999 },
    { nom: "Souris", prix: 25 },
    { nom: "Clavier", prix: 75 },
    { nom: "Écran", prix: 300 }
];

// Filtrer par prix
const produitsAbordables = produits.filter(p => p.prix < 100);

console.log("Produits abordables:", produitsAbordables);
// [{ nom: "Souris", prix: 25 }, { nom: "Clavier", prix: 75 }]`,
                    tests: [
                        { check: (code) => code.includes('.filter('), message: 'Utilisez la méthode filter()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes('.prix') && code.includes('< 100'), message: 'Comparez le prix à 100' }
                    ]
                },
                // --- REDUCE : RÉDUIRE ---
                {
                    id: 'reduce-1',
                    title: '📊 reduce() : Calculer une Somme',
                    difficulty: 'moyen',
                    points: 30,
                    description: `**reduce()** réduit un tableau à une seule valeur.

📚 **Quand utiliser reduce()** :
- Calculer une somme, moyenne, max, min
- Transformer un tableau en objet
- Aplatir des tableaux imbriqués

**Syntaxe** : \`array.reduce((accumulateur, element) => ..., valeurInitiale)\`

**Exercice** : Calculez la somme de tous les nombres.`,
                    hint: 'reduce((acc, n) => acc + n, 0) - Le 0 est la valeur initiale de l\'accumulateur',
                    starterCode: `const nombres = [10, 20, 30, 40, 50];

// Utilisez reduce() pour calculer la somme
const somme = // Votre code ici

console.log("Somme:", somme);
// Attendu: 150
`,
                    solution: `const nombres = [10, 20, 30, 40, 50];

// reduce() accumule les valeurs
const somme = nombres.reduce((acc, n) => acc + n, 0);

console.log("Somme:", somme);
// 150`,
                    tests: [
                        { check: (code) => code.includes('.reduce('), message: 'Utilisez la méthode reduce()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes(', 0') || code.includes(',0'), message: 'N\'oubliez pas la valeur initiale 0' }
                    ]
                },
                {
                    id: 'reduce-2',
                    title: '📊 reduce() : Total du Panier',
                    difficulty: 'difficile',
                    points: 35,
                    description: `**reduce()** pour calculer un total avec prix × quantité.

**Exercice** : Calculez le montant total du panier.`,
                    hint: 'acc + (article.prix * article.quantite)',
                    starterCode: `const panier = [
    { nom: "Laptop", prix: 999, quantite: 1 },
    { nom: "Souris", prix: 25, quantite: 2 },
    { nom: "Câble USB", prix: 10, quantite: 3 }
];

// Calculez le total avec reduce()
const total = // Votre code ici

console.log("Total du panier:", total + "€");
// Attendu: 1079€ (999*1 + 25*2 + 10*3)
`,
                    solution: `const panier = [
    { nom: "Laptop", prix: 999, quantite: 1 },
    { nom: "Souris", prix: 25, quantite: 2 },
    { nom: "Câble USB", prix: 10, quantite: 3 }
];

// Total = somme de (prix × quantité)
const total = panier.reduce((acc, article) => 
    acc + article.prix * article.quantite, 0
);

console.log("Total du panier:", total + "€");
// 1079€`,
                    tests: [
                        { check: (code) => code.includes('.reduce('), message: 'Utilisez la méthode reduce()' },
                        { check: (code) => code.includes('.prix') && code.includes('.quantite'), message: 'Multipliez prix par quantité' },
                        { check: (code) => code.includes('*'), message: 'Utilisez la multiplication' }
                    ]
                },
                // --- FIND & FINDINDEX ---
                {
                    id: 'find-1',
                    title: '🔎 find() : Trouver un Élément',
                    difficulty: 'facile',
                    points: 20,
                    description: `**find()** retourne le PREMIER élément qui passe le test.

📚 **Différence avec filter()** :
- filter() → retourne TOUS les éléments (tableau)
- find() → retourne UN SEUL élément (ou undefined)

**Exercice** : Trouvez l'utilisateur nommé "Bob".`,
                    hint: 'find() retourne l\'élément, pas un tableau',
                    starterCode: `const utilisateurs = [
    { id: 1, nom: "Alice" },
    { id: 2, nom: "Bob" },
    { id: 3, nom: "Charlie" }
];

// Trouvez l'utilisateur "Bob"
const bob = // Votre code ici

console.log("Trouvé:", bob);
`,
                    solution: `const utilisateurs = [
    { id: 1, nom: "Alice" },
    { id: 2, nom: "Bob" },
    { id: 3, nom: "Charlie" }
];

// find() retourne le premier élément correspondant
const bob = utilisateurs.find(u => u.nom === "Bob");

console.log("Trouvé:", bob);
// { id: 2, nom: "Bob" }`,
                    tests: [
                        { check: (code) => code.includes('.find('), message: 'Utilisez la méthode find()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes('"Bob"') || code.includes("'Bob'"), message: 'Recherchez "Bob"' }
                    ]
                },
                // --- SOME & EVERY ---
                {
                    id: 'some-every-1',
                    title: '✅ some() & every() : Tests Booléens',
                    difficulty: 'moyen',
                    points: 25,
                    description: `**some()** : Au moins UN élément passe le test ? (true/false)
**every()** : TOUS les éléments passent le test ? (true/false)

**Exercice** : Vérifiez si au moins un produit est en rupture (stock = 0) et si tous les produits ont un prix.`,
                    hint: 'some() et every() retournent un booléen',
                    starterCode: `const produits = [
    { nom: "Laptop", prix: 999, stock: 5 },
    { nom: "Souris", prix: 25, stock: 0 },
    { nom: "Clavier", prix: 75, stock: 10 }
];

// Au moins un produit en rupture ?
const rupture = // Votre code avec some()

// Tous les produits ont un prix > 0 ?
const tousAvecPrix = // Votre code avec every()

console.log("Rupture de stock:", rupture);
console.log("Tous avec prix:", tousAvecPrix);
`,
                    solution: `const produits = [
    { nom: "Laptop", prix: 999, stock: 5 },
    { nom: "Souris", prix: 25, stock: 0 },
    { nom: "Clavier", prix: 75, stock: 10 }
];

// some() : au moins un élément valide ?
const rupture = produits.some(p => p.stock === 0);

// every() : tous les éléments valides ?
const tousAvecPrix = produits.every(p => p.prix > 0);

console.log("Rupture de stock:", rupture); // true
console.log("Tous avec prix:", tousAvecPrix); // true`,
                    tests: [
                        { check: (code) => code.includes('.some('), message: 'Utilisez some()' },
                        { check: (code) => code.includes('.every('), message: 'Utilisez every()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez des arrow functions' }
                    ]
                },
                // --- CHAÎNAGE DE MÉTHODES ---
                {
                    id: 'chain-1',
                    title: '⛓️ Chaînage : filter + map',
                    difficulty: 'moyen',
                    points: 30,
                    description: `**Chaînage** : Combiner plusieurs méthodes en une seule expression.

**Exercice** : 
1. Filtrez les produits tech (categorie === "Tech")
2. Mappez pour obtenir uniquement les noms`,
                    hint: 'tableau.filter(...).map(...)',
                    starterCode: `const produits = [
    { nom: "Laptop", prix: 999, categorie: "Tech" },
    { nom: "Livre", prix: 20, categorie: "Culture" },
    { nom: "Casque", prix: 150, categorie: "Tech" },
    { nom: "Stylo", prix: 2, categorie: "Bureau" }
];

// Chaînez filter() puis map()
const nomsProduitsTech = // Votre code ici

console.log("Produits Tech:", nomsProduitsTech);
// Attendu: ["Laptop", "Casque"]
`,
                    solution: `const produits = [
    { nom: "Laptop", prix: 999, categorie: "Tech" },
    { nom: "Livre", prix: 20, categorie: "Culture" },
    { nom: "Casque", prix: 150, categorie: "Tech" },
    { nom: "Stylo", prix: 2, categorie: "Bureau" }
];

// Chaînage : filter puis map
const nomsProduitsTech = produits
    .filter(p => p.categorie === "Tech")
    .map(p => p.nom);

console.log("Produits Tech:", nomsProduitsTech);
// ["Laptop", "Casque"]`,
                    tests: [
                        { check: (code) => code.includes('.filter(') && code.includes('.map('), message: 'Utilisez filter() ET map()' },
                        { check: (code) => code.includes('"Tech"') || code.includes("'Tech'"), message: 'Filtrez par catégorie Tech' },
                        { check: (code) => code.includes('.nom'), message: 'Mappez vers les noms' }
                    ]
                },
                {
                    id: 'chain-2',
                    title: '⛓️ Chaînage Complet : filter + map + reduce',
                    difficulty: 'difficile',
                    points: 40,
                    description: `**Défi Final** : Chaînez trois méthodes !

**Exercice** : 
1. Filtrez les commandes livrées (statut === "livré")
2. Mappez pour obtenir les montants (prix × quantité)
3. Réduisez pour avoir le total`,
                    hint: 'filter(...).map(...).reduce(...)',
                    starterCode: `const commandes = [
    { id: 1, produit: "Laptop", prix: 999, quantite: 1, statut: "livré" },
    { id: 2, produit: "Souris", prix: 25, quantite: 2, statut: "en cours" },
    { id: 3, produit: "Clavier", prix: 75, quantite: 1, statut: "livré" },
    { id: 4, produit: "Écran", prix: 300, quantite: 1, statut: "annulé" }
];

// Chaînez les 3 méthodes
const totalLivre = // Votre code ici

console.log("Total livré:", totalLivre + "€");
// Attendu: 1074€ (999*1 + 75*1)
`,
                    solution: `const commandes = [
    { id: 1, produit: "Laptop", prix: 999, quantite: 1, statut: "livré" },
    { id: 2, produit: "Souris", prix: 25, quantite: 2, statut: "en cours" },
    { id: 3, produit: "Clavier", prix: 75, quantite: 1, statut: "livré" },
    { id: 4, produit: "Écran", prix: 300, quantite: 1, statut: "annulé" }
];

// Chaînage complet
const totalLivre = commandes
    .filter(c => c.statut === "livré")
    .map(c => c.prix * c.quantite)
    .reduce((acc, montant) => acc + montant, 0);

console.log("Total livré:", totalLivre + "€");
// 1074€`,
                    tests: [
                        { check: (code) => code.includes('.filter('), message: 'Utilisez filter()' },
                        { check: (code) => code.includes('.map('), message: 'Utilisez map()' },
                        { check: (code) => code.includes('.reduce('), message: 'Utilisez reduce()' },
                        { check: (code) => code.includes('"livré"') || code.includes("'livré'"), message: 'Filtrez par statut livré' }
                    ]
                },
                // --- SORT ---
                {
                    id: 'sort-1',
                    title: '📈 sort() : Trier un Tableau',
                    difficulty: 'moyen',
                    points: 25,
                    description: `**sort()** trie un tableau en place.

📚 **Syntaxe pour nombres** :
- Croissant : \`(a, b) => a - b\`
- Décroissant : \`(a, b) => b - a\`

⚠️ **Attention** : sort() modifie le tableau original !

**Exercice** : Triez les scores du plus grand au plus petit.`,
                    hint: 'Pour trier en décroissant : (a, b) => b - a',
                    starterCode: `const scores = [42, 87, 15, 93, 56, 71];

// Triez les scores en ordre décroissant
scores.sort(/* Votre code ici */);

console.log("Classement:", scores);
// Attendu: [93, 87, 71, 56, 42, 15]
`,
                    solution: `const scores = [42, 87, 15, 93, 56, 71];

// Tri décroissant
scores.sort((a, b) => b - a);

console.log("Classement:", scores);
// [93, 87, 71, 56, 42, 15]`,
                    tests: [
                        { check: (code) => code.includes('.sort('), message: 'Utilisez la méthode sort()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes('b - a'), message: 'Utilisez b - a pour ordre décroissant' }
                    ]
                },
                // --- FOREACH ---
                {
                    id: 'foreach-1',
                    title: '🔄 forEach() : Parcourir sans Retour',
                    difficulty: 'facile',
                    points: 15,
                    description: `**forEach()** exécute une fonction pour chaque élément.

📚 **Différence avec map()** :
- map() → crée un nouveau tableau
- forEach() → exécute une action, ne retourne rien

**Exercice** : Affichez chaque fruit avec son numéro.`,
                    hint: 'forEach((element, index) => ...)',
                    starterCode: `const fruits = ["🍎 Pomme", "🍌 Banane", "🍊 Orange"];

// Utilisez forEach pour afficher :
// "1. 🍎 Pomme"
// "2. 🍌 Banane"
// etc.

fruits.forEach(/* Votre code ici */);
`,
                    solution: `const fruits = ["🍎 Pomme", "🍌 Banane", "🍊 Orange"];

// forEach avec index
fruits.forEach((fruit, index) => {
    console.log(\`\${index + 1}. \${fruit}\`);
});`,
                    tests: [
                        { check: (code) => code.includes('.forEach('), message: 'Utilisez forEach()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez une arrow function' },
                        { check: (code) => code.includes('index') || code.includes('i,') || code.includes('i)'), message: 'Utilisez l\'index' }
                    ]
                }
            ],
            combined: [
                {
                    id: 'comb-1',
                    title: '🛒 Gestion d\'une Liste d\'Achats',
                    difficulty: 'moyen',
                    points: 40,
                    description: `**Combinaison** : Objets + Arrays + Strings + Arrow Functions

Vous avez une liste de produits avec des informations. Vous devez :
1. Créer un tableau d'objets produits avec \`nom\`, \`prix\`, \`quantité\`
2. Utiliser une **arrow function** pour calculer le prix total de chaque produit (prix × quantité)
3. Utiliser **map()** pour transformer le tableau en affichant "\`nom - X€\`"
4. Utiliser **filter()** pour garder uniquement les produits coûtant plus de 10€
5. Utiliser **reduce()** pour calculer le total du panier

**Résultat attendu** :
- Liste formatée des produits
- Total du panier
- Liste des articles chers (> 10€)`,
                    hint: 'Utilisez des arrow functions pour chaque opération. Les méthodes map(), filter(), reduce() travaillent ensemble!',
                    starterCode: `// Créez votre tableau de produits avec: {nom, prix, quantité}
const panier = [
    // À compléter
];

// 1. Calculez le prix total de chaque produit avec map()
const produitsFormates = panier.map(/* À compléter */);

// 2. Filtrez les produits chers (> 10€) avec filter()
const produitsChers = panier.filter(/* À compléter */);

// 3. Calculez le total du panier avec reduce()
const totalPanier = panier.reduce(/* À compléter */, 0);

console.log("Produits:", produitsFormates);
console.log("Total:", totalPanier + "€");
console.log("Produits chers:", produitsChers);
`,
                    solution: `const panier = [
    { nom: "Pommes", prix: 2.50, quantite: 3 },
    { nom: "Pain", prix: 1.50, quantite: 2 },
    { nom: "Fromage", prix: 8.99, quantite: 1 },
    { nom: "Lait", prix: 1.20, quantite: 4 }
];

// 1. Transformer avec map()
const produitsFormates = panier.map(p => \`\${p.nom} - \${(p.prix * p.quantite).toFixed(2)}€\`);

// 2. Filtrer avec filter()
const produitsChers = panier.filter(p => (p.prix * p.quantite) > 10);

// 3. Réduire avec reduce()
const totalPanier = panier.reduce((total, p) => total + (p.prix * p.quantite), 0);

console.log("Produits:", produitsFormates);
console.log("Total:", totalPanier.toFixed(2) + "€");
console.log("Produits chers:", produitsChers);`,
                    tests: [
                        { check: (code) => code.includes('[{') && code.includes('nom') && code.includes('prix') && code.includes('quantite'), message: 'Créez un tableau d\'objets avec nom, prix, quantite' },
                        { check: (code) => code.includes('.map('), message: 'Utilisez map() pour formater' },
                        { check: (code) => code.includes('.filter('), message: 'Utilisez filter() pour les produits chers' },
                        { check: (code) => code.includes('.reduce('), message: 'Utilisez reduce() pour le total' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez des arrow functions' }
                    ]
                },
                {
                    id: 'comb-2',
                    title: '📚 Système de Gestion de Bibliothèque',
                    difficulty: 'moyen',
                    points: 45,
                    description: `**Combinaison** : Objets imbriqués + Arrays + Strings + Arrow Functions

Créez une petite bibliothèque avec :
1. Un tableau d'objets \`livres\` contenant : \`titre\`, \`auteur\`, \`pages\`, \`genre\`, \`disponible\` (true/false)
2. Affichez les titres des livres en **MAJUSCULES** avec \`.toUpperCase()\`
3. Utilisez **map()** pour créer une description formatée : "\`Titre - Auteur (Pages)\`"
4. Utilisez **filter()** pour trouver les livres disponibles
5. Utilisez **filter()** pour trouver les livres d'un certain genre (ex: "Fiction")
6. Comptez le nombre total de pages avec **reduce()**

**Bonus** : Affichez les auteurs uniques (sans doublons) avec \`.filter()\` et vérification`,
                    hint: 'Utilisez des arrow functions dans map() et filter(). Attention aux strings : utilisez includes() ou equals',
                    starterCode: `// Créez votre tableau de livres
const livres = [
    // Complétez avec au moins 4 livres
];

// 1. Affichez les titres en majuscules
const titresMajuscules = livres.map(/* À compléter */);

// 2. Créez des descriptions formatées
const descriptions = livres.map(/* À compléter */);

// 3. Trouvez les livres disponibles
const livresDisponibles = livres.filter(/* À compléter */);

// 4. Trouvez les livres de genre "Fiction"
const livresFiction = livres.filter(/* À compléter */);

// 5. Comptez les pages totales
const totalPages = livres.reduce(/* À compléter */, 0);

console.log("Titres:", titresMajuscules);
console.log("Disponibles:", livresDisponibles.length);
console.log("Fiction:", livresFiction.length);
console.log("Total pages:", totalPages);
`,
                    solution: `const livres = [
    { titre: "1984", auteur: "George Orwell", pages: 328, genre: "Fiction", disponible: true },
    { titre: "Le Seigneur des Anneaux", auteur: "Tolkien", pages: 1000, genre: "Fantaisie", disponible: false },
    { titre: "Fondation", auteur: "Isaac Asimov", pages: 495, genre: "Science-Fiction", disponible: true },
    { titre: "Dune", auteur: "Frank Herbert", pages: 680, genre: "Science-Fiction", disponible: true }
];

// 1. Titres en majuscules
const titresMajuscules = livres.map(l => l.titre.toUpperCase());

// 2. Descriptions formatées
const descriptions = livres.map(l => \`\${l.titre} - \${l.auteur} (\${l.pages}p)\`);

// 3. Livres disponibles
const livresDisponibles = livres.filter(l => l.disponible);

// 4. Livres de genre Fiction/Science-Fiction
const livresFiction = livres.filter(l => l.genre.includes("Fiction"));

// 5. Total des pages
const totalPages = livres.reduce((total, l) => total + l.pages, 0);

console.log("Titres:", titresMajuscules);
console.log("Disponibles:", livresDisponibles.length);
console.log("Fiction:", livresFiction.length);
console.log("Total pages:", totalPages);`,
                    tests: [
                        { check: (code) => code.includes('[{') && code.includes('titre') && code.includes('auteur'), message: 'Créez un tableau d\'objets livres' },
                        { check: (code) => code.includes('.toUpperCase('), message: 'Utilisez toUpperCase() pour les titres' },
                        { check: (code) => code.includes('.map('), message: 'Utilisez map()' },
                        { check: (code) => code.includes('.filter('), message: 'Utilisez filter() au moins 2 fois' },
                        { check: (code) => code.includes('.reduce('), message: 'Utilisez reduce()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez des arrow functions' }
                    ]
                },
                {
                    id: 'comb-3',
                    title: '👥 Plateforme de Gestion d\'Étudiants',
                    difficulty: 'difficile',
                    points: 50,
                    description: `**Combinaison** : Objets imbriqués complexes + Arrays + Strings + Arrow Functions avancées

Créez un système de gestion d'étudiants :
1. Créez un tableau d'objets \`etudiants\` avec : \`nom\`, \`prenom\`, \`email\`, \`notes\` (array de nombres), \`niveau\` (string)
2. Utilisez **map()** avec **arrow function** pour créer un email formaté : "\`prenom.nom@ecole.fr\`"
3. Calculez la **moyenne** de chaque étudiant avec **reduce()** dans une arrow function
4. Utilisez **filter()** pour trouver les étudiants ayant une moyenne >= 15
5. Utilisez **filter()** pour trouver les étudiants du niveau "L2"
6. **Transformez** chaque étudiant pour ajouter sa moyenne à l'objet avec **map()**
7. Affichez les prenoms en **Title Case** (ex: "Jean" pas "jean")

**Données pour tester** : 
- Alice (14, 16, 15)
- Bob (10, 12, 11)
- Charlie (18, 17, 19)
- Diana (15, 14, 16)`,
                    hint: 'Pour la moyenne: reduce((sum, note) => sum + note, 0) / notes.length. Pour Title Case: toUpperCase()[0] + substring(1).toLowerCase()',
                    starterCode: `// Créez votre tableau d'étudiants
const etudiants = [
    // À compléter avec au moins 4 étudiants
    // { prenom, nom, email, notes: [...], niveau }
];

// 1. Générez les emails
const emails = etudiants.map(/* À compléter */);

// 2. Calculez les moyennes (créez une fonction helper avec arrow function)
const calculerMoyenne = (notes) => /* À compléter */;

// 3. Étudiants avec moyenne >= 15
const excellents = etudiants.filter(/* À compléter */);

// 4. Étudiants de niveau L2
const etudientsL2 = etudiants.filter(/* À compléter */);

// 5. Étudiants avec leur moyenne
const etudientsAvecMoyenne = etudiants.map(e => ({
    ...e,
    moyenne: calculerMoyenne(e.notes)
}));

console.log("Emails:", emails);
console.log("Excellents:", excellents);
console.log("L2:", etudientsL2);
console.log("Avec moyennes:", etudientsAvecMoyenne);
`,
                    solution: `const etudiants = [
    { prenom: "Alice", nom: "Martin", email: "alice@ecole.fr", notes: [14, 16, 15], niveau: "L2" },
    { prenom: "Bob", nom: "Durand", email: "bob@ecole.fr", notes: [10, 12, 11], niveau: "L1" },
    { prenom: "Charlie", nom: "Bernard", email: "charlie@ecole.fr", notes: [18, 17, 19], niveau: "L3" },
    { prenom: "Diana", nom: "Thomas", email: "diana@ecole.fr", notes: [15, 14, 16], niveau: "L2" }
];

// 1. Générer emails
const emails = etudiants.map(e => \`\${e.prenom.toLowerCase()}.\${e.nom.toLowerCase()}@ecole.fr\`);

// 2. Fonction pour calculer la moyenne
const calculerMoyenne = (notes) => notes.reduce((sum, n) => sum + n, 0) / notes.length;

// 3. Excellents étudiants (moyenne >= 15)
const excellents = etudiants.filter(e => calculerMoyenne(e.notes) >= 15);

// 4. Étudiants L2
const etudientsL2 = etudiants.filter(e => e.niveau === "L2");

// 5. Étudiants avec moyenne
const etudientsAvecMoyenne = etudiants.map(e => ({
    ...e,
    moyenne: calculerMoyenne(e.notes).toFixed(2)
}));

console.log("Emails:", emails);
console.log("Excellents:", excellents);
console.log("L2:", etudientsL2);
console.log("Avec moyennes:", etudientsAvecMoyenne);`,
                    tests: [
                        { check: (code) => code.includes('[{') && code.includes('prenom') && code.includes('notes'), message: 'Créez un tableau d\'objets étudiants' },
                        { check: (code) => code.includes('.map('), message: 'Utilisez map() au moins 2 fois' },
                        { check: (code) => code.includes('.filter('), message: 'Utilisez filter() au moins 2 fois' },
                        { check: (code) => code.includes('.reduce('), message: 'Utilisez reduce() pour la moyenne' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez des arrow functions' },
                        { check: (code) => code.includes('...') || code.includes('spread'), message: 'Utilisez la déstructuration/spread operator pour ajouter moyenne' }
                    ]
                },
                {
                    id: 'comb-4',
                    title: '🎬 Gestionnaire de Films avec Évaluations',
                    difficulty: 'difficile',
                    points: 55,
                    description: `**Combinaison** : Objets + Arrays imbriqués + Strings + Arrow Functions chaînées

Créez un système de gestion de films :
1. Créez un tableau \`films\` avec : \`titre\`, \`annee\`, \`realisateur\`, \`evaluations\` (array de nombres), \`tags\` (array de strings)
2. Affichez les titres avec l'année formatés : "\`Titre (Année)\`" avec **map()** et **string templates**
3. Calculez la note moyenne de chaque film avec **reduce()**
4. Filtrez les films avec une moyenne >= 4 étoiles
5. Trouvez les films qui contiennent le tag "Action" avec **filter()** et **some()** ou **includes()**
6. **Chaînez** les opérations : filtrer (moyenne > 4) → map (ajouter moyenne) → sort (par titre)
7. Formatez les résultats finaux en JSON lisible

**Données** :
- "The Matrix" (1999) - Wachowski - éval: [5,4,5,4] - tags: ["Action", "Sci-Fi"]
- "Inception" (2010) - Nolan - éval: [5,5,4,5] - tags: ["Sci-Fi", "Thriller"]
- "Toy Story" (1995) - Lasseter - éval: [4,4,3,4] - tags: ["Comédie", "Enfants"]`,
                    hint: 'Chaînez les méthodes : films.filter(...).map(...).sort(...). Utilisez some() pour vérifier si un tag existe',
                    starterCode: `// Créez votre tableau de films
const films = [
    // À compléter
];

// 1. Affichez les films formatés (titre - année)
const filmsFormates = films.map(/* À compléter */);

// 2. Fonction pour calculer la moyenne
const calculerNote = (evaluations) => /* À compléter */;

// 3. Films avec bonne note (>= 4)
const filmsBonsNotes = films.filter(/* À compléter */);

// 4. Films avec tag "Action"
const filmsAction = films.filter(/* À compléter */);

// 5. Chaîner: filtrer + map (ajouter moyenne) + sort par titre
const filmsTriés = films
    .filter(/* À compléter */)
    .map(/* À compléter */)
    .sort(/* À compléter */);

console.log("Formatés:", filmsFormates);
console.log("Bons films:", filmsBonsNotes.length);
console.log("Action:", filmsAction);
console.log("Résultat final:", filmsTriés);
`,
                    solution: `const films = [
    { titre: "The Matrix", annee: 1999, realisateur: "Wachowski", evaluations: [5,4,5,4], tags: ["Action", "Sci-Fi"] },
    { titre: "Inception", annee: 2010, realisateur: "Nolan", evaluations: [5,5,4,5], tags: ["Sci-Fi", "Thriller"] },
    { titre: "Toy Story", annee: 1995, realisateur: "Lasseter", evaluations: [4,4,3,4], tags: ["Comédie", "Enfants"] }
];

// 1. Formatage
const filmsFormates = films.map(f => \`\${f.titre} (\${f.annee})\`);

// 2. Calculer la moyenne
const calculerNote = (evaluations) => (evaluations.reduce((s, n) => s + n, 0) / evaluations.length).toFixed(2);

// 3. Bons films
const filmsBonsNotes = films.filter(f => parseFloat(calculerNote(f.evaluations)) >= 4);

// 4. Films Action
const filmsAction = films.filter(f => f.tags.some(tag => tag === "Action"));

// 5. Chaîner les opérations
const filmsTriés = films
    .filter(f => parseFloat(calculerNote(f.evaluations)) >= 4)
    .map(f => ({ ...f, note: calculerNote(f.evaluations) }))
    .sort((a, b) => a.titre.localeCompare(b.titre));

console.log("Formatés:", filmsFormates);
console.log("Bons films:", filmsBonsNotes.length);
console.log("Action:", filmsAction);
console.log("Résultat final:", filmsTriés);`,
                    tests: [
                        { check: (code) => code.includes('[{') && code.includes('titre') && code.includes('evaluations'), message: 'Créez un tableau de films avec evaluations' },
                        { check: (code) => code.includes('.map('), message: 'Utilisez map()' },
                        { check: (code) => code.includes('.filter('), message: 'Utilisez filter()' },
                        { check: (code) => code.includes('.reduce('), message: 'Utilisez reduce()' },
                        { check: (code) => code.includes('.sort('), message: 'Utilisez sort()' },
                        { check: (code) => code.includes('=>'), message: 'Utilisez des arrow functions' },
                        { check: (code) => code.match(/\.filter.*\.map.*\.sort/) || code.match(/\.filter.*\.map/) || code.includes('filter('), message: 'Chaînez les opérations' }
                    ]
                }
            ]
        };
    }

    getExercisesBySection(section) {
        return this.exercises[section] || [];
    }

    getUserScore(exerciseId) {
        return this.userScores[exerciseId] || { completed: false, attempts: 0, score: 0 };
    }

    saveScore(exerciseId, passed, points) {
        if (!this.userScores[exerciseId]) {
            this.userScores[exerciseId] = { completed: false, attempts: 0, score: 0 };
        }
        
        this.userScores[exerciseId].attempts++;
        
        if (passed) {
            this.userScores[exerciseId].completed = true;
            this.userScores[exerciseId].score = points;
        }
        
        localStorage.setItem('exerciseScores', JSON.stringify(this.userScores));
    }

    getTotalScore() {
        let total = 0;
        Object.values(this.userScores).forEach(score => {
            if (score.completed) {
                total += score.score;
            }
        });
        return total;
    }

    testCode(exercise, userCode) {
        const results = {
            passed: true,
            messages: [],
            output: ''
        };

        // Run basic tests
        exercise.tests.forEach(test => {
            const passed = test.check(userCode);
            results.messages.push({
                passed: passed,
                message: test.message
            });
            if (!passed) {
                results.passed = false;
            }
        });

        return results;
    }

    generateExerciseHTML(exercise, section) {
        const userScore = this.getUserScore(exercise.id);
        const difficultyColors = {
            'facile': '#4CAF50',
            'moyen': '#FF9800',
            'difficile': '#f44336'
        };

        return `
            <div class="exercise-card ${userScore.completed ? 'completed' : ''}" data-exercise-id="${exercise.id}">
                <div class="exercise-header">
                    <div class="exercise-title-row">
                        <h3>${exercise.title}</h3>
                        ${userScore.completed ? '<span class="exercise-badge completed">✅ Complété</span>' : ''}
                    </div>
                    <div class="exercise-meta">
                        <span class="exercise-difficulty" style="background: ${difficultyColors[exercise.difficulty]}">
                            ${exercise.difficulty}
                        </span>
                        <span class="exercise-points">🏆 ${exercise.points} pts</span>
                    </div>
                </div>

                <div class="exercise-description">
                    <p>${exercise.description}</p>
                    ${exercise.hint ? `<p class="exercise-hint">💡 <strong>Indice :</strong> ${exercise.hint}</p>` : ''}
                </div>

                <div class="exercise-stats">
                    <span>📊 Tentatives: ${userScore.attempts}</span>
                    ${userScore.completed ? `<span>⭐ Score: ${userScore.score} pts</span>` : ''}
                </div>

                <div class="exercise-editor">
                    <div class="editor-header">
                        <span>📝 Votre Code</span>
                        <div class="editor-actions">
                            <button class="btn-reset" onclick="exerciseSystem.resetExercise('${exercise.id}')">
                                <i class="fas fa-undo"></i> Réinitialiser
                            </button>
                            <button class="btn-run-exercise" onclick="exerciseSystem.runExercise('${exercise.id}', '${section}')">
                                <i class="fas fa-play"></i> Tester
                            </button>
                        </div>
                    </div>
                    <div class="exercise-code-editor" id="editor-${exercise.id}"></div>
                </div>

                <div class="exercise-output" id="output-${exercise.id}" style="display: none;">
                    <div class="output-header">📊 Résultats</div>
                    <div class="output-content" id="content-${exercise.id}"></div>
                </div>

                <div class="exercise-actions">
                    <button class="btn-solution" onclick="exerciseSystem.showSolution('${exercise.id}')">
                        <i class="fas fa-lightbulb"></i> Voir la Solution
                    </button>
                </div>

                <div class="exercise-solution" id="solution-${exercise.id}" style="display: none;">
                    <div class="solution-header">
                        <span>💡 Solution</span>
                        <button class="btn-close-solution" onclick="exerciseSystem.hideSolution('${exercise.id}')">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <pre><code class="language-javascript">${exercise.solution}</code></pre>
                </div>
            </div>
        `;
    }

    generateExercisesPage(section) {
        const exercises = this.getExercisesBySection(section);
        const totalScore = this.getTotalScore();
        const sectionNames = {
            variables: 'Variables & Structures',
            strings: 'Strings',
            arrays: 'Arrays',
            objects: 'Objects',
            loops: 'Boucles',
            objetsAvances: 'Exercices Avancés (1-8)',
            arrowFunctions: 'Arrow Functions & Méthodes de Tableaux',
            combined: 'Exercices Combinés (Projets)'
        };

        let html = `
            <div class="exercises-container">
                <div class="exercises-header">
                    <h1>🎯 Exercices : ${sectionNames[section] || section}</h1>
                    <div class="total-score">
                        <span class="score-label">Score Total:</span>
                        <span class="score-value">${totalScore} points</span>
                    </div>
                </div>

                <div class="exercises-intro">
                    <p>Mettez en pratique vos connaissances avec ces exercices interactifs ! Écrivez votre code, testez-le, et voyez immédiatement si vous avez réussi.</p>
                </div>

                <div class="exercises-grid">
                    ${exercises.map(ex => this.generateExerciseHTML(ex, section)).join('')}
                </div>
            </div>
        `;

        return html;
    }

    mountEditorsForSection(section) {
        const exercises = this.getExercisesBySection(section);
        exercises.forEach(exercise => {
            const mount = document.getElementById(`editor-${exercise.id}`);
            if (mount) {
                this.editors[exercise.id] = window.CodeEditor.create(mount, { doc: exercise.starterCode });
            }
        });
    }

    async runExercise(exerciseId, section) {
        const exercise = this.findExerciseById(exerciseId, section);
        if (!exercise) return;

        const outputDiv = document.getElementById(`output-${exerciseId}`);
        const contentDiv = document.getElementById(`content-${exerciseId}`);

        const userCode = this.editors[exerciseId].getValue();

        // Test the code
        const testResults = this.testCode(exercise, userCode);

        // Execute in a Worker (sandbox-runner.js) instead of eval() on the main thread -
        // same reasoning as app.js's runCode(), so a learner's boucle infinie here can't
        // freeze the tab either.
        const result = await window.SandboxRunner.runSandboxed(userCode);
        const consoleOutput = result.logs.map(line => line.text);
        if (!result.ok) {
            consoleOutput.push(`❌ Erreur: ${result.error.message}`);
            testResults.passed = false;
        }

        // Display results
        outputDiv.style.display = 'block';
        
        let resultHTML = `
            <div class="test-results ${testResults.passed ? 'success' : 'error'}">
                <h4>${testResults.passed ? '✅ Tests Réussis !' : '❌ Tests Échoués'}</h4>
                <ul>
                    ${testResults.messages.map(msg => `
                        <li class="${msg.passed ? 'test-pass' : 'test-fail'}">
                            ${msg.passed ? '✓' : '✗'} ${msg.message}
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;

        if (consoleOutput.length > 0) {
            resultHTML += `
                <div class="console-output">
                    <h4>📊 Console:</h4>
                    ${consoleOutput.map(line => `<div class="console-line">${line}</div>`).join('')}
                </div>
            `;
        }

        if (testResults.passed) {
            resultHTML += `
                <div class="success-message">
                    <h3>🎉 Bravo ! Vous avez gagné ${exercise.points} points !</h3>
                </div>
            `;
            this.saveScore(exerciseId, true, exercise.points);
            
            // Update the card to show completed
            const card = document.querySelector(`[data-exercise-id="${exerciseId}"]`);
            card.classList.add('completed');
            
            // Update total score display
            this.updateTotalScoreDisplay();
            
            // Launch confetti effect
            if (window.app && window.app.confetti) {
                window.app.confetti.launch(100);
            }
            
            // Launch starburst particle effect
            if (window.app && window.app.particles) {
                const rect = card.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                window.app.particles.createStarburstEffect(centerX, centerY, 40);
            }
            
            // Show celebration toast
            if (window.app && window.app.toast) {
                window.app.toast.show(
                    `Bravo! Vous avez gagné ${exercise.points} points! 🎉`,
                    'success',
                    4000
                );
            }
        } else {
            this.saveScore(exerciseId, false, 0);
        }

        contentDiv.innerHTML = resultHTML;
    }

    findExerciseById(exerciseId, section) {
        const exercises = this.getExercisesBySection(section);
        return exercises.find(ex => ex.id === exerciseId);
    }

    resetExercise(exerciseId) {
        const card = document.querySelector(`[data-exercise-id="${exerciseId}"]`);
        const exercise = Object.values(this.exercises).flat().find(ex => ex.id === exerciseId);

        if (exercise) {
            this.editors[exerciseId].setValue(exercise.starterCode);
        }
        
        const outputDiv = card.querySelector('.exercise-output');
        if (outputDiv) {
            outputDiv.style.display = 'none';
        }
    }

    showSolution(exerciseId) {
        const solutionDiv = document.getElementById(`solution-${exerciseId}`);
        solutionDiv.style.display = 'block';
        
        // Highlight code
        const code = solutionDiv.querySelector('code');
        if (code && typeof Prism !== 'undefined') {
            Prism.highlightElement(code);
        }
    }

    hideSolution(exerciseId) {
        const solutionDiv = document.getElementById(`solution-${exerciseId}`);
        solutionDiv.style.display = 'none';
    }

    updateTotalScoreDisplay() {
        const totalScore = this.getTotalScore();
        const scoreValue = document.querySelector('.score-value');
        if (scoreValue) {
            scoreValue.textContent = `${totalScore} points`;
            scoreValue.style.animation = 'scoreUpdate 0.5s ease-out';
        }
    }
}

// Initialize exercise system
window.exerciseSystem = new ExerciseSystem();
