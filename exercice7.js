let nomProduit = "Clavier mécanique";
let prix = 89.99;
let quantite = 3;
let codePromo = true; 
let reductionPourcentage = 10;
let estMembre = true;
let soldeCompte = 250;

let sousTotal = prix * quantite;

let reduction = (codePromo && estMembre) ? sousTotal * reductionPourcentage / 100 : 0;

let total = sousTotal - reduction;

let statut = soldeCompte >= total ? "Paiement accepté" : "Solde insuffisant";

if (statut === "Paiement accepté") {
    soldeCompte -= total;
}

console.log("===== RÉCAPITULATIF =====");
console.log("Produit   :", nomProduit);
console.log("Quantité  :", quantite);
console.log("Prix unit.:", prix.toFixed(2), "MAD");
console.log("Sous-total:", sousTotal.toFixed(2), "MAD");
console.log("Réduction :", reduction.toFixed(3), "MAS");
console.log("Total     :", total.toFixed(3), "MAS");
console.log("Statut    :", statut);
console.log("Solde     :", soldeCompte.toFixed(3), "MAD");
console.log("=========================");