let nom = null
let age = 0
let ville = ""
let score = undefined
let actif = false

console.log("Partie A (??)")
console.log("nom :", nom ?? "valeur par défaut")
console.log("age :", age ?? "valeur par défaut")
console.log("ville :", ville ?? "valeur par défaut")
console.log("score :", score ?? "valeur par défaut")
console.log("actif :", actif ?? "valeur par défaut")

console.log("Partie B (||)")
console.log("nom :", nom || "valeur par défaut")
console.log("age :", age || "valeur par défaut")
console.log("ville :", ville || "valeur par défaut")
console.log("score :", score || "valeur par défaut")
console.log("actif :", actif || "valeur par défaut")

console.log("Partie C")

let r1 = nom ?? "valeur par défaut", r2 = nom || "valeur par défaut"
console.log("nom :", r1 === r2 ? "?? et || -> même résultat" : "?? et || -> résultat différent")

r1 = age ?? "valeur par défaut"; r2 = age || "valeur par défaut"
console.log("age :", r1 === r2 ? "?? et || -> même résultat" : "?? et || -> résultat différent")

r1 = ville ?? "valeur par défaut"; r2 = ville || "valeur par défaut"
console.log("ville :", r1 === r2 ? "?? et || -> même résultat" : "?? et || -> résultat différent")

r1 = score ?? "valeur par défaut"; r2 = score || "valeur par défaut"
console.log("score :", r1 === r2 ? "?? et || -> même résultat" : "?? et || -> résultat différent")

r1 = actif ?? "valeur par défaut"; r2 = actif || "valeur par défaut"
console.log("actif :", r1 === r2 ? "?? et || -> même résultat" : "?? et || -> résultat différent")