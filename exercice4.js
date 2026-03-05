const paires = [
  [0, ""],
  [0, "0"],
  [0, false],
  ["", false],
  [null, undefined],
  [null, false],
  [NaN, NaN],
  [1, "1"],
  [" \t\n ", 0]
];
let comparaison = 0;

for (let i = 0; i < paires.length; i++) {
  let a = paires[i][0];
  let b = paires[i][1];

  console.log(a + " == " + b + " -> " + (a == b) +
              " | " + a + " === " + b + " -> " + (a === b));

  if (a == b && a !== b) {
    comparaison++;
  }
}

console.log("---");
console.log(comparaison + " paire(s) où == et === donnent des résultats différents");