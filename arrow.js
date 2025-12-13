// const commandes = [
//     { id: 1, client: 'Alice', montant: 150, statut: 'livree', date: '2024-01-15' },
//     { id: 2, client: 'Bob', montant: 75, statut: 'en_cours', date: '2024-01-16' },
//     { id: 3, client: 'Charlie', montant: 200, statut: 'livree', date: '2024-01-17' },
//     { id: 4, client: 'Alice', montant: 300, statut: 'annulee', date: '2024-01-18' }
// ];

// let groupes = {};
// for (let i = 0; i < commandes.length; i++) {
//     const cmd = commandes[i];
//     if (!groupes[cmd.client]) {
//         groupes[cmd.client] = [];
//     }
//     groupes[cmd.client].push(cmd);
// }
// console.log(groupes);
// /*
// groupes = {}
// cmd = { id: 1, client: 'Alice', montant: 150, statut: 'livree', date: '2024-01-15' }
// groupes = { Alice: []}
// groupes = { Alice: [ { id: 1, client: 'Alice', montant: 150, statut: 'livree', date: '2024-01-15' } ] }
// cmd = { id: 2, client: 'Bob', montant: 75, statut: 'en_cours', date: '2024-01-16' }
// groupes = { Alice: [ { id: 1, client: 'Alice', montant: 150, statut: 'livree', date: '2024-01-15' } ] ,
// Bob:[]};
// groupes = { Alice: [ { id: 1, client: 'Alice', montant: 150, statut: 'livree', date: '2024-01-15' } ] ,
// Bob:[{ id: 2, client: 'Bob', montant: 75, statut: 'en_cours', date: '2024-01-16' }]};
// cmd = { id: 3, client: 'Charlie', montant: 200, statut: 'livree', date: '2024-01-17' },
// groupes = { Alice: [ { id: 1, client: 'Alice', montant: 150, statut: 'livree', date: '2024-01-15' } ] ,
// Bob:[{ id: 2, client: 'Bob', montant: 75, statut: 'en_cours', date: '2024-01-16' }],
// Charlie: []};
// groupes = { Alice: [ { id: 1, client: 'Alice', montant: 150, statut: 'livree', date: '2024-01-15' } ] ,
// Bob:[{ id: 2, client: 'Bob', montant: 75, statut: 'en_cours', date: '2024-01-16' }],
// Charlie: [ { id: 3, client: 'Charlie', montant: 200, statut: 'livree', date: '2024-01-17' } ]};
// cmd = { id: 4, client: 'Alice', montant: 300, statut: 'annulee', date: '2024-01-18' }
// */


































// for (let i = 0; i < commandes.length; i++) {
//     if (commandes[i].statut === "livree" && commandes[i].client === "Alice") {
//         // console.log(commandes[i]);
//     }
// }

// let cmd = [];

// cmd = commandes.filter((commande) => {
//     return commande.statut === "livree" && commande.client === "Alice";
// });
// // console.log(cmd);



console.log(5 === '5'); 