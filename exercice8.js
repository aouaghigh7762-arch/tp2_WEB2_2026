let nom = "   Fatima   ";
let age = "23";
let email = "fatima@example";
let scoreJeu = "150pts";
let estAdmin = "false";
let derniereConnexion = null;
let nombreConnexions = "0";

let nomCorrige = nom.trim();
if (nomCorrige === "") nomCorrige = "Inconnu";

let ageNum = parseInt(age);
let ageValide = (isNaN(ageNum) || ageNum <= 0) ? "invalide" : ageNum;

let emailValide = "invalide";
let atIndex = email.indexOf("@");
if (atIndex !== -1 && email.indexOf(".", atIndex) !== -1) emailValide = email;

let score = parseInt(scoreJeu);
if (isNaN(score)) score = 0;

let adminBool = (estAdmin === "true");

let derniereConn = derniereConnexion ?? "Jamais connecté";

let nbConn = parseInt(nombreConnexions);
let nbConnAffichage = (nbConn === 0) ? "Aucune connexion" : nbConn;

console.log("===== RAPPORT UTILISATEUR =====");
console.log("nom              :", nomCorrige);
console.log("age              :", ageValide);
console.log("email            :", emailValide);
console.log("scoreJeu         :", score);
console.log("estAdmin         :", adminBool);
console.log("derniereConnexion:", derniereConn);
console.log("nombreConnexions :", nbConnAffichage);
console.log("================================");