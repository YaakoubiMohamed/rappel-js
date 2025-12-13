// let livres = [
//     { titre: "Le Petit Prince", auteur: "Antoine de Saint-Exupéry", annee: 1943 },
//     { titre: "1984", auteur: "George Orwell", annee: 1945 },
// ];

// const Livre = {
//     titre: "Le Petit Prince",
//     auteur: "Antoine de Saint-Exupéry",
//     annee: 1945
// };

// livres.push(Livre); 
// livres.push({ titre: "1945", auteur: "Jean Jack", annee: 1945 });

// // console.log(livres);


// livres[3].annee = 2020;
// console.log(livres);

// // annee 1945

// for(let i=0; i<livres.length; i++){
//     if(livres[i].annee === 1945){
//         console.log("Livre trouvé au position :", i, livres[i]);
//         break;
//     }
// }

//nom = "ahmed";
// const personne = {
//     nom: 'ahmed',
//     prenom  : 'yassine',
//     age : 20,
//     ville : 'tunis'
// }
// let tab = [];
// tab[0] = personne['nom'];
// tab[1] = personne["prenom"];
// console.log(tab);

// 5. Retour explicite (avec accolades)
// const calculerAire = (longueur, largeur) => {
//     const aire = longueur * largeur;
//     return aire;
// };

// console.log(calculerAire(5, 3)); // Affiche 15
// const obtenirTimestamp = () => new Date();

// console.log(obtenirTimestamp()); // Affiche le timestamp actuel
// const email = "test@gmail.com"
// const today = "2025-12-06T16:58:01.645Z";
// console.log(email); // true
// Conversions en fonctions fléchées

// Filtre les produits selon un objet critère.
// critere possible: { prixMax, prixMin, categorie, minStock }
// On ajoute des logs détaillés pour faciliter le debug.
const filtrerProduits = (produits, critere) => 
    produits.filter(produit => produit.prix < critere.prixMax && produit.stock > 0);

// -------------------------
// Exemple simple d'utilisation
// -------------------------
const produits = [
    { id: 1, nom: 'Tshirt', prix: 19.99, stock: 10, categorie: 'vetements' },
    { id: 2, nom: 'Chaussures', prix: 59.99, stock: 0, categorie: 'chaussures' },
    { id: 3, nom: 'Livre', prix: 12.5, stock: 4, categorie: 'livres' },
    { id: 4, nom: 'Casque', prix: 'invalid', stock: 5, categorie: 'electronique' },
    { id: 5, nom: 'Casque Pro', prix: 99.99, stock: 2, categorie: 'electronique' },
];

console.log("\n--- TEST: filtrerProduits (prixMax:50, minStock:1) ---");
const resultat1 = filtrerProduits(produits, { prixMax: 50, minStock: 1 });
console.log("Résultat 1:", resultat1);

// console.log("\n--- TEST: filtrerProduits (categorie: 'electronique') ---");
// const resultat2 = filtrerProduits(produits, { categorie: 'electronique' });
// console.log("Résultat 2:", resultat2);

// console.log("\n--- TEST: appel invalide (produits non-tableau) ---");
// const resultat3 = filtrerProduits(null, { prixMax: 100 });
// console.log("Résultat 3 (attendu []):", resultat3);

