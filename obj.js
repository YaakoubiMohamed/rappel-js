const etudiant = {
    nom: "Sophie",
    prenom: "Martin",
    age: 22,
    adresse: {                    // ⬅️ Objet imbriqué
        rue: "12 Rue de la République",
        ville: "Lyon",
        codePostal: "69001",
        pays: "France"
    },
    notes: [15, 12, 18, 16],     // ⬅️ Tableau imbriqué
    estInscrit: true
};

console.log("ville: ", etudiant.adresse.ville); // Accès à une propriété imbriquée


function additionner(){
    
}